#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = findRepoRoot(process.cwd());
const TASKS_DIR = path.join(ROOT, '.collab', 'tasks');
const LEASES_DIR = path.join(ROOT, '.collab', 'leases');

function findRepoRoot(startDir) {
  let dir = path.resolve(startDir);
  while (true) {
    if (fs.existsSync(path.join(dir, '.collab'))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return path.resolve(startDir);
    dir = parent;
  }
}

function runGit(args, { allowFail = false } = {}) {
  try {
    return execFileSync('git', args, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch (err) {
    if (allowFail) return null;
    const stderr = err?.stderr ? String(err.stderr).trim() : err.message;
    throw new Error(`git ${args.join(' ')} failed: ${stderr}`);
  }
}

function getHeadSha() {
  return runGit(['rev-parse', '--short', 'HEAD'], { allowFail: true }) || 'uncommitted';
}

function hasOriginRemote() {
  const out = runGit(['remote'], { allowFail: true });
  return Boolean(out && out.split(/\r?\n/).includes('origin'));
}

function parseFlags(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        flags[key] = true;
      } else {
        if (flags[key] === undefined) {
          flags[key] = next;
        } else if (Array.isArray(flags[key])) {
          flags[key].push(next);
        } else {
          flags[key] = [flags[key], next];
        }
        i++;
      }
    } else {
      positional.push(token);
    }
  }
  return { positional, flags };
}

function taskFilePath(taskId) {
  return path.join(TASKS_DIR, `${taskId}.json`);
}

