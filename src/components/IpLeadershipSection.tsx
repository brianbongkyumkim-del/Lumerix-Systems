import {
  DEPLOYMENT_TABLE,
  LEADERSHIP,
  SURROUNDING_PATENTS,
  US_PARTNER,
} from '../data/lumerixData';

export function IpLeadershipSection() {
  return (
    <section id="ip-leadership" className="scroll-mt-16 bg-white py-20 lg:py-24 border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-[#9E7121] tracking-wide">
            DEPLOYMENT · INTELLECTUAL PROPERTY · LEADERSHIP
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-[#0F172A]">
            시험장 환경별 이원화 구축, 6건 특허 포트폴리오 및 경영진
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            LUMERIX는 일반 학교 교실부터 고보안 국가시험 전용 CBT 센터까지 유연하게 적용되며, 모특허
            10-2026-0265146과 5대 주변특허를 포함한 총 6건의 독자 특허 출원 포트폴리오로 핵심
            기술을 보호합니다.
          </p>
        </div>

        {/* Dual Deployment Table */}
        <div className="mt-10 overflow-x-auto rounded-lg border border-[#E2E8F0]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#F1F5F9] text-xs font-semibold text-[#334155]">
              <tr>
                <th className="px-5 py-3.5">구축 모델</th>
                <th className="px-5 py-3.5">적용 대상</th>
                <th className="px-5 py-3.5">핵심 하드웨어·소프트웨어 구성</th>
                <th className="px-5 py-3.5">구축 시간 및 특징</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {DEPLOYMENT_TABLE.map((row) => (
                <tr key={row.model} className="hover:bg-[#F8FAFC] transition-colors">
                  <th className="px-5 py-4 text-sm font-bold text-[#0B162C] whitespace-nowrap align-top">
                    {row.model}
                  </th>
                  <td className="px-5 py-4 text-xs text-[#334155] align-top whitespace-nowrap">
                    {row.target}
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#475569] align-top">
                    {row.composition}
                  </td>
                  <td className="px-5 py-4 text-xs leading-relaxed text-[#0F172A] align-top tabular-nums">
                    {row.feature}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 6 Patent Portfolio */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
            <h3 className="font-serif text-xl font-bold text-[#0F172A]">
              지식재산권 포트폴리오: 모특허 1건 + 5대 주변특허 (총 6건 출원)
            </h3>
            <p className="font-mono text-xs text-[#64748B]">
              우선권 주장: KR 10-2026-0236511 (2026.11.23)
            </p>
          </div>

          {/* Mother Patent Highlight */}
          <div className="rounded-lg border border-[#0B162C] bg-[#0B162C] p-6 lg:p-8 text-white">
            <p className="font-mono text-xs text-[#E4C98E]">MOTHER PATENT · 모특허</p>
            <h4 className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
              출원번호 10-2026-0265146
            </h4>
            <p className="mt-3 text-sm leading-[1.8] text-slate-200 max-w-4xl">
              부정행위 방지를 위한 보안 관제 장치 및 그 장치의 구동 방법, 그리고 컴퓨터 판독가능
              기록매체
            </p>
            <p className="mt-2 text-xs text-slate-400">
              출원인: 김상욱 · 발명자: 김상욱, 김봉겸 · 청구항 15항
            </p>
          </div>

          {/* 5 Surrounding Patents */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SURROUNDING_PATENTS.map((pat) => (
              <article
                key={pat.code}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <p className="font-mono text-[11px] font-medium text-[#9E7121]">{pat.code}</p>
                <h4 className="mt-2 text-sm font-bold text-[#0F172A]">{pat.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{pat.desc}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Leadership & US Strategic Partner */}
        <div className="mt-16">
          <h3 className="font-serif text-xl font-bold text-[#0F172A] mb-6">
            경영진 및 미국 전략 파트너 APEL Holdings
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERSHIP.map((person) => (
              <article
                key={person.name}
                className="rounded-lg border border-[#E2E8F0] bg-white p-6"
              >
                <p className="font-mono text-[11px] font-medium text-[#9E7121]">{person.role}</p>
                <h4 className="mt-2 font-serif text-lg font-bold text-[#0F172A]">{person.name}</h4>
                <p className="mt-3 text-sm leading-[1.75] text-[#475569]">{person.bio}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <p className="font-mono text-[11px] font-medium text-[#9E7121]">
                {US_PARTNER.eyebrow}
              </p>
              <h4 className="mt-1.5 font-serif text-lg font-bold text-[#0F172A]">
                미국 파트너 {US_PARTNER.name}
              </h4>
              <p className="mt-2 text-sm leading-[1.75] text-[#475569]">
                {US_PARTNER.description}
              </p>
            </div>
            <span className="font-mono text-xs font-medium text-[#0B162C] shrink-0 sm:pt-1">
              {US_PARTNER.domain}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
