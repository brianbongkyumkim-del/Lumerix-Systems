import { useState } from 'react';
import { Shield } from 'lucide-react';
import { FIVE_LEVEL_PROTECTION, IMAGE_ASSETS } from '../data/lumerixData';
import { GATEWAY_SCENARIOS, type GatewayScenarioKey } from '../utils/simulation';

export function PillarSoftwareSection() {
  const [scenarioKey, setScenarioKey] = useState<GatewayScenarioKey>('exam_active');
  const [printImgFailed, setPrintImgFailed] = useState(false);

  const active =
    GATEWAY_SCENARIOS.find((s) => s.key === scenarioKey) ?? GATEWAY_SCENARIOS[0];

  const verdictStyle =
    active.verdictTone === 'blocked'
      ? 'text-[#991B1B] bg-[#FEE2E2] border-[#FCA5A5]'
      : active.verdictTone === 'alert'
      ? 'text-[#92400E] bg-[#FEF3C7] border-[#FCD34D]'
      : 'text-[#166534] bg-[#DCFCE7] border-[#86EFAC]';

  return (
    <section id="pillar-01" className="scroll-mt-16 bg-white py-20 lg:py-24 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
            01 · 시험지에 기반한 S/W (EXAM PAPER-BASED SOFTWARE)
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F172A]">
            1. 시험지에 기반한 S/W: AI 문제 풀이 차단 및 광학 보안 인쇄물
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            상용 생성형 AI·OCR·스마트 글래스가 시험 문항을 촬영하거나 업로드할 때, LEPP(Lumirex
            Examination Protection Protocol) 기반 전자서명 보호표지를 사전 검증하여 정답 및 풀이
            제공을 차단합니다. 동시에 종이 시험지 자체의 5중 시험 콘텐츠 보호 체계와 동적 허니팟
            접속 코드(135)가 온디바이스 비전 AI 모델(MobileNetV3, CRNN, YOLO, Tiny-OCR)을 교란하고
            실제 네트워크 유출 시도를 포착합니다.
          </p>
        </div>

        {/* Exam Protection Gateway Simulator */}
        <div className="mt-12 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 lg:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#0F172A]">
                Exam Protection Gateway 시뮬레이터
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                입력 시나리오를 선택하여 게이트웨이 판정 및 5중 보호 체계 작동 경로를 확인하세요.
              </p>
            </div>

            <div
              role="group"
              aria-label="게이트웨이 입력 시나리오"
              className="flex flex-wrap gap-1.5 rounded-lg bg-[#E2E8F0]/80 p-1"
            >
              {GATEWAY_SCENARIOS.map((sc) => {
                const pressed = sc.key === active.key;
                return (
                  <button
                    key={sc.key}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setScenarioKey(sc.key)}
                    className={`rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[38px] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                      pressed
                        ? 'bg-white text-[#0B162C] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-lg border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    data-testid="gateway-verdict"
                    className={`rounded border px-2.5 py-1 font-mono text-[11px] font-semibold ${verdictStyle}`}
                  >
                    {active.verdict}
                  </span>
                  <span className="font-mono text-xs text-[#475569] tabular-nums">
                    처리 지연: {active.latencyLabel}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.8] text-[#334155]">{active.summary}</p>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B]">
                활성 보호 계층:{' '}
                <span className="font-mono font-semibold text-[#0B162C]">
                  {active.activeLevels.map((l) => `L${l}`).join(' · ')}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-[#0B162C] bg-[#0B162C] p-5 text-slate-100">
              <p className="font-mono text-[11px] text-[#E4C98E] mb-3">
                LEPP 표준 보호표지 페이로드 구조 (ISO/IEC 18004:2024 응용)
              </p>
              <pre
                data-testid="lepp-json"
                className="overflow-x-auto rounded bg-[#081020] p-4 font-mono text-xs leading-[1.7] text-slate-200 tabular-nums"
              >
                {JSON.stringify(active.payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>

        {/* 5-Level Protection + Viewing Angle Optical Chart */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-serif text-xl font-bold text-[#0F172A] mb-4">
              5중 시험 콘텐츠 보호 체계 및 광학 보안 인쇄물(100)
            </h3>
            <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white">
              {FIVE_LEVEL_PROTECTION.map((item) => {
                const isActive = active.activeLevels.includes(item.level);
                return (
                  <div
                    key={item.code}
                    className={`flex items-start justify-between gap-4 px-5 py-4 transition-colors ${
                      isActive ? 'bg-white' : 'bg-[#F8FAFC] opacity-60'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-[11px] font-medium text-[#9E7121]">
                        {item.code}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#0F172A]">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">{item.desc}</p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold whitespace-nowrap ${
                        isActive ? 'text-[#1D4ED8]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {isActive ? item.status : '대기'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
              {!printImgFailed ? (
                <img
                  src={IMAGE_ASSETS.securityPrint}
                  alt="전자서명 QR과 AI 처리 금지 워터마크가 적용된 대학수학능력시험 모의 문항 보안 시험지"
                  referrerPolicy="no-referrer"
                  onError={() => setPrintImgFailed(true)}
                  className="aspect-[895/509] w-full bg-white object-contain"
                />
              ) : (
                <div className="flex aspect-[895/509] items-center justify-center text-[#64748B]">
                  <Shield className="h-8 w-8" />
                </div>
              )}
              <p className="border-t border-[#E2E8F0] px-4 py-2.5 text-xs text-[#64748B]">
                광학 보안 인쇄물(100) 적용 예시 · 전자서명 QR · AI 처리 금지 워터마크
              </p>
            </div>

            {/* Viewing Angle Dependent Optical Layer SVG Chart (특허 도 3 기반) */}
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-5">
              <p className="text-xs font-semibold text-[#0F172A]">
                시야각 의존 광학층(150) 관측 각도별 투과율 · 반사율 특성 (특허 도 3 기반)
              </p>
              <svg
                viewBox="0 0 380 185"
                role="img"
                aria-label="시야각 의존 광학층 관측 각도별 투과율과 반사율 그래프"
                className="mt-3 w-full h-auto"
              >
                {/* Normal reading band 15-45 deg */}
                <rect x="86" y="20" width="84" height="120" fill="#1D4ED8" opacity="0.08" />
                <text x="128" y="34" textAnchor="middle" fill="#1E40AF" fontSize="9" fontWeight="600">
                  정상 시야 (15°–45°)
                </text>

                {/* Steep capture band >60 deg */}
                <rect x="212" y="20" width="84" height="120" fill="#B91C1C" opacity="0.08" />
                <text x="254" y="34" textAnchor="middle" fill="#991B1B" fontSize="9" fontWeight="600">
                  안경 촬영 (&gt;60°)
                </text>

                {/* Grid & axes */}
                <line x1="44" y1="20" x2="44" y2="140" stroke="#94A3B8" strokeWidth="1" />
                <line x1="44" y1="140" x2="340" y2="140" stroke="#94A3B8" strokeWidth="1" />
                <line x1="44" y1="38" x2="340" y2="38" stroke="#E2E8F0" strokeDasharray="3 3" />
                <line x1="44" y1="89" x2="340" y2="89" stroke="#E2E8F0" strokeDasharray="3 3" />

                {/* Y labels */}
                <text x="38" y="24" textAnchor="end" fill="#64748B" fontSize="9">100%</text>
                <text x="38" y="92" textAnchor="end" fill="#64748B" fontSize="9">50%</text>
                <text x="38" y="143" textAnchor="end" fill="#64748B" fontSize="9">0%</text>

                {/* X labels */}
                <text x="44" y="156" textAnchor="middle" fill="#64748B" fontSize="9">0°</text>
                <text x="128" y="156" textAnchor="middle" fill="#64748B" fontSize="9">30°</text>
                <text x="212" y="156" textAnchor="middle" fill="#64748B" fontSize="9">60°</text>
                <text x="296" y="156" textAnchor="middle" fill="#64748B" fontSize="9">90°</text>

                {/* Transmittance curve (blue) */}
                <path
                  d="M 44 36 C 100 32, 150 38, 178 52 C 204 66, 224 114, 296 132"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.5"
                />
                {/* Reflectance curve (amber/brass) */}
                <path
                  d="M 44 128 C 100 130, 150 124, 178 108 C 204 92, 224 46, 296 28"
                  fill="none"
                  stroke="#B4842E"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />

                {/* Legend */}
                <line x1="74" y1="174" x2="94" y2="174" stroke="#1D4ED8" strokeWidth="2.5" />
                <text x="100" y="177" fill="#334155" fontSize="9.5">투과율 (응시자 가독성 ≥85%)</text>
                <line x1="224" y1="174" x2="244" y2="174" stroke="#B4842E" strokeWidth="2.5" strokeDasharray="5 3" />
                <text x="250" y="177" fill="#334155" fontSize="9.5">반사율 (고경사각 차폐)</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