function leaseFilePath(taskId) {
  return path.join(LEASES_DIR, `${taskId}.lock.json`);
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function requireTask(taskId) {
  if (!taskId || !/^T\d{2}$/.test(taskId)) {
    throw new Error(`Invalid or missing TASK_ID "${taskId ?? ''}". Expected format: T01..T14.`);
  }
  const filePath = taskFilePath(taskId);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Task file not found: ${filePath}`);
  }
  return readJson(filePath);
}

function readLease(taskId) {
  const filePath = leaseFilePath(taskId);
  if (!fs.existsSync(filePath)) return null;
  return readJson(filePath);
}

function isLeaseExpired(lease) {
  if (!lease || !lease.expires_at) return true;
  const expiresMs = Date.parse(lease.expires_at);
  if (Number.isNaN(expiresMs)) return true;
  return Date.now() > expiresMs;
}

function syncCollabFiles(taskId, commitMessage, mutateFn) {
  if (!hasOriginRemote()) {
    console.warn('[collab] No git "origin" remote configured; operating in local mode.');
    mutateFn();
    return;
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      runGit(['pull', '--rebase', 'origin', 'main']);
    } catch (err) {
      console.warn(`[collab] git pull --rebase skipped/offline (${err.message}); applying locally.`);
      mutateFn();
      return;
    }

    mutateFn();

    const filesToStage = [path.relative(ROOT, taskFilePath(taskId))];
    const lockRel = path.relative(ROOT, leaseFilePath(taskId));
    if (fs.existsSync(leaseFilePath(taskId)) || runGit(['ls-files', lockRel], { allowFail: true })) {
      filesToStage.push(lockRel);
    }

    runGit(['add', '--', ...filesToStage]);
    const diff = runGit(['diff', '--cached', '--name-only'], { allowFail: true });
    if (!diff) return;

    runGit(['commit', '-m', commitMessage]);

    try {
      runGit(['push', 'origin', 'main']);
      return;
    } catch (err) {
      if (attempt === 3) {
        throw new Error(`Atomic lease sync failed after 3 attempts: ${err.message}`);
      }
      runGit(['reset', '--soft', 'HEAD~1'], { allowFail: true });
      runGit(['restore', '--staged', '--', ...filesToStage], { allowFail: true });
    }
  }
}

function cmdStatus(flags) {
  if (!fs.existsSync(TASKS_DIR)) {
    throw new Error(`Tasks directory missing: ${TASKS_DIR}`);
  }
  const files = fs
    .readdirSync(TASKS_DIR)
    .filter((f) => /^T\d+\.json$/.test(f))
    .sort();

  const rows = files.map((file) => {
    const task = readJson(path.join(TASKS_DIR, file));
    const lease = readLease(task.task_id);
    const leaseState = !lease
      ? 'none'
      : isLeaseExpired(lease)
        ? `expired(${lease.owner_account})`
        : `active(${lease.owner_account})`;
    return {
      task_id: task.task_id,
      milestone: task.milestone,
      status: task.status,
      owner_account: task.owner_account || '-',
      lease: leaseState,
      branch: task.branch || `task/${task.task_id}`,
      checkpoints: Array.isArray(task.checkpoints) ? task.checkpoints.length : 0,
      next_step: task.next_step || '',
    };
  });

  if (flags.json) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  const header = [
    'TASK'.padEnd(5),
    'MS'.padEnd(4),
    'STATUS'.padEnd(12),
    'ACCOUNT'.padEnd(15),
    'LEASE'.padEnd(22),
    'BRANCH'.padEnd(10),
    'CP'.padEnd(3),
    'NEXT STEP',
  ].join(' | ');
  console.log(header);
  console.log('-'.repeat(Math.min(header.length + 24, 120)));
  for (const r of rows) {
    console.log(
      [
        r.task_id.padEnd(5),
        r.milestone.padEnd(4),
        r.status.padEnd(12),
        r.owner_account.slice(0, 15).padEnd(15),
        r.lease.slice(0, 22).padEnd(22),
        r.branch.slice(0, 10).padEnd(10),
        String(r.checkpoints).padEnd(3),
        r.next_step.slice(0, 52),
      ].join(' | ')
    );
  }
}

function cmdClaim(taskId, flags) {
  const account = flags.account;
  if (!account || typeof account !== 'string') {
    throw new Error('claim requires --account <ACCT>');
  }
  const agentId = typeof flags.agent === 'string' ? flags.agent : `${account}-agent`;
  const ttlMin = Number(flags['ttl-min'] ?? 60);
  if (!Number.isFinite(ttlMin) || ttlMin <= 0) {
    throw new Error('--ttl-min must be a positive number');
  }
  const takeover = Boolean(flags.takeover);

  const mutate = () => {
    const task = requireTask(taskId);
    const existingLease = readLease(taskId);
    const expired = isLeaseExpired(existingLease);

    if (takeover) {
      const canTakeover = task.status === 'handoff' || expired;
      if (!canTakeover) {
        throw new Error(
          `Takeover denied for ${taskId}: status is "${task.status}" and active lease by "${existingLease.owner_account}" expires at ${existingLease.expires_at}.`
        );
      }
    } else if (existingLease && !expired && existingLease.owner_account !== account) {
      throw new Error(
        `Task ${taskId} is leased by "${existingLease.owner_account}" until ${existingLease.expires_at}. Wait for expiry/handoff and use --takeover.`
      );
    } else if (task.status === 'handoff' && existingLease && !expired && existingLease.owner_account !== account) {
      throw new Error(
        `Task ${taskId} is in handoff state; pass --takeover to claim it for "${account}".`
      );
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + ttlMin * 60_000).toISOString();
    const headSha = getHeadSha();

    writeJson(leaseFilePath(taskId), {
      task_id: taskId,
      owner_account: account,
      agent_id: agentId,
      leased_at: now.toISOString(),
      expires_at: expiresAt,
    });

    task.status = 'in_progress';
    task.owner_account = account;
    task.owner_agent_id = agentId;
    task.branch = `task/${taskId}`;
    if (!task.base_commit) task.base_commit = headSha;
    task.latest_commit = headSha;
    writeJson(taskFilePath(taskId), task);
    console.log(`[collab] Claimed ${taskId} for ${account} (${agentId}) on branch ${task.branch} until ${expiresAt}`);
  };

  if (flags.sync) {
    syncCollabFiles(taskId, `collab(${taskId}): claim by ${account}`, mutate);
  } else {
    mutate();
  }
}

function cmdCheckpoint(taskId, flags) {
  const summary = flags.summary;
  if (!summary || typeof summary !== 'string') {
    throw new Error('checkpoint requires --summary <TEXT>');
  }

  const mutate = () => {
    const task = requireTask(taskId);
    const sha = typeof flags.sha === 'string' ? flags.sha : getHeadSha();
    const ts = new Date().toISOString();

    task.checkpoints = Array.isArray(task.checkpoints) ? task.checkpoints : [];
    task.checkpoints.push({ ts, sha, summary });
    task.latest_commit = sha;
    if (typeof flags.next === 'string') {
      task.next_step = flags.next;
    }
    writeJson(taskFilePath(taskId), task);
    console.log(`[collab] Checkpoint recorded for ${taskId} (${sha}): ${summary}`);
  };

  if (flags.sync) {
    syncCollabFiles(taskId, `collab(${taskId}): checkpoint`, mutate);
  } else {
    mutate();
  }
}

function cmdHandoff(taskId, flags) {
  const nextStep = flags.next;
  if (!nextStep || typeof nextStep !== 'string') {
    throw new Error('handoff requires --next <TEXT>');
  }

  const mutate = () => {
    const task = requireTask(taskId);
    const sha = typeof flags.sha === 'string' ? flags.sha : getHeadSha();
    const ts = new Date().toISOString();

    task.status = 'handoff';
    task.next_step = nextStep;
    task.latest_commit = sha;
    task.checkpoints = Array.isArray(task.checkpoints) ? task.checkpoints : [];
    task.checkpoints.push({ ts, sha, summary: `Handoff: ${nextStep}` });

    if (flags.blocker) {
      const blockers = Array.isArray(flags.blocker) ? flags.blocker : [flags.blocker];
      task.blockers = Array.isArray(task.blockers) ? task.blockers : [];
      for (const b of blockers) {
        if (typeof b === 'string' && !task.blockers.includes(b)) {
          task.blockers.push(b);
        }
      }
    }

    writeJson(taskFilePath(taskId), task);
    console.log(`[collab] Handoff prepared for ${taskId} (${sha}). Next: ${nextStep}`);
  };

  if (flags.sync) {
    syncCollabFiles(taskId, `collab(${taskId}): handoff`, mutate);
  } else {
    mutate();
  }
}

function cmdComplete(taskId, flags) {
  const mutate = () => {
    const task = requireTask(taskId);
    const sha = typeof flags.sha === 'string' ? flags.sha : getHeadSha();
    const ts = new Date().toISOString();
    const summary = typeof flags.summary === 'string' ? flags.summary : `Completed ${taskId}`;

    task.status = 'done';
    task.latest_commit = sha;
    task.next_step = 'Completed';
    task.checkpoints = Array.isArray(task.checkpoints) ? task.checkpoints : [];
    task.checkpoints.push({ ts, sha, summary });
    writeJson(taskFilePath(taskId), task);

    const lockPath = leaseFilePath(taskId);
    if (fs.existsSync(lockPath)) {
      fs.unlinkSync(lockPath);
    }
    console.log(`[collab] Completed ${taskId} (${sha})`);
  };

  if (flags.sync) {
    syncCollabFiles(taskId, `collab(${taskId}): complete`, mutate);
  } else {
    mutate();
  }
}

function printUsage() {
  console.log(`Usage:
  node scripts/collab.mjs status [--json]
  node scripts/collab.mjs claim <TASK_ID> --account <ACCT> [--agent <ID>] [--ttl-min <N>] [--takeover] [--sync]
  node scripts/collab.mjs checkpoint <TASK_ID> --summary <TEXT> [--sha <SHA>] [--next <TEXT>] [--sync]
  node scripts/collab.mjs handoff <TASK_ID> --next <TEXT> [--blocker <TEXT>] [--sha <SHA>] [--sync]
  node scripts/collab.mjs complete <TASK_ID> [--sha <SHA>] [--summary <TEXT>] [--sync]`);
}

function main() {
  const { positional, flags } = parseFlags(process.argv.slice(2));
  const [cmd, taskId] = positional;

  switch (cmd) {
    case 'status':
      cmdStatus(flags);
      break;
    case 'claim':
      cmdClaim(taskId, flags);
      break;
    case 'checkpoint':
      cmdCheckpoint(taskId, flags);
      break;
    case 'handoff':
      cmdHandoff(taskId, flags);
      break;
    case 'complete':
      cmdComplete(taskId, flags);
      break;
    default:
      printUsage();
      process.exitCode = cmd ? 1 : 0;
  }
}

try {
  main();
} catch (err) {
  console.error(`[collab] Error: ${err.message}`);
  process.exit(1);
}
