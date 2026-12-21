import { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  FSS_ATTENUATION_BANDS,
  HETEROGENEOUS_NODES,
  HW_DEPLOYMENT_COMPARISON,
  HW_POC_BENCHMARKS,
  OPTICAL_DEFENSE_SPECS,
} from '../data/lumerixData';
import {
  evaluateUltrasonicGate,
  type UltrasonicGateInput,
} from '../utils/simulation';

const SAFETY_TOGGLES: Array<{
  key: keyof UltrasonicGateInput;
  label: string;
  desc: string;
}> = [
  {
    key: 'noHearingAidUser',
    label: '사전 등록된 보청기·인공와우 착용자 부재',
    desc: '고사장 내 청각 보조기기 착용자 미배정 확인',
  },
  {
    key: 'splWithinLimit',
    label: '음압 레벨(SPL) 110 dB 이하 제한',
    desc: '25 kHz 기준 SPL 104 dB 안전 마진 확보',
  },
  {
    key: 'authorityApproved',
    label: '고사 주관 기관의 사전 승인 완료',
    desc: '일반 교실 기본값 OFF · 승인 문서 연동 필수',
  },
];

export function PillarHwInfraSection() {
  const [gateInput, setGateInput] = useState<UltrasonicGateInput>({
    noHearingAidUser: true,
    splWithinLimit: true,
    authorityApproved: false,
  });

  const gateResult = evaluateUltrasonicGate(gateInput);

  const toggleCondition = (key: keyof UltrasonicGateInput) => {
    setGateInput((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="pillar-02b-infra"
      className="scroll-mt-16 bg-white py-20 lg:py-24 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        {/* Part 2: Physical 1st Defense Line - Optical Security Print (100) */}
        <div>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
              02-B · 비침습 다중 센서 · 물리·광학 방어 인프라
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.65rem,2.8vw,2.25rem)] font-bold leading-tight text-[#0F172A]">
              물리적 1차 방어선(광학 보안 인쇄물 100) 및 이종 센서 하드웨어 망
            </h2>
            <p className="mt-3 text-[15px] leading-[1.8] text-[#475569]">
              별도의 전자장비 이전에 응시자가 손에 쥔 용지 기재(110)와 문항 인쇄 영역(120) 위의
              다층 광학·전도성 인쇄 요소로 스마트 안경 카메라를 물리적으로 교란하고, 고사장 내부
              3종 이종 센서 노드와 창호 수동 FSS(810)가 전파·음향·미세진동 경로를 다층 방어합니다.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OPTICAL_DEFENSE_SPECS.map((spec) => (
              <article
                key={spec.ref}
                className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
                    도면 부호 {spec.ref}
                  </p>
                  <h3 className="mt-2 font-serif text-base font-bold leading-snug text-[#0F172A]">
                    {spec.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-[1.8] text-[#475569]">{spec.desc}</p>
                </div>
                <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-mono text-[11px] font-semibold text-[#0B162C] tabular-nums">
                  {spec.metric}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Part 3: Heterogeneous Sensor Hardware + Interactive Ultrasonic Safety Gate (530) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
                3종 비침습 하드웨어 노드 구성
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#0F172A]">
                무선 관측(610) · 비식별 음향(510) · 압전 미세진동(710·720)
              </h3>
            </div>

            <div className="space-y-4">
              {HETEROGENEOUS_NODES.map((node) => (
                <article
                  key={node.ref}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#9E7121]">
                      {node.ref}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#1E40AF] tabular-nums">
                      {node.metric}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-[#0F172A]">{node.title}</h4>
                  <p className="mt-1 font-mono text-[11px] text-[#64748B]">{node.protocols}</p>
                  <p className="mt-2.5 text-xs leading-[1.8] text-[#475569]">{node.desc}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive 3-Condition Ultrasonic Safety Gate (520, 530) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-lg border border-[#0B162C] bg-[#0B162C] p-6 text-white">
              <div>
                <p className="font-mono text-[11px] text-[#E4C98E]">
                  SAFETY GATE INTERLOCK (520 · 530)
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-white">
                  조건부 초음파 출력 안전 게이트 검증기
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  24~26 kHz 출력부(520)는 아래 3가지 안전 조건이 모두 충족될 때만 물리적으로 구동이
                  허용됩니다.
                </p>

                <div className="mt-5 space-y-2.5">
                  {SAFETY_TOGGLES.map((item) => (
                    <label
                      key={item.key}
                      className="flex cursor-pointer items-start gap-3 rounded-md border border-white/15 bg-[#13223F] p-3.5 hover:border-[#E4C98E]/60 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={gateInput[item.key]}
                        onChange={() => toggleCondition(item.key)}
                        className="mt-0.5 h-4 w-4 accent-[#E4C98E] shrink-0"
                      />
                      <div>
                        <p className="text-xs font-semibold text-white leading-snug">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-300">{item.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div
                data-testid="ultrasonic-gate-status"
                className={`mt-6 rounded-md border p-4 ${
                  gateResult.permitted
                    ? 'border-[#86EFAC]/50 bg-[#166534]/30'
                    : 'border-[#FCA5A5]/45 bg-[#7F1D1D]/30'
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                  {gateResult.permitted ? (
                    <ShieldCheck className="h-4 w-4 text-[#86EFAC] shrink-0" />
                  ) : (
                    <ShieldAlert className="h-4 w-4 text-[#FCA5A5] shrink-0" />
                  )}
                  <span className={gateResult.permitted ? 'text-[#86EFAC]' : 'text-[#FCA5A5]'}>
                    {gateResult.outputLabel}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-200">{gateResult.reason}</p>
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-3 font-mono text-[11px] tabular-nums">
                  <div>
                    <span className="text-slate-400 block">출력 음압 (25 kHz)</span>
                    <span className="font-bold text-white">{gateResult.splDb} dB SPL</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">마이크 SNR 저하</span>
                    <span className="font-bold text-white">
                      {gateResult.snrDropDb > 0 ? `−${gateResult.snrDropDb} dB` : '0 dB (비활성)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 4: Passive FSS (810) Attenuation Chart + Independent Safety Bypass (830) */}
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
                PASSIVE SHIELDING FSS (810) · SAFETY BYPASS (830)
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#0F172A]">
                수동 주파수 선택 표면(FSS)과 독립 안전 통신 경로
              </h3>
              <p className="mt-3 text-xs leading-[1.85] text-[#475569]">
                전력을 소모해 전파를 쏘는 불법 재머와 달리, 고사장 창호·외벽의 다중 패치형 FSS
                필름(810)은 특정 통신 대역만 물리적으로 반사·감쇠시키는 수동 대역 저지 필터입니다.
                일반 유리 창호(0 dB) 대비 2.4 GHz 대역 24.5 dB, 5.8 GHz 대역 21.8 dB 감쇠를
                달성하며, 화재 수신기 및 119/112 재난안전통신망(PS-LTE)·감독관 비상 대역(830)은
                차폐 바이패스 유선 백홀로 100% 독립 유지됩니다.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5">
                <svg
                  viewBox="0 0 560 220"
                  role="img"
                  aria-label="수동 FSS 필름 주파수 대역별 전파 감쇠 성능 그래프"
                  className="w-full h-auto"
                >
                  {/* Grid lines (0, 10, 20, 30 dB) mapping x: 155 -> 495 (width 340) */}
                  {[0, 10, 20, 30].map((db) => {
                    const x = 155 + (db / 30) * 340;
                    const isTarget = db === 20;
                    return (
                      <g key={db}>
                        <line
                          x1={x}
                          y1={20}
                          x2={x}
                          y2={182}
                          stroke={isTarget ? '#9E7121' : '#E2E8F0'}
                          strokeWidth={isTarget ? 1.5 : 1}
                          strokeDasharray={isTarget ? '4 3' : undefined}
                        />
                        <text
                          x={x}
                          y={198}
                          textAnchor="middle"
                          fill={isTarget ? '#9E7121' : '#64748B'}
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight={isTarget ? '600' : '400'}
                        >
                          {db} dB{isTarget ? ' 목표' : ''}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bars */}
                  {FSS_ATTENUATION_BANDS.map((item, idx) => {
                    const y = 34 + idx * 38;
                    const barW = (item.db / 30) * 340;
                    return (
                      <g key={item.band}>
                        <text
                          x={145}
                          y={y + 13}
                          textAnchor="end"
                          fill="#0F172A"
                          fontSize="11"
                          fontWeight="600"
                        >
                          {item.band}
                        </text>
                        <rect
                          x={155}
                          y={y}
                          width={340}
                          height={18}
                          rx={3}
                          fill="#F1F5F9"
                        />
                        <rect
                          x={155}
                          y={y}
                          width={barW}
                          height={18}
                          rx={3}
                          fill={item.measured ? '#0B162C' : '#64748B'}
                        />
                        <text
                          x={155 + barW + 6}
                          y={y + 13}
                          fill="#0B162C"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          {item.measured ? `${item.db} dB` : '≥20 dB'}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-[11px] text-[#64748B]">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0B162C]" />
                      실측 모의 시험 (PoC)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#64748B]" />
                      설계 최소 목표 (≥20 dB)
                    </span>
                  </div>
                  <span className="font-mono text-[10px]">기준선: 일반 유리 창호 0 dB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 5: Dual Deployment Models + 30-Seat PoC Benchmark Summary */}
        <div className="space-y-8">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
              ENVIRONMENT-BASED DEPLOYMENT & POC BENCHMARKS
            </p>
            <h3 className="mt-1 font-serif text-xl font-bold text-[#0F172A]">
              환경별 이원화 구축 모델 및 표준 30인 교실(9m × 8m × 2.6m) PoC 성능 비교
            </h3>
          </div>

          {/* Dual Hardware Deployment Matrix */}
          <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#F1F5F9] font-semibold text-[#334155]">
                <tr>
                  <th className="px-5 py-3.5 w-[18%]">비교 항목</th>
                  <th className="px-5 py-3.5 w-[41%]">완전 매립형 고도화 모델</th>
                  <th className="px-5 py-3.5 w-[41%]">무공사 Plug-and-Play 경량 모델</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] bg-white">
                {HW_DEPLOYMENT_COMPARISON.map((row) => (
                  <tr key={row.aspect}>
                    <th className="px-5 py-3.5 font-bold text-[#0B162C] whitespace-nowrap align-top">
                      {row.aspect}
                    </th>
                    <td className="px-5 py-3.5 leading-relaxed text-[#334155] align-top">
                      {row.embedded}
                    </td>
                    <td className="px-5 py-3.5 leading-relaxed text-[#475569] align-top">
                      {row.plugAndPlay}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 30-Seat PoC Quantitative Table */}
          <div className="overflow-x-auto rounded-lg border border-[#E2E8F0]">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-[#0B162C] font-semibold text-white">
                <tr>
                  <th className="px-5 py-3.5">하드웨어 모듈</th>
                  <th className="px-5 py-3.5">측정 지표</th>
                  <th className="px-5 py-3.5">종래 기술</th>
                  <th className="px-5 py-3.5 text-[#E4C98E]">루메릭스 통합 하드웨어</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] bg-white">
                {HW_POC_BENCHMARKS.map((row) => (
                  <tr key={row.module} className="hover:bg-[#F8FAFC]">
                    <th className="px-5 py-3.5 font-bold text-[#0B162C] whitespace-nowrap">
                      {row.module}
                    </th>
                    <td className="px-5 py-3.5 text-[#475569]">{row.metric}</td>
                    <td className="px-5 py-3.5 font-mono text-[#64748B] tabular-nums">
                      {row.legacy}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#0B162C] tabular-nums">
                      {row.lumerix}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 text-xs leading-relaxed text-[#475569]">
            <strong className="font-semibold text-[#0F172A]">실증 단계 안내:</strong> 위 수치는
            통합사업계획서 및 특허 명세서에 명시된 상용 배포 전 모의 시험(PoC) 단계의 목표·검증
            데이터입니다. 실제 교육·자격시험 현장 파일럿을 통한 건물 구조별 전파 감쇄 편차와 정상
            행동 기반 오탐률 반복 보정이 상용화의 핵심 검증 과제입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
