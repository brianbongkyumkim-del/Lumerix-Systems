import { useState } from 'react';
import { computeFusionRisk, type EvidenceFlags } from '../utils/simulation';

const SEATS = Array.from({ length: 30 }, (_, idx) => ({
  id: idx + 1,
  label: `S${String(idx + 1).padStart(2, '0')}`,
}));

const EVIDENCE_ITEMS: Array<{
  key: keyof EvidenceFlags;
  label: string;
  desc: string;
  weight: string;
}> = [
  {
    key: 'rfTube',
    label: '무선신호 급증 + 튜브 BLE 탐지 (S12 빨간 LED)',
    desc: 'RSSI 메타데이터 기반 GPR 사후 확률',
    weight: 'w = 2.0',
  },
  {
    key: 'honeypot',
    label: '허니팟 접속 코드(135) 실제 네트워크 접속',
    desc: '동적 Nonce URL HTTP/DNS 질의 검증',
    weight: 'w = 3.5',
  },
  {
    key: 'acoustic',
    label: '환경 음향 관측부(510) 저음량 발화 TDOA',
    desc: '원음 미저장 · MFCC/ZCR 특징량 추출',
    weight: 'w = 1.2',
  },
  {
    key: 'gesture',
    label: '책상 압전 센서·답안지 미세 탭 동작 (160, 720)',
    desc: '1초 내 3회 균일 반복 탭 (무선 급증 동반 시 반영)',
    weight: 'w = 1.0',
  },
  {
    key: 'multipathPenalty',
    label: '다중경로 반사 중복 보정 항 λC(s) 적용',
    desc: '동일 신호 반사 중복 산정 억제 페널티',
    weight: '−1.4 감산',
  },
];

