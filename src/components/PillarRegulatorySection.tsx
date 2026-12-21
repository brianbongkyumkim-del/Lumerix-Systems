import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Link2,
  Monitor,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  ARCHIVE_RECORDS,
  FIELD_RESPONSE_STEPS,
  IMAGE_ASSETS,
  INSTITUTIONAL_GOVERNANCE_RULES,
} from '../data/lumerixData';
import {
  buildBlockchainLedger,
  verifyBlockchainLedger,
} from '../utils/simulation';

function shortHash(hash: string): string {
  if (hash.length <= 16) return hash;
  return `${hash.slice(0, 10)}…${hash.slice(-8)}`;
}

export function PillarRegulatorySection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedKey, setSelectedKey] = useState(ARCHIVE_RECORDS[0].key);
  const [tamperedKey, setTamperedKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeStep =
    FIELD_RESPONSE_STEPS[activeStepIdx] ?? FIELD_RESPONSE_STEPS[0];
  const active =
    ARCHIVE_RECORDS.find((r) => r.key === selectedKey) ?? ARCHIVE_RECORDS[0];
  const jsonString = JSON.stringify(active.payload, null, 2);

  const ledgerBlocks = useMemo(
    () =>
      buildBlockchainLedger(
        ARCHIVE_RECORDS.map((r) => ({
          key: r.key,
          num: r.num,
          title: r.title,
          actor: r.actor,
          timestamp: r.timestamp,
          payload: r.payload,
        })),
        tamperedKey
      ),
    [tamperedKey]
  );

  const verification = useMemo(
    () => verifyBlockchainLedger(ledgerBlocks),
    [ledgerBlocks]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = jsonString;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="pillar-03"
      className="scroll-mt-16 bg-white py-20 lg:py-24 border-b border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
            03 · 감독시스템 · 블록체인 제도적 부정시험 방지 시스템
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F172A]">
            3. 감독시스템과 블록체인을 이용한 제도적 부정시험 방지 시스템
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            기술 탐지(① 시험지 S/W · ② 전파탐지 H/W)만으로는 부정행위 판정의
            공정성과 법적 증거 능력을 담보할 수 없습니다. LUMERIX는{' '}
            <strong className="font-semibold text-[#0F172A]">
              WaveScope 현장 감독시스템(15초 ACK 승계·사후 정밀 수색)
            </strong>
            으로 무고 피해를 방지하고, 확보된 4대 현장 증빙을{' '}
            <strong className="font-semibold text-[#0F172A]">
              SHA-256 해시 체인 기반 블록체인 불변 원장
            </strong>
            과 지정 기관 서버에 영구 봉인해 사후 위·변조가 불가능한 제도적 방지
            체계를 완성합니다.
          </p>
        </div>

        {/* Part A: 4-Step Supervision System Protocol */}
        <div className="mt-12 rounded-lg border border-[#E2E8F0] bg-white p-6 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#9E7121]">
                PART A · WAVESCOPE SUPERVISION SYSTEM
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#0F172A]">
                탐지부터 WaveScope 확인·사후 정밀 수색·블록체인 봉인까지 4단계 감독 절차
              </h3>
            </div>
            <p className="text-xs font-medium text-[#64748B]">
              인간 개입형(Human-in-the-Loop) · 무고 피해 방지
            </p>
          </div>

          <div
            role="tablist"
            aria-label="현장 감독 4단계 절차"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {FIELD_RESPONSE_STEPS.map((st, idx) => {
              const selected = idx === activeStepIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors duration-75 ${
                    selected
                      ? 'border-[#0B162C] bg-[#0B162C] text-white'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8] hover:bg-white'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      selected ? 'text-[#E4C98E]' : 'text-[#9E7121]'
                    }`}
                  >
                    {st.phase}
                  </span>
                  <span className="mt-1.5 text-sm font-bold leading-snug">
                    {st.shortTitle}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      selected ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {st.shortSub}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeStep.heading}
            className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif text-lg font-bold text-[#0F172A]">
                {activeStep.heading}
              </h4>
              <span className="font-mono text-xs font-semibold text-[#1E40AF]">
                {activeStep.stateNote}
              </span>
            </div>
            <p className="mt-3 max-w-4xl text-sm leading-[1.85] text-[#475569]">
              {activeStep.detail}
            </p>
          </div>
        </div>

        {/* Part B: Interactive Blockchain Immutable Evidence Ledger */}
        <div className="mt-10 rounded-lg border border-[#0B162C] bg-[#0B162C] p-6 lg:p-8 text-white">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-6">
            <div>
              <p className="font-mono text-[11px] text-[#E4C98E]">
                PART B · BLOCKCHAIN IMMUTABLE EVIDENCE LEDGER (SHA-256 HASH CHAIN)
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-white">
                블록체인 기반 증거 무결성 원장 및 위·변조 실시간 검증 시뮬레이터
              </h3>
              <p className="mt-1.5 text-xs text-slate-300">
                임의의 블록에서 &lsquo;위·변조 시연&rsquo;을 눌러 해당 블록과 후속 블록의
                SHA-256 체인이 연쇄적으로 단절되는 원리를 확인하세요.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                data-testid="ledger-status"
                className={`inline-flex items-center gap-2 rounded border px-3 py-1.5 font-mono text-xs font-semibold ${
                  verification.allValid
                    ? 'border-[#86EFAC]/50 bg-[#166534]/30 text-[#86EFAC]'
                    : 'border-[#FCA5A5]/60 bg-[#991B1B]/40 text-[#FCA5A5]'
                }`}
              >
                {verification.allValid ? (
                  <>
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>
                      체인 무결성 정상 ({verification.validCount}/{ledgerBlocks.length})
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>
                      변조 탐지 · 블록 #{verification.brokenIndex} 이후 단절 (
                      {verification.validCount}/{ledgerBlocks.length})
                    </span>
                  </>
                )}
              </div>

              {tamperedKey !== null && (
                <button
                  type="button"
                  onClick={() => setTamperedKey(null)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors duration-75 whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>원장 복원</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {ledgerBlocks.map((block) => {
              const isSelected = block.key === active.key;
              return (
                <article
                  key={block.key}
                  data-testid={`ledger-block-${block.index}`}
                  className={`flex flex-col justify-between rounded-lg border p-4 transition-colors duration-75 ${
                    block.tampered
                      ? 'border-[#EF4444] bg-[#450A0A]/50'
                      : block.linkBroken
                      ? 'border-[#F59E0B] bg-[#451A03]/45'
                      : isSelected
                      ? 'border-[#E4C98E] bg-[#13223F]'
                      : 'border-white/12 bg-[#081020]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#E4C98E]">
                        BLOCK #{block.index}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded ${
                          block.tampered
                            ? 'bg-[#DC2626] text-white'
                            : block.linkBroken
                            ? 'bg-[#D97706] text-white'
                            : 'bg-[#166534]/50 text-[#86EFAC]'
                        }`}
                      >
                        {block.tampered
                          ? 'TAMPERED'
                          : block.linkBroken
                          ? 'CHAIN BROKEN'
                          : 'VERIFIED'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedKey(block.key)}
                      className="mt-2.5 block w-full text-left"
                    >
                      <h4 className="text-sm font-bold leading-snug text-white hover:text-[#E4C98E] transition-colors">
                        {block.title}
                      </h4>
                    </button>

                    <dl className="mt-3 space-y-2 border-t border-white/10 pt-3 font-mono text-[10px]">
                      <div>
                        <dt className="text-slate-400">PREV HASH</dt>
                        <dd className="text-slate-200 flex items-center gap-1 mt-0.5 tabular-nums">
                          <Link2 className="h-3 w-3 text-[#E4C98E] shrink-0" />
                          <span className="truncate">{shortHash(block.prevHash)}</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">BLOCK HASH (SHA-256)</dt>
                        <dd
                          className={`mt-0.5 truncate tabular-nums ${
                            block.valid ? 'text-[#86EFAC]' : 'text-[#FCA5A5]'
                          }`}
                        >
                          {shortHash(block.blockHash)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-400">SIGNER / UTC</dt>
                        <dd className="mt-0.5 text-slate-300 truncate">
                          {block.actor}
                        </dd>
                        <dd className="text-slate-400 tabular-nums">{block.timestamp}</dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setTamperedKey((prev) =>
                        prev === block.key ? null : block.key
                      )
                    }
                    className={`mt-4 inline-flex min-h-[34px] w-full items-center justify-center rounded border px-3 py-1.5 text-[11px] font-semibold transition-colors duration-75 ${
                      block.tampered
                        ? 'border-[#FCA5A5] bg-[#DC2626]/30 text-white hover:bg-[#DC2626]/50'
                        : 'border-white/20 bg-white/5 text-slate-200 hover:bg-white/15'
                    }`}
                  >
                    {block.tampered
                      ? '변조 해제 · 복원'
                      : `블록 #${block.index} 위·변조 시연`}
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* Institutional Governance 3 Principles */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {INSTITUTIONAL_GOVERNANCE_RULES.map((rule) => (
            <article
              key={rule.code}
              className="rounded-lg border border-[#E2E8F0] bg-white p-6"
            >
              <p className="font-mono text-[11px] font-medium text-[#9E7121]">
                {rule.code}
              </p>
              <h3 className="mt-2 font-serif text-base font-bold text-[#0F172A]">
                {rule.title}
              </h3>
              <p className="mt-2.5 text-xs leading-[1.8] text-[#475569]">
                {rule.desc}
              </p>
            </article>
          ))}
        </div>

        {/* Part C: Interactive 4-Record Archive Explorer */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-serif text-lg font-bold text-[#0F172A]">
              규제통합관리 · 지정 기관 서버 영구 기록 탐색기
            </h3>
            <p className="mt-1 text-xs text-[#64748B] mb-5">
              블록체인 원장에 앵커링되는 4대 증빙 패키지의 상세 JSON 구조를 확인하세요.
            </p>

            <div
              className="space-y-3"
              role="tablist"
              aria-label="규제통합관리 증빙 유형 선택"
            >
              {ARCHIVE_RECORDS.map((rec) => {
                const selected = rec.key === active.key;
                return (
                  <button
                    key={rec.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedKey(rec.key)}
                    className={`w-full rounded-lg border p-4 text-left transition-colors duration-75 ${
                      selected
                        ? 'border-[#0B162C] bg-[#0B162C] text-white'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          selected ? 'text-[#E4C98E]' : 'text-[#9E7121]'
                        }`}
                      >
                        {rec.num}
                      </span>
                      <span
                        className={`text-[11px] font-medium whitespace-nowrap ${
                          selected ? 'text-slate-300' : 'text-[#64748B]'
                        }`}
                      >
                        {rec.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-bold leading-snug">
                      {rec.title}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        selected ? 'text-slate-300' : 'text-[#475569]'
                      }`}
                    >
                      {rec.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-lg border border-[#0B162C] bg-[#0B162C] p-6 text-white">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[11px] text-[#E4C98E]">
                    DESIGNATED SERVER · BLOCKCHAIN ANCHORED PAYLOAD
                  </p>
                  <h4
                    data-testid="archive-title"
                    className="mt-1 text-base font-bold text-white"
                  >
                    {active.bundleTitle}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded border border-white/20 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>JSON 복사</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="archive-json"
                className="overflow-x-auto rounded bg-[#081020] p-4 font-mono text-xs leading-[1.75] text-slate-200 tabular-nums"
              >
                {jsonString}
              </pre>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 rounded-lg border border-[#E2E8F0] bg-white p-6 items-center">
              <div className="sm:col-span-7">
                <p className="text-xs font-semibold text-[#9E7121]">
                  법적 증거 능력 및 개인정보 보호 원칙
                </p>
                <p className="mt-2 text-xs leading-[1.8] text-[#475569]">
                  정상 시험 중에는 원음·패킷 내용·응시자 민감 개인정보를 저장하지
                  않으며, 블록체인 원장 앵커링 및 규제통합관리 변환은 현장 감독관
                  확인과 사후 수색을 통해 적법하게 확보된 사건 증빙에 한하여
                  지정된 기관 서버로 이관됩니다.
                </p>
              </div>
              <div className="sm:col-span-5 overflow-hidden rounded border border-[#E2E8F0] bg-[#0B162C]">
                {!imgFailed ? (
                  <img
                    src={IMAGE_ASSETS.controlCenter}
                    alt="규제통합관리 보안 관제실 내부"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/9] items-center justify-center text-slate-300">
                    <Monitor className="h-6 w-6" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
