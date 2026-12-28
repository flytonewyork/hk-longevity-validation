import { mkdir, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { get as blobGet, list as blobList, put as blobPut } from '@vercel/blob';
import type { LeadRecord, ReservationRecord, StoredTelemetryEvent } from './types';

const MAX_STORED_EVENTS = 5000;
const BLOB_LIST_LIMIT = 500;
const STRIPE_EVENT_TTL_SECONDS = 604800; // 7 days

export interface StorageInfo {
  storage_backend: 'kv' | 'blob' | 'file';
  storage_durable: boolean;
  storage_warning: string | null;
}

interface LocalStoreShape {
  events: StoredTelemetryEvent[];
  leads: Record<string, LeadRecord>;
  reservations: Record<string, ReservationRecord>;
  stripeSessions: Record<string, string>;
  stripeEvents: Record<string, number>;
  paidReservations: Record<string, boolean>;
}

const EMPTY_LOCAL_STORE: LocalStoreShape = {
  events: [],
  leads: {},
  reservations: {},
  stripeSessions: {},
  stripeEvents: {},
  paidReservations: {},
};

let localWriteQueue: Promise<unknown> = Promise.resolve();

function getKvCredentials(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL?.trim() ||
    process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token =
    process.env.KV_REST_API_TOKEN?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) {
    return { url: url.replace(/\/+$/, ''), token };
  }
  return null;
}

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export function getStorageInfo(): StorageInfo {
  if (getKvCredentials()) {
    return {
      storage_backend: 'kv',
      storage_durable: true,
      storage_warning: null,
    };
  }

  if (isBlobConfigured()) {
    return {
      storage_backend: 'blob',
      storage_durable: true,
      storage_warning: null,
    };
  }

  if (process.env.VERCEL) {
    return {
      storage_backend: 'file',
      storage_durable: false,
      storage_warning:
        'KV_REST_API_URL / UPSTASH_REDIS_REST_URL / BLOB_READ_WRITE_TOKEN are not configured on Vercel. Telemetry and reservations are stored in ephemeral /tmp storage and will not persist reliably across serverless cold starts or instances.',
    };
  }

  return {
    storage_backend: 'file',
    storage_durable: true,
    storage_warning: null,
  };
}

async function readBlobJson<T>(pathname: string, useCache = false): Promise<T | null> {
  try {
    const result = await blobGet(pathname, {
      access: 'private',
      useCache,
    });
    if (!result || result.statusCode !== 200) {
      return null;
    }
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function writeBlobJson(
  pathname: string,
  payload: unknown,
  allowOverwrite = true
): Promise<void> {
  await blobPut(pathname, JSON.stringify(payload), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite,
  });
}

export function getLocalStorePath(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), 'hk_longevity_store.json');
  }
  return path.join(process.cwd(), '.data', 'store.json');
}

async function kvCommand<T = unknown>(args: (string | number)[]): Promise<T> {
  const kv = getKvCredentials();
  if (!kv) {
    throw new Error('KV credentials not configured');
  }

  const res = await fetch(kv.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(args),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`KV REST command failed with status ${res.status}`);
  }

  const data = (await res.json()) as { result: T; error?: string };
  if (data.error) {
    throw new Error(`KV REST error: ${data.error}`);
  }
  return data.result;
}

