import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import {
  HLD_COMPARISON,
  HW_DESIGN_PRINCIPLES,
  TUBE_MODULES,
  VIDEO_ASSETS,
} from '../data/lumerixData';
import {
  computeTubeReadout,
  type RadiometerMode,
  type TubeLedState,
} from '../utils/simulation';

export function PillarRfTubeSection() {
  const [ledState, setLedState] = useState<TubeLedState>('normal');
  const [mode, setMode] = useState<RadiometerMode>('normal_1s');
  const [isVideoStarted, setIsVideoStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleStartVideo = () => {
    setIsVideoStarted(true);
    void videoRef.current?.play();
  };

  const readout = computeTubeReadout(ledState, mode);
  const isRed = ledState === 'ble_detected';

  return (
    <section id="pillar-02a" className="scroll-mt-16 bg-[#F8FAFC] py-20 lg:py-24 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
            02-A · 전파 탐지에 기반한 H/W (RF DETECTION HARDWARE · HLD v2.0)
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F172A]">
            2. 전파 탐지에 기반한 H/W: 차폐 튜브 센서 및 극미약 전파 방사계
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            모든 수험생 책상 위에 지름 30 cm, 높이 10 cm의 금속 차폐 튜브
            센서(Lumirex_Mini_S1_RevA_Fixed)를 배치해 근접 영역(30 cm)의 비인가 BLE 및 극미약 무선
            발신 신호를 수동 감지합니다. HLD v2.0에서는 기존 SDR 주파수 스캔 방식을 폐지하고 스위치
            손실을 제거한 병렬 LNA 뱅크 + Dicke 스위치 + 제곱법 검파 방사계(Radiometer)로 전면
            재설계해 최소 검출 전력 −120 dBm 이하(1초 적분 기준)의 극한 감도를 달성했습니다.
          </p>
        </div>

        {/* 1. Compliance-by-Design H/W Principles */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {HW_DESIGN_PRINCIPLES.map((item) => (
            <article
              key={item.code}
              className="rounded-lg border border-[#E2E8F0] bg-white p-5"
            >
              <p className="font-mono text-[11px] font-medium text-[#9E7121]">{item.code}</p>
              <h3 className="mt-2 font-serif text-base font-bold text-[#0F172A]">{item.title}</h3>
              <p className="mt-2 text-xs leading-[1.75] text-[#475569]">{item.desc}</p>
            </article>
          ))}
        </div>

        {/* Interactive Tube LED & Integration Mode Console */}
        <div className="mt-12 rounded-lg border border-[#0B162C] bg-[#0B162C] p-6 lg:p-8 text-white">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-xs text-[#E4C98E]">UNIT: Lumirex_Mini_S1_RevA_Fixed</p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white">
                튜브 센서 LED 상태 및 적분 모드 콘솔
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="튜브 센서 LED 상태 선택"
                className="flex gap-1 rounded-md bg-white/10 p-1"
              >
                <button
                  type="button"
                  aria-pressed={!isRed}
                  onClick={() => setLedState('normal')}
                  className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-75 min-h-[36px] ${
                    !isRed ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  정상 대기 (파란 LED)
                </button>
                <button
                  type="button"
                  aria-pressed={isRed}
                  onClick={() => setLedState('ble_detected')}
                  className={`rounded px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-75 min-h-[36px] ${
                    isRed ? 'bg-[#DC2626] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  BLE 신호 감지 (빨간 LED 전환)
                </button>
              </div>

              <select
                aria-label="방사계 적분 모드"
                value={mode}
                onChange={(e) => setMode(e.target.value as RadiometerMode)}
                className="min-h-[42px] rounded-md border border-white/20 bg-[#13223F] px-3 py-2 font-mono text-xs text-white focus-visible:outline-2 focus-visible:outline-[#E4C98E]"
              >
                <option value="normal_1s">Normal 모드 (1 s 적분 · 1 Hz · −120 dBm)</option>
                <option value="deep_10s">Deep 모드 (10 s 적분 · 0.1 Hz · −125 dBm)</option>
              </select>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Tube Unit Hardware Schematic */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/10 bg-[#081020] p-6">
              <div className="relative flex flex-col items-center w-full max-w-[340px]">
                {/* LED Ring indicator (functional state) */}
                <div
                  data-testid="tube-led-indicator"
                  className={`mb-4 rounded border px-3 py-1 font-mono text-[11px] font-semibold tracking-wide transition-colors duration-75 ${
                    isRed
                      ? 'border-[#FCA5A5] bg-[#DC2626]/20 text-[#FCA5A5]'
                      : 'border-[#93C5FD] bg-[#2563EB]/20 text-[#93C5FD]'
                  }`}
                >
                  {readout.ledLabel}
                </div>

                {/* SVG cylinder cross section */}
                <svg
                  viewBox="0 0 260 120"
                  role="img"
                  aria-label={`차폐 튜브 센서 ${isRed ? '빨간 LED 경보' : '파란 LED 정상'} 상태`}
                  className="w-full max-w-[280px] h-auto"
                >
                  <defs>
                    <linearGradient id="tubeMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1E293B" />
                      <stop offset="35%" stopColor="#475569" />
                      <stop offset="70%" stopColor="#334155" />
                      <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                  </defs>
                  {/* Cylinder body */}
                  <rect x="28" y="34" width="204" height="58" rx="4" fill="url(#tubeMetal)" stroke="#64748B" strokeWidth="1" />
                  <ellipse cx="130" cy="92" rx="102" ry="16" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
                  {/* Top face */}
                  <ellipse cx="130" cy="34" rx="102" ry="16" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
                  {/* Active status LED ring */}
                  <ellipse
                    cx="130"
                    cy="34"
                    rx="72"
                    ry="10"
                    fill="none"
                    stroke={isRed ? '#EF4444' : '#3B82F6'}
                    strokeWidth="4"
                  />
                  {/* Center aperture */}
                  <ellipse cx="130" cy="34" rx="42" ry="5.5" fill="#081020" stroke="#64748B" strokeWidth="1" />
                  <text x="130" y="68" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    Ø300 × 100 mm · Al 6061-T6
                  </text>
                </svg>

                <p className="mt-4 text-center font-mono text-[11px] text-slate-300 sm:whitespace-nowrap">
                  {readout.modeDescription}
                </p>
              </div>
            </div>

            {/* Signal Chain Block Diagram + Readouts */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-white/10 bg-[#13223F] p-4">
                  <p className="text-xs text-slate-400">실시간 차분 전력 (ΔP)</p>
                  <p
                    data-testid="tube-delta-power"
                    className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                      isRed ? 'text-[#FCA5A5]' : 'text-[#93C5FD]'
                    }`}
                  >
                    {readout.deltaPowerSigma}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{readout.deltaPowerNote}</p>
                </div>

                <div className="rounded-md border border-white/10 bg-[#13223F] p-4">
                  <p className="text-xs text-slate-400">감지 대역 유효 하한</p>
                  <p
                    data-testid="tube-floor-dbm"
                    className="mt-1 font-mono text-2xl font-bold text-[#E4C98E] tabular-nums"
                  >
                    {readout.floorDbm} dBm
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{readout.refreshLabel}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {TUBE_MODULES.map((mod, idx) => (
                  <div
                    key={mod.id}
                    className={`rounded border border-white/10 bg-[#081020] px-3.5 py-2.5 ${
                      idx === TUBE_MODULES.length - 1 && TUBE_MODULES.length % 2 === 1
                        ? 'sm:col-span-2'
                        : ''
                    }`}
                  >
                    <p className="font-mono text-[11px] font-semibold text-[#E4C98E]">
                      {mod.id} {mod.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">{mod.spec}</p>
                  </div>
                ))}
              </div>

              <p className="font-mono text-[11px] text-slate-400 leading-relaxed">
                BATTERY: Li-ion 2S 7.4V ≥3500mAh (8h 무중단) · NOISE FLOOR: &lt;{' '}
                {readout.floorDbm} dBm @ {mode === 'deep_10s' ? '10s' : '1s'}
              </p>
            </div>
          </div>
        </div>

        {/* v1.0 vs v2.0 Comparison + Product Photo */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h3 className="font-serif text-xl font-bold text-[#0F172A]">
              전력 방사계 아키텍처 전환 및 감도 +25~35 dB 개선 근거
            </h3>
            <p className="mt-2 text-sm leading-[1.75] text-[#475569]">
              튜브 센서 강도 최적화 HLD v2.0 설계는 변조·주파수 식별(FFT)이 아닌 미약 신호 총전력
              강도 측정에 최적화되었습니다. 고속 SDR(61.44 Msps) 대신 저속 24-bit ADC와 Dicke 차동
              잠금 검파를 결합해 열 드리프트를 10–50배 억제합니다.
            </p>

            <div className="mt-6 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-[#F1F5F9] text-xs font-semibold text-[#334155]">
                  <tr>
                    <th className="px-4 py-3">설계 항목</th>
                    <th className="px-4 py-3">v1.0 (주파수 스캔)</th>
                    <th className="px-4 py-3">v2.0 (강도 측정 최적화)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {HLD_COMPARISON.map((row) => (
                    <tr key={row.item}>
                      <th className="px-4 py-3.5 text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                        {row.item}
                      </th>
                      <td className="px-4 py-3.5 text-xs text-[#64748B]">{row.v1}</td>
                      <td className="px-4 py-3.5 text-xs font-semibold text-[#0B162C] tabular-nums">
                        {row.v2}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
              <div className="flex items-center justify-center bg-[#060E1F] px-4 py-5">
                <div className="relative w-full max-w-[260px] overflow-hidden rounded-md bg-[#060E1F] shadow-lg ring-1 ring-white/10">
                  <video
                    ref={videoRef}
                    src={VIDEO_ASSETS.systemDemo}
                    poster={VIDEO_ASSETS.systemDemoPoster}
                    controls={isVideoStarted}
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsVideoStarted(true)}
                    aria-label="루메릭스 시험지 및 전파 탐지 통합 작동 시연 영상"
                    className="block aspect-[464/848] w-full bg-[#060E1F] object-contain"
                  >
                    브라우저가 HTML5 비디오 재생을 지원하지 않습니다.
                  </video>
                  {!isVideoStarted && (
                    <button
                      type="button"
                      onClick={handleStartVideo}
                      aria-label="시연 영상 재생"
                      className="group absolute inset-0 flex items-center justify-center bg-[#060E1F]/15 transition-colors hover:bg-[#060E1F]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#0B162C] shadow-xl transition-transform duration-150 group-hover:scale-105">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
              <p className="border-t border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B]">
                LUMERIX 시험지·전파 탐지 통합 작동 시연 영상 (약 61초 · 음성 내레이션 포함)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