export function PillarFusionSection() {
  const [flags, setFlags] = useState<EvidenceFlags>({
    rfTube: true,
    honeypot: true,
    acoustic: false,
    gesture: false,
    multipathPenalty: true,
  });
  const [handover, setHandover] = useState(false);
  const fusion = computeFusionRisk(flags);

  const toggleFlag = (key: keyof EvidenceFlags) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scoreTone =
    fusion.level === 'inspect'
      ? 'text-[#991B1B] bg-[#FEE2E2] border-[#FCA5A5]'
      : fusion.level === 'watch'
      ? 'text-[#92400E] bg-[#FEF3C7] border-[#FCD34D]'
      : 'text-[#166534] bg-[#DCFCE7] border-[#86EFAC]';

  return (
    <section id="pillar-02b" className="scroll-mt-16 bg-[#F8FAFC] py-20 lg:py-24 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
            02-C · 전파 탐지 H/W 다중 센서 융합 · GPR 좌석 측위
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F172A]">
            수신 전용 RF 노드(610a–610d) · GPR 좌석 측위 및 수동 FSS 차폐
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            단일 센서의 오탐을 원천 배제하기 위해 수신 전용 무선 관측 노드(610a–610d), 책상 튜브
            센서(Lumirex_Mini_S1_RevA_Fixed), 환경 음향 관측부(510), 책상·답안지 미세 탭 동작
            감지부(160, 710, 720) 및 수동 차폐 FSS(810)의 이종 물리 신호를 5초 시공간 윈도우에
            정렬합니다. 산출된 좌석 후보(S12·S13)와 우선도 점수 R(s)는 03번 감독시스템·블록체인
            제도적 방지 체계로 즉시 인계됩니다.
          </p>
        </div>

        {/* 30-Seat Map + Evidence Risk Calculator */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Seat Grid Map */}
          <div className="lg:col-span-7 rounded-lg border border-[#E2E8F0] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <p className="text-sm font-semibold text-[#0F172A]">
                30인 시험장 GPR 95% 신뢰 타원 및 튜브 LED 관제 맵
              </p>
              <span className="text-xs text-[#64748B]">백색 목록 차감 · 페이로드 미수집</span>
            </div>

            <div className="rounded-lg border border-[#CBD5E1] bg-white p-4">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#475569] mb-3">
                <span>610a RF/음향 노드</span>
                <span className="font-sans font-medium text-[#0B162C]">교탁 · 감독관 단말 P₁ 위치</span>
                <span>610b RF/음향 노드</span>
              </div>

              <div
                data-testid="seat-grid"
                className="grid grid-cols-5 sm:grid-cols-6 gap-2"
              >
                {SEATS.map((seat) => {
                  const isS12 = seat.id === 12;
                  const isS13 = seat.id === 13;
                  const highlightS12 = isS12 && fusion.level !== 'normal';
                  const highlightS13 = isS13 && fusion.level !== 'normal';

                  let seatClass = 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]';
                  let statusText = '정상';

                  if (highlightS12) {
                    seatClass =
                      fusion.level === 'inspect'
                        ? 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B] font-semibold'
                        : 'border-[#D97706] bg-[#FEF3C7] text-[#92400E] font-semibold';
                    statusText = `${fusion.s12Prob}% · RED`;
                  } else if (highlightS13) {
                    seatClass =
                      fusion.level === 'inspect'
                        ? 'border-[#F59E0B] bg-[#FEF3C7] text-[#92400E] font-semibold'
                        : 'border-[#CBD5E1] bg-[#F1F5F9] text-[#334155]';
                    statusText = `${fusion.s13Prob}% 후보`;
                  }

                  return (
                    <div
                      key={seat.id}
                      className={`rounded border px-2 py-2 text-center transition-colors ${seatClass}`}
                    >
                      <p className="font-mono text-xs tabular-nums">{seat.label}</p>
                      <p className="mt-0.5 text-[10px] leading-tight whitespace-nowrap">
                        {statusText}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#475569] mt-3 pt-3 border-t border-[#E2E8F0]">
                <span>610c RF/음향 노드</span>
                <span data-testid="gpr-summary" className="text-[#0B162C] font-semibold">
                  {fusion.level === 'normal'
                    ? '기저선 정상 범위 (신뢰 타원 미활성)'
                    : `GPR 후보: S12 (${fusion.s12Prob}%) · S13 (${fusion.s13Prob}%) | 95% 신뢰 반경 ${fusion.confidenceRadiusMeters.toFixed(1)}m`}
                </span>
                <span>610d RF/음향 노드</span>
              </div>
            </div>

            {/* FSS & Acoustic Safety Gate */}
            <div className="mt-5 rounded-md border border-[#E2E8F0] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0F172A]">
                  수동 차폐 FSS(810) 및 조건부 음향 안전 게이트(530)
                </p>
                <span className="text-[11px] font-medium text-[#1E40AF]">
                  독립 안전 통신 경로(830) 유지
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                창호 FSS는 2.4 GHz(24.5 dB)·5 GHz(21.8 dB)·5G NR(n77/n78)·LTE 대역을 능동 재밍
                없이 수동 감쇠하며, 화재 수신기 및 PS-LTE 재난안전통신망은 차폐 바이패스 유선 백홀로
                100% 보호됩니다. 조건부 초음파 출력부(24–26 kHz)는 보청기 미착용·SPL ≤110 dB·기관
                승인 시에만 작동합니다(일반 교실 OFF).
              </p>
            </div>
          </div>

          {/* Evidence Toggle Calculator */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="font-serif text-lg font-bold text-[#0F172A]">
                  다중 증거 융합 위험도 R(s) 산출기
                </h3>
                <span className="font-mono text-[11px] text-[#9E7121]">ΔT = 5.0s</span>
              </div>
              <p className="text-xs text-[#64748B] mb-4">
                R(s) = 100·σ(Σwₖqₖ(s) − λC(s) + β₀) 계산 결과를 확인하세요.
              </p>

              <div className="space-y-2.5">
                {EVIDENCE_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-start justify-between gap-3 rounded-md border border-[#E2E8F0] bg-white p-3 hover:border-[#94A3B8] transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={flags[item.key]}
                        onChange={() => toggleFlag(item.key)}
                        className="mt-0.5 h-4 w-4 accent-[#0B162C] shrink-0"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#0F172A] leading-snug">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#64748B]">{item.desc}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#475569] whitespace-nowrap shrink-0 tabular-nums">
                      {item.weight}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#64748B]">좌석 S12 점검 우선도 점수 R(s)</span>
                <span
                  data-testid="fusion-badge"
                  className={`rounded border px-2.5 py-1 text-xs font-semibold ${scoreTone}`}
                >
                  {fusion.statusLabel}
                </span>
              </div>

              <p
                data-testid="fusion-score"
                className="mt-2 font-mono text-4xl font-bold text-[#0B162C] tabular-nums"
              >
                {fusion.roundedScore}
                <span className="ml-1.5 text-lg font-normal text-[#64748B]">점</span>
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#475569]">
                {fusion.level === 'inspect'
                  ? handover
                    ? '15초 ACK 미응답 승계: 부감독관 #2 자동 배정 (보행거리 6.1m · 무음 햅틱 통보)'
                    : '최적 감독관 배정 Jᵢ 최소: 정감독관 #1 (보행거리 4.2m · 무음 햅틱 통보 · 15초 내 ACK 미응답 시 부감독관 자동 승계)'
                  : '단일 또는 낮은 상관 신호로 무음 현장 점검 통보가 보류되었습니다.'}
              </p>

              <button
                type="button"
                disabled={fusion.level !== 'inspect'}
                onClick={() => setHandover((prev) => !prev)}
                className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center rounded-md bg-[#0B162C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#13223F] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {handover ? '정감독관 #1 배정으로 복귀' : '15초 ACK 미응답 자동 승계 시연'}
              </button>
            </div>
          </div>
        </div>

        {/* Handoff Strip to Pillar 03 (Supervision & Blockchain) */}
        <div className="mt-10 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-6 py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
              NEXT STAGE · H/W → INSTITUTIONAL GOVERNANCE
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              R(s) ≥ 75 이상 감지 이벤트는 단독 처벌 없이 03번 감독시스템과 블록체인 불변 원장으로
              이관되어 인간 개입형 검증을 거칩니다.
            </p>
          </div>
          <a
            href="#pillar-03"
            className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#0B162C] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#13223F] transition-colors"
          >
            03 감독·블록체인 시스템 보기
          </a>
        </div>
      </div>
    </section>
  );
}
