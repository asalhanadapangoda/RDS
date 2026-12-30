import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Factory,
  KeyRound,
  MessagesSquare,
  PackageCheck,
  PaintBucket,
  PencilRuler,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import Button from '../components/ui/Button.jsx';
import { useProjectStages } from '../lib/queries.js';

const STAGE_ICONS = [
  MessagesSquare,
  PencilRuler,
  PackageCheck,
  Factory,
  PaintBucket,
  ClipboardCheck,
  Truck,
  KeyRound,
];

export default function ProcessPage() {
  const { data: stages = [] } = useProjectStages();
  const [activeStage, setActiveStage] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const elements = stages
      .map((s, i) => document.getElementById(`stage-${s.stageNumber || i + 1}`))
      .filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const num = Number(visible[0].target.id.replace('stage-', ''));
          if (num) setActiveStage(num);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [stages]);

  return (
    <>
      <SeoHead
        title="Our 8-Stage Project Delivery Process | RDS Group"
        description="Explore RDS Group's eight-stage engineering, fabrication, quality inspection, and site erection delivery methodology from consultation to handover."
        path="/our-process"
      />

      {/* Modern Hero Banner */}
      <section className="relative overflow-hidden bg-[#17191D] py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#253B55]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl"
        />

        <div className="container-architectural relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span>Execution Methodology</span>
          </div>

          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our 8-Stage Project Delivery Process
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            A structured, transparent workflow linking client consultation, shop drawings, Thalagala
            workshop fabrication, quality gates, and safe on-site erection.
          </p>

          {/* Quick Jump Pill Bar */}
          {stages.length > 0 ? (
            <div className="flex flex-wrap gap-2 pt-3">
              {stages.map((stage, idx) => {
                const num = stage.stageNumber || idx + 1;
                const label = String(num).padStart(2, '0');
                return (
                  <a
                    key={stage.slug || num}
                    href={`#stage-${num}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#D8DEE6] transition hover:border-[#D4AF37]/60 hover:bg-white/10 hover:text-white"
                  >
                    <span className="tabular-nums-engineering font-bold text-[#D4AF37]">
                      {label}
                    </span>
                    <span className="hidden sm:inline">{stage.title}</span>
                  </a>
                );
              })}
            </div>
          ) : null}
        </div>
      </section>

      {/* Main Sticky-Nav + Modern Vertical Timeline */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Sticky Progress Navigator */}
            <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <div className="rounded-3xl border border-[#E5E3DC] bg-white p-6 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)]">
                <p className="px-2 text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  Delivery Roadmap
                </p>
                <ol className="mt-4 space-y-1.5">
                  {stages.map((stage, idx) => {
                    const num = stage.stageNumber || idx + 1;
                    const label = String(num).padStart(2, '0');
                    const isActive = activeStage === num;
                    return (
                      <li key={stage.slug || num}>
                        <a
                          href={`#stage-${num}`}
                          className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-all ${
                            isActive
                              ? 'bg-[#253B55] font-semibold text-white shadow-sm'
                              : 'font-medium text-[#4C5562] hover:bg-[#F4F3EF] hover:text-[#17191D]'
                          }`}
                        >
                          <span
                            className={`tabular-nums-engineering flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              isActive
                                ? 'bg-[#D4AF37] text-[#17191D]'
                                : 'bg-[#F4F3EF] text-[#253B55]'
                            }`}
                          >
                            {label}
                          </span>
                          <span className="line-clamp-1">{stage.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-6 border-t border-[#ECEBE6] pt-5">
                  <Button to="/contact" size="sm" withArrow className="w-full">
                    Start Stage 01 Consultation
                  </Button>
                </div>
              </div>
            </aside>

            {/* Right Modern Vertical Timeline */}
            <div className="relative lg:col-span-8">
              {/* Continuous Vertical Rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-8 bottom-8 left-6 hidden w-px bg-gradient-to-b from-[#253B55]/30 via-[#D4AF37]/50 to-[#253B55]/30 sm:block"
              />

              <ol className="space-y-7">
                {stages.map((stage, idx) => {
                  const num = stage.stageNumber || idx + 1;
                  const label = String(num).padStart(2, '0');
                  const StageIcon = STAGE_ICONS[idx % STAGE_ICONS.length];

                  return (
                    <li
                      key={stage.slug || num}
                      id={`stage-${num}`}
                      className="scroll-mt-28 sm:pl-16"
                    >
                      <ScrollReveal delay={0.04}>
                        <div className="relative">
                          {/* Timeline Node */}
                          <span
                            aria-hidden="true"
                            className="tabular-nums-engineering absolute top-7 -left-16 hidden h-12 w-12 items-center justify-center rounded-full border-4 border-[#F4F3EF] bg-[#253B55] font-heading text-xs font-bold text-white shadow-md sm:flex"
                          >
                            {label}
                          </span>

                          {/* Elevated Stage Card */}
                          <div className="group rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] transition-all duration-300 hover:border-[#253B55]/30 hover:shadow-[0_26px_58px_-22px_rgba(23,25,29,0.2)] sm:p-9">
                            <div className="flex items-start justify-between gap-4">
                              <div className="space-y-2">
                                <span className="tabular-nums-engineering inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                                  Stage {label} of 08
                                </span>
                                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17191D] transition-colors group-hover:text-[#253B55]">
                                  {stage.title}
                                </h2>
                              </div>

                              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#253B55]/8 text-[#253B55] transition-colors duration-300 group-hover:bg-[#253B55] group-hover:text-[#D4AF37]">
                                <StageIcon className="h-5 w-5" />
                              </span>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-[#4C5562] sm:text-base">
                              {stage.description || stage.summary}
                            </p>

                            {/* Deliverables & Quality Checkpoint Soft Panels */}
                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                              {stage.deliverables?.length ? (
                                <div className="rounded-2xl border border-[#E3E8F2] bg-[#F6F8FC] p-5">
                                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#253B55] uppercase">
                                    Key Deliverables
                                  </p>
                                  <ul className="mt-3 space-y-2 text-sm text-[#17191D]">
                                    {stage.deliverables.map((d) => (
                                      <li key={d} className="flex items-start gap-2.5">
                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#253B55]" />
                                        <span>{d}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}

                              {stage.qualityCheckpoints?.length ? (
                                <div className="rounded-2xl border border-[#ECE4CE] bg-[#FCFBF6] p-5">
                                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                                    Quality Checkpoint
                                  </p>
                                  <ul className="mt-3 space-y-2 text-sm text-[#17191D]">
                                    {stage.qualityCheckpoints.map((q) => (
                                      <li key={q} className="flex items-start gap-2.5">
                                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6D14]" />
                                        <span>{q}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </ScrollReveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Modern Bottom Consultation Banner */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#17191D] via-[#1E2530] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                  Ready to Begin?
                </p>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Initiate Stage 01 Consultation With Our Engineering Team
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD3DD] sm:text-base">
                  Share your site location, building requirements, or drawings and we will prepare a
                  structured execution roadmap.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button to="/contact" variant="gold" size="lg" withArrow>
                  Book Consultation
                </Button>
                <Button to="/projects" variant="outlineDark" size="lg">
                  Explore Projects
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
