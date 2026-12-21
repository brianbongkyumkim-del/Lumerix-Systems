import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { IR_PURPOSE_OPTIONS, generateIrMemo, type IrPurposeKey } from '../utils/simulation';

export function ContactFooter() {
  const [orgName, setOrgName] = useState('');
  const [purpose, setPurpose] = useState<IrPurposeKey>('adoption');
  const [copied, setCopied] = useState(false);

  const memoText = generateIrMemo(orgName, purpose);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(memoText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = memoText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <section id="contact" className="scroll-mt-16 bg-[#0B162C] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#E4C98E]">도입 및 사업협력 안내</p>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-bold leading-tight text-white">
                AI 시대의 공정한 교육환경을 함께 구축할 파트너를 찾습니다
              </h2>
              <dl className="mt-8 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-slate-400">공식 도입·사업 협력 창구</dt>
                  <dd className="font-semibold text-white">㈜루메릭스 (LUMERIX)</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-slate-400">대표이사 · 직통 연락처</dt>
                  <dd className="font-mono font-semibold text-white tabular-nums">
                    김상욱 · 010-8325-1138
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-slate-400">공식 도메인</dt>
                  <dd className="font-mono text-[#E4C98E]">www.lumerix.systems</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-white/15 bg-[#13223F] p-6 lg:p-8">
              <h3 className="font-serif text-lg font-bold text-white">
                도입 및 사업협력 요청 메모 작성기
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-5">
                <div className="sm:col-span-2">
                  <label htmlFor="contact-org" className="block text-xs font-medium text-slate-200 mb-1.5">
                    소속 기관명 (선택)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="예: ○○대학교 평가처"
                    className="w-full min-h-[42px] rounded-md border border-white/20 bg-[#0B162C] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-[#E4C98E]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label
                    htmlFor="contact-purpose"
                    className="block text-xs font-medium text-slate-200 mb-1.5"
                  >
                    문의 목적
                  </label>
                  <select
                    id="contact-purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value as IrPurposeKey)}
                    className="w-full min-h-[42px] rounded-md border border-white/20 bg-[#0B162C] px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-[#E4C98E]"
                  >
                    {IR_PURPOSE_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                data-testid="contact-memo-preview"
                className="mt-5 whitespace-pre-line rounded-md border border-white/10 bg-[#081020] p-4 text-xs leading-[1.85] text-slate-200"
              >
                {memoText}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0B162C] hover:bg-slate-100 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>클립보드에 복사되었습니다</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>요청 문구 클립보드 복사</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#081020] border-t border-white/10 py-10 text-slate-400">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-xs leading-relaxed">
            <p className="font-semibold text-white">LUMERIX · ㈜루메릭스</p>
            <p className="mt-1">
              www.lumerix.systems · 시험지 S/W · 전파탐지 H/W · 감독·블록체인 제도적 부정시험 방지 체계
            </p>
          </div>
          <p className="text-xs leading-relaxed text-slate-500">
            근거 자료: 특허출원 10-2026-0265146 명세서 · Lumirex_Mini_S1_RevA_Fixed · HLD v2.0 ·
            LEPP 표준 제안 · WaveScope 감독·블록체인 원장 설계
          </p>
        </div>
      </footer>
    </>
  );
}
