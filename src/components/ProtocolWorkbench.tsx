'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/types';

export interface ProtocolWorkbenchProps {
  locale: Locale;
}

interface EndpointNode {
  id: string;
  code: string;
  name: Record<Locale, string>;
  zone: Record<Locale, string>;
  sites: number;
  signal: Record<Locale, string>;
  action: Record<Locale, string>;
  retest: Record<Locale, string>;
  bars: number[];
  metricLabel: Record<Locale, string>;
  metricValue: string;
}

const ENDPOINTS: EndpointNode[] = [
  {
    id: 'pathology',
    code: 'EP-01',
    name: { en: 'Pathology Labs', 'zh-HK': '實體化驗所' },
    zone: { en: 'Central · TST · SZ', 'zh-HK': '中環 · 尖沙咀 · 深圳' },
    sites: 18,
    signal: { en: '100+ Blood Markers', 'zh-HK': '100+ 血液生物標記' },
    action: { en: 'ApoB · Insulin · Hormones', 'zh-HK': 'ApoB · 胰島素 · 荷爾蒙' },
    retest: { en: '90-Day Delta Check', 'zh-HK': '每 90 天追蹤覆檢' },
    bars: [38, 52, 66, 74, 88, 92, 84, 79, 95, 86, 72, 90, 96, 82, 88, 94],
    metricLabel: { en: 'BIOMARKER RESOLUTION', 'zh-HK': '生物標記覆蓋量' },
    metricValue: '104 / 120',
  },
  {
    id: 'dexa',
    code: 'EP-02',
    name: { en: 'DEXA & VO₂ Lab', 'zh-HK': 'DEXA 與 VO₂ 測試' },
    zone: { en: 'Admiralty · Wan Chai', 'zh-HK': '金鐘 · 灣仔' },
    sites: 10,
    signal: { en: 'Visceral Fat + O₂ Peak', 'zh-HK': '內臟脂肪 + 最大攝氧' },
    action: { en: 'Zone-2 & Hypertrophy Targets', 'zh-HK': '二區有氧及增肌目標' },
    retest: { en: '6-Month Scan Overlay', 'zh-HK': '每半年掃描比對' },
    bars: [42, 48, 55, 63, 70, 76, 82, 85, 88, 91, 93, 95, 90, 86, 92, 97],
    metricLabel: { en: 'AEROBIC CEILING', 'zh-HK': '心肺適能上限' },
    metricValue: '52.1 mL/kg',
  },
  {
    id: 'training',
    code: 'EP-03',
    name: { en: 'Strength & Physio', 'zh-HK': '高階訓練與物理' },
    zone: { en: 'Central · Causeway Bay', 'zh-HK': '中環 · 銅鑼灣' },
    sites: 46,
    signal: { en: 'Lean Mass + Mobility', 'zh-HK': '肌肉量 + 關節活動度' },
    action: { en: '1-on-1 Coaching & Load Plan', 'zh-HK': '一對一力量及體能方案' },
    retest: { en: 'Quarterly Output Test', 'zh-HK': '每季體能輸出評估' },
    bars: [60, 68, 72, 64, 80, 86, 78, 92, 88, 84, 90, 94, 86, 91, 95, 92],
    metricLabel: { en: 'LEAN MASS INDEX', 'zh-HK': '淨肌肉質量指數' },
    metricValue: '8.7 kg/m²',
  },
  {
    id: 'dietetics',
    code: 'EP-04',
    name: { en: 'Clinical Dietetics', 'zh-HK': '專業膳食營養' },
    zone: { en: 'HK Island · Kowloon', 'zh-HK': '港島 · 九龍' },
    sites: 16,
    signal: { en: 'Glucose + Lipid Profile', 'zh-HK': '血糖波動 + 血脂曲線' },
    action: { en: 'Precision Macro & Supplement', 'zh-HK': '精準宏量及微量營養' },
    retest: { en: 'HbA1c + Ferritin Sync', 'zh-HK': '糖化血色素同步覆檢' },
    bars: [46, 58, 62, 74, 70, 82, 86, 80, 84, 89, 86, 92, 88, 90, 93, 91],
    metricLabel: { en: 'METABOLIC STABILITY', 'zh-HK': '代謝穩定評分' },
    metricValue: '94 / 100',
  },
  {
    id: 'recovery',
    code: 'EP-05',
    name: { en: 'Sauna & Cold Plunge', 'zh-HK': '桑拿冷浴與水療復原' },
    zone: { en: 'Central · Wan Chai · SZ', 'zh-HK': '中環 · 灣仔 · 深圳' },
    sites: 23,
    signal: { en: 'HRV + Deep Sleep Deficit', 'zh-HK': '心率變異 + 深層睡眠' },
    action: { en: 'Contrast Thermal Protocol', 'zh-HK': '冷熱交替熱療復原' },
    retest: { en: 'Weekly Autonomic Trend', 'zh-HK': '每週自律神經趨勢' },
    bars: [32, 44, 54, 62, 68, 74, 78, 82, 86, 88, 90, 88, 92, 94, 91, 96],
    metricLabel: { en: 'NIGHTLY HRV SHIFT', 'zh-HK': '夜間心率變異提升' },
    metricValue: '+29 ms',
  },
];

