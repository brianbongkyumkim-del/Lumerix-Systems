import { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { HERO_METRICS, IMAGE_ASSETS, PIPELINE_TOPOLOGY } from '../data/lumerixData';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="bg-[#0B162C] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2 text-xs text-[#E4C98E] tracking-wide mb-5">
              <span>㈜루메릭스 · www.lumerix.systems</span>
              <span aria-hidden="true" className="hidden sm:inline">/</span>
              <span>Multi-Modal Exam Security Engineering</span>
            </div>

            <h1 className="font-serif text-[clamp(2rem,3.3vw,3.05rem)] font-bold leading-[1.22] tracking-tight text-white">
              시험지 S/W · 전파탐지 H/W · 감독·블록체인 제도로 완성하는 3대 통합 시험 보안 체계
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-slate-300">
              ㈜루메릭스(LUMERIX)는 스마트 안경·초소형 이어러블·스마트 링 기반의 AI 대리 풀이와
              시험 유출을 원천 차단하기 위해,{' '}
              <strong className="font-semibold text-white">① 시험지에 기반한 S/W</strong>(LEPP·5중
              광학 보안),{' '}
              <strong className="font-semibold text-white">② 전파 탐지에 기반한 H/W</strong>
              (Lumirex_Mini_S1_RevA_Fixed 차폐 튜브·HLD v2.0 방사계·GPR 측위), 그리고{' '}
              <strong className="font-semibold text-white">
                ③ 감독시스템과 블록체인을 이용한 제도적 부정시험 방지 시스템
              </strong>
              (WaveScope 현장 감독·SHA-256 불변 원장)을 단일 파이프라인으로 통합했습니다.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#pillar-01"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0B162C] whitespace-nowrap shrink-0 hover:bg-slate-100 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4842E]"
              >
                01 시험지 S/W
              </a>
              <a
                href="#pillar-02a"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4842E]"
              >
                02 전파탐지 H/W
              </a>
              <a
                href="#pillar-03"
                className="inline-flex min-h-[44px] items-center px-3 py-2 text-xs sm:text-sm font-medium text-[#E4C98E] underline underline-offset-4 hover:text-white whitespace-nowrap shrink-0"
              >
                03 감독·블록체인 원장
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-[#13223F] min-h-[280px] lg:min-h-full">
              {!heroImgFailed ? (
                <img
                  src={IMAGE_ASSETS.heroExamHall}
                  alt="수동 차폐 유리창과 무선 관측 노드가 조용히 배치된 현대적 시험장 전경"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover aspect-[16/10] lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#13223F] to-[#081020] p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-[#B4842E] mb-3" />
                  <p className="font-serif text-lg font-semibold text-white">
                    LUMERIX 3대 통합 시험 보안 체계
                  </p>
                  <p className="mt-1 text-xs text-slate-400">전파법 · 통신비밀보호법 준수</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081020]/95 via-[#081020]/65 to-transparent px-5 pb-5 pt-14">
                <p className="text-xs font-medium text-slate-100 leading-relaxed">
                  전파법 · 통신비밀보호법 준수 · 인간 개입형(Human-in-the-Loop) 검증 파이프라인
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* System Pipeline Topology */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="font-mono text-xs text-[#E4C98E] tracking-wide">
              SYSTEM PIPELINE TOPOLOGY
            </p>
            <p className="text-xs text-slate-400">전파법 · 통신비밀보호법 준수</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PIPELINE_TOPOLOGY.map((stage) => (
              <a
                key={stage.code}
                href={stage.href}
                className="group rounded-lg border border-white/12 bg-[#13223F]/70 p-5 hover:border-[#E4C98E]/60 hover:bg-[#13223F] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#B4842E]"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[11px] font-medium text-[#E4C98E]">{stage.code}</p>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 shrink-0 group-hover:text-white transition-colors" />
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug text-white">{stage.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{stage.detail}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 5-Column Engineering KPI Strip */}
      <div className="border-t border-white/10 bg-[#F8FAFC] text-[#0F172A]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
            aria-label="핵심 엔지니어링 지표"
          >
            {HERO_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-[#E2E8F0] bg-white px-5 py-4"
              >
                <p className="text-[11px] font-medium text-[#64748B] leading-snug">{item.label}</p>
                <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-[#0B162C] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#475569]">{item.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