async function kvPipeline(commands: (string | number)[][]): Promise<unknown[]> {
  const kv = getKvCredentials();
  if (!kv) {
    throw new Error('KV credentials not configured');
  }

  const res = await fetch(`${kv.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${kv.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`KV REST pipeline failed with status ${res.status}`);
  }

  const data = (await res.json()) as Array<{ result: unknown; error?: string }>;
  return data.map((item) => {
    if (item.error) {
      throw new Error(`KV REST pipeline error: ${item.error}`);
    }
    return item.result;
  });
}

async function readLocalStore(): Promise<LocalStoreShape> {
  const filePath = getLocalStorePath();
  try {
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LocalStoreShape>;
    return {
      events: Array.isArray(parsed.events) ? parsed.events : [],
      leads: parsed.leads ?? {},
      reservations: parsed.reservations ?? {},
      stripeSessions: parsed.stripeSessions ?? {},
      stripeEvents: parsed.stripeEvents ?? {},
      paidReservations: parsed.paidReservations ?? {},
    };
  } catch {
    return {
      events: [],
      leads: {},
      reservations: {},
      stripeSessions: {},
      stripeEvents: {},
      paidReservations: {},
    };
  }
}

async function writeLocalStore(store: LocalStoreShape): Promise<void> {
  const filePath = getLocalStorePath();
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, JSON.stringify(store, null, 2), 'utf8');
}

function withLocalWriteLock<T>(fn: (store: LocalStoreShape) => Promise<T> | T): Promise<T> {
  const task = localWriteQueue.then(async () => {
    const store = await readLocalStore();
    const result = await fn(store);
    await writeLocalStore(store);
    return result;
  });
  localWriteQueue = task.catch(() => undefined);
  return task;
}

export async function appendEvent(event: StoredTelemetryEvent): Promise<void> {
  if (getKvCredentials()) {
    await kvPipeline([
      ['LPUSH', 'events:list', JSON.stringify(event)],
      ['LTRIM', 'events:list', 0, MAX_STORED_EVENTS - 1],
    ]);
    return;
  }

  if (isBlobConfigured()) {
    const reverseTs = String(Math.max(0, 9999999999999 - Date.now())).padStart(13, '0');
    const safeId = event.event_id.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80);
    await writeBlobJson(`events/${reverseTs}_${safeId}.json`, event, true);
    return;
  }

  await withLocalWriteLock((store) => {
    store.events.unshift(event);
    if (store.events.length > MAX_STORED_EVENTS) {
      store.events = store.events.slice(0, MAX_STORED_EVENTS);
    }
  });
}

export async function listEvents(): Promise<StoredTelemetryEvent[]> {
  if (getKvCredentials()) {
    const rawList = await kvCommand<string[]>(['LRANGE', 'events:list', 0, -1]);
    if (!Array.isArray(rawList)) return [];
    const events: StoredTelemetryEvent[] = [];
    for (const item of rawList) {
      try {
        events.push(JSON.parse(item) as StoredTelemetryEvent);
      } catch {
        // Ignore malformed event items
      }
    }
    return events;
  }

  if (isBlobConfigured()) {
    const listed = await blobList({ prefix: 'events/', limit: BLOB_LIST_LIMIT });
    const blobs = listed.blobs.sort((a, b) => a.pathname.localeCompare(b.pathname));
    const events: StoredTelemetryEvent[] = [];
    const batchSize = 20;
    for (let i = 0; i < blobs.length; i += batchSize) {
      const slice = blobs.slice(i, i + batchSize);
      const loaded = await Promise.all(
        slice.map((b) => readBlobJson<StoredTelemetryEvent>(b.pathname, true))
      );
      for (const ev of loaded) {
        if (ev) events.push(ev);
      }
    }
    events.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return events;
  }

  const store = await readLocalStore();
  return store.events;
}

export async function saveLead(lead: LeadRecord): Promise<void> {
  if (getKvCredentials()) {
    await kvPipeline([
      ['SET', `lead:${lead.lead_id}`, JSON.stringify(lead)],
      ['SADD', 'leads:ids', lead.lead_id],
    ]);
    return;
  }

  if (isBlobConfigured()) {
    await writeBlobJson(`leads/${lead.lead_id}.json`, lead, true);
    return;
  }

  await withLocalWriteLock((store) => {
    store.leads[lead.lead_id] = lead;
  });
}

export async function getLead(leadId: string): Promise<LeadRecord | null> {
  if (getKvCredentials()) {
    const raw = await kvCommand<string | null>(['GET', `lead:${leadId}`]);
    return raw ? (JSON.parse(raw) as LeadRecord) : null;
  }

  if (isBlobConfigured()) {
    return readBlobJson<LeadRecord>(`leads/${leadId}.json`, false);
  }

  const store = await readLocalStore();
  return store.leads[leadId] ?? null;
}

export async function saveReservation(reservation: ReservationRecord): Promise<void> {
  if (getKvCredentials()) {
    const commands: (string | number)[][] = [
      ['SET', `reservation:${reservation.reservation_id}`, JSON.stringify(reservation)],
    ];
    if (reservation.stripe_session_id) {
      commands.push([
        'SET',
        `stripe_session:${reservation.stripe_session_id}`,
        reservation.reservation_id,
      ]);
    }
    await kvPipeline(commands);
    return;
  }

  if (isBlobConfigured()) {
    await writeBlobJson(`reservations/${reservation.reservation_id}.json`, reservation, true);
    if (reservation.stripe_session_id) {
      await writeBlobJson(
        `stripe_sessions/${reservation.stripe_session_id}.json`,
        { reservation_id: reservation.reservation_id },
        true
      );
    }
    return;
  }

  await withLocalWriteLock((store) => {
    store.reservations[reservation.reservation_id] = reservation;
    if (reservation.stripe_session_id) {
      store.stripeSessions[reservation.stripe_session_id] = reservation.reservation_id;
    }
  });
}

export async function getReservation(reservationId: string): Promise<ReservationRecord | null> {
  if (getKvCredentials()) {
    const raw = await kvCommand<string | null>(['GET', `reservation:${reservationId}`]);
    return raw ? (JSON.parse(raw) as ReservationRecord) : null;
  }

  if (isBlobConfigured()) {
    return readBlobJson<ReservationRecord>(`reservations/${reservationId}.json`, false);
  }

  const store = await readLocalStore();
  return store.reservations[reservationId] ?? null;
}

export async function getReservationByStripeSession(
  stripeSessionId: string
): Promise<ReservationRecord | null> {
  if (getKvCredentials()) {
    const reservationId = await kvCommand<string | null>([
      'GET',
      `stripe_session:${stripeSessionId}`,
    ]);
    if (!reservationId) return null;
    return getReservation(reservationId);
  }

  if (isBlobConfigured()) {
    const ref = await readBlobJson<{ reservation_id?: string }>(
      `stripe_sessions/${stripeSessionId}.json`,
      false
    );
    if (!ref?.reservation_id) return null;
    return getReservation(ref.reservation_id);
  }

  const store = await readLocalStore();
  const reservationId = store.stripeSessions[stripeSessionId];
  if (!reservationId) return null;
  return store.reservations[reservationId] ?? null;
}

export async function acquireStripeEventLock(stripeEventId: string): Promise<boolean> {
  if (getKvCredentials()) {
    const result = await kvCommand<string | null>([
      'SET',
      `stripe_evt:${stripeEventId}`,
      '1',
      'NX',
      'EX',
      STRIPE_EVENT_TTL_SECONDS,
    ]);
    return result === 'OK';
  }

  if (isBlobConfigured()) {
    try {
      await writeBlobJson(`locks/stripe_evt/${stripeEventId}.json`, { at: Date.now() }, false);
      return true;
    } catch {
      return false;
    }
  }

  return withLocalWriteLock((store) => {
    const now = Date.now();
    // Prune expired event locks opportunistically
    for (const [id, expiresAt] of Object.entries(store.stripeEvents)) {
      if (expiresAt <= now) {
        delete store.stripeEvents[id];
      }
    }
    if (store.stripeEvents[stripeEventId] && store.stripeEvents[stripeEventId] > now) {
      return false;
    }
    store.stripeEvents[stripeEventId] = now + STRIPE_EVENT_TTL_SECONDS * 1000;
    return true;
  });
}

export async function acquireReservationPaidLock(stripeSessionId: string): Promise<boolean> {
  if (getKvCredentials()) {
    const result = await kvCommand<string | null>([
      'SET',
      `reservation_paid:${stripeSessionId}`,
      '1',
      'NX',
    ]);
    return result === 'OK';
  }

  if (isBlobConfigured()) {
    try {
      await writeBlobJson(`locks/paid/${stripeSessionId}.json`, { at: Date.now() }, false);
      return true;
    } catch {
      return false;
    }
  }

  return withLocalWriteLock((store) => {
    if (store.paidReservations[stripeSessionId]) {
      return false;
    }
    store.paidReservations[stripeSessionId] = true;
    return true;
  });
}

export async function resetLocalStore(): Promise<void> {
  await withLocalWriteLock((store) => {
    store.events = [...EMPTY_LOCAL_STORE.events];
    store.leads = {};
    store.reservations = {};
    store.stripeSessions = {};
    store.stripeEvents = {};
    store.paidReservations = {};
  });
}