export function ProtocolWorkbench({ locale }: ProtocolWorkbenchProps) {
  const [activeId, setActiveId] = useState<string>('pathology');
  const active = ENDPOINTS.find((e) => e.id === activeId) ?? ENDPOINTS[0];

  return (
    <section
      id="workbench"
      aria-labelledby="workbench-heading"
      className="border-b border-[#D3D7DF] bg-[#ECEEF1]"
    >
      <div className="mx-auto max-w-7xl border-x border-[#D3D7DF]">
        {/* Architectural Header Bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-[#D3D7DF] px-5 py-6 sm:flex-row sm:items-end sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#585CA6]">
              01 {'//'} {locale === 'zh-HK' ? '數據直連實體據點' : 'REAL PHYSICAL ENDPOINTS'}
            </p>
            <h2
              id="workbench-heading"
              className="mt-1.5 text-2xl font-medium tracking-[-0.03em] text-[#111318] sm:text-3xl"
            >
              {locale === 'zh-HK'
                ? '不止於 App 建議 — 直接路由至香港實體服務'
                : 'Not passive advice. Routed to real HK endpoints.'}
            </h2>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#555E70]">
            {locale === 'zh-HK' ? '113 個港深合作據點已編目' : '113 HK / SZ ENDPOINTS MAPPED'}
          </span>
        </div>

        {/* Split Hardware Patch Bay */}
        <div className="grid lg:grid-cols-12">
          {/* Left: 5 Tactile Hardware Selector Rows */}
          <div className="divide-y divide-[#D3D7DF] border-b border-[#D3D7DF] lg:col-span-5 lg:border-b-0 lg:border-r">
            {ENDPOINTS.map((ep) => {
              const selected = ep.id === active.id;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => setActiveId(ep.id)}
                  aria-pressed={selected}
                  className={`te-key flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left sm:px-7 ${
                    selected
                      ? 'bg-[#0D1016] text-white'
                      : 'bg-[#F5F6F8] text-[#111318] hover:bg-[#E4E7ED]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        selected ? 'bg-[#C85C6E] shadow-[0_0_8px_#C85C6E]' : 'bg-[#B4BCCB]'
                      }`}
                    />
                    <div>
                      <span className="block text-sm font-semibold tracking-tight">
                        {ep.name[locale]}
                      </span>
                      <span
                        className={`block font-mono text-[10px] uppercase tracking-wider ${
                          selected ? 'text-[#8E99B0]' : 'text-[#677185]'
                        }`}
                      >
                        {ep.zone[locale]}
                      </span>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <span
                      className={`block text-xs font-semibold ${
                        selected ? 'text-[#E8B2BC]' : 'text-[#585CA6]'
                      }`}
                    >
                      {ep.sites}
                    </span>
                    <span className="text-[9px] uppercase text-[#7B8599]">{ep.code}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Recessed Obsidian Telemetry Screen */}
          <div className="flex flex-col justify-between bg-[#11151E] p-6 text-[#EEF1F7] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8E99B0]">
                  {active.code} · {active.metricLabel[locale]}
                </span>
                <p className="mt-1 font-mono text-3xl font-medium tracking-tight text-white sm:text-4xl">
                  {active.metricValue}
                </p>
              </div>
              <span className="rounded-sm border border-[#C85C6E]/40 bg-[#C85C6E]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F0B2BD]">
                {active.sites} {locale === 'zh-HK' ? '據點' : 'SITES'} · {active.zone[locale]}
              </span>
            </div>

            {/* Live Segmented Hardware Spectrum Display */}
            <div className="my-7">
              <div className="flex h-24 items-end gap-1.5 sm:gap-2" aria-hidden="true">
                {active.bars.map((val, idx) => (
                  <div
                    key={idx}
                    className="flex h-full flex-1 flex-col justify-end overflow-hidden rounded-[2px] bg-white/[0.04]"
                  >
                    <div
                      style={{ height: `${val}%` }}
                      className={`w-full transition-all duration-500 ${
                        idx >= active.bars.length - 3
                          ? 'bg-[#C85C6E]'
                          : idx >= active.bars.length - 7
                            ? 'bg-[#6D71C7]'
                            : 'bg-[#94A1BA]/70'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-widest text-[#68738A]">
                <span>BASELINE</span>
                <span>CALIBRATION</span>
                <span>COMPOUNDING · M12</span>
              </div>
            </div>

            {/* 3-Step Signal -> Physical Endpoint -> Re-Test Strip */}
            <div className="grid gap-3 border-t border-white/10 pt-5 font-mono text-xs sm:grid-cols-3">
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-[#7E89A0]">
                  01 // SIGNAL
                </span>
                <span className="mt-1 block font-sans text-xs font-medium text-[#E5E9F2]">
                  {active.signal[locale]}
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-[#7E89A0]">
                  02 // PHYSICAL SESSION
                </span>
                <span className="mt-1 block font-sans text-xs font-medium text-[#E5E9F2]">
                  {active.action[locale]}
                </span>
              </div>
              <div>
                <span className="block text-[9px] uppercase tracking-widest text-[#7E89A0]">
                  03 // VERIFY
                </span>
                <span className="mt-1 block font-sans text-xs font-medium text-[#E8B2BC]">
                  {active.retest[locale]}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
