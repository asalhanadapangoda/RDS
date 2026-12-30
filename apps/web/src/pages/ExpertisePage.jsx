import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
} from 'lucide-react';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import Button from '../components/ui/Button.jsx';
import { useService, useServices } from '../lib/queries.js';

export default function ExpertisePage() {
  const { slug } = useParams();
  const { data: allServices = [] } = useServices({ pillarsOnly: 'true' });
  const { data: detailService } = useService(slug);

  const pillars = allServices.filter((s) => s.pillarNumber);

  if (slug && detailService) {
    const pillarNum = String(detailService.pillarNumber || '').padStart(2, '0');
    const currentIdx = pillars.findIndex((p) => p.slug === detailService.slug);
    const prevPillar = currentIdx > 0 ? pillars[currentIdx - 1] : null;
    const nextPillar =
      currentIdx >= 0 && currentIdx < pillars.length - 1 ? pillars[currentIdx + 1] : null;

    return (
      <>
        <SeoHead
          title={`${detailService.title} | RDS Core Pillars`}
          description={detailService.summary}
          path={`/core-pillars/${detailService.slug}`}
          jsonLd={[
            buildBreadcrumbJsonLd(SITE_URL, [
              { name: 'Home', path: '/' },
              { name: 'Core Pillars', path: '/core-pillars' },
              { name: detailService.title, path: `/core-pillars/${detailService.slug}` },
            ]),
            buildFaqJsonLd(detailService.faqItems || []),
          ]}
        />

        {/* Modern Ambient Dark Hero */}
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
              <Link to="/core-pillars" className="transition hover:text-white">
                Core Pillars
              </Link>
              <span className="text-white/35">/</span>
              <span className="tabular-nums-engineering">Pillar {pillarNum}</span>
            </div>

            <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {detailService.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
              {detailService.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button to="/contact" variant="gold" withArrow>
                Request Quotation
              </Button>
              <Button to="/projects" variant="outlineDark">
                Explore Projects
              </Button>
            </div>
          </div>
        </section>

        {/* Main Content + Sticky Sidebar */}
        <section className="section-spacing bg-[#F4F3EF]">
          <div className="container-architectural grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {/* Rounded Feature Photography */}
              <div className="overflow-hidden rounded-3xl border border-[#E5E3DC] bg-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.22)]">
                <ArchitecturalMediaFrame
                  media={detailService.coverMedia}
                  title={detailService.title}
                  subtitle={detailService.applications || detailService.scope}
                  badge={`Pillar ${pillarNum} · RDS Building Constructors`}
                  aspect="aspect-[16/9]"
                />
              </div>

              {/* Engineering Overview Card */}
              {detailService.description ? (
                <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    Engineering Overview
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Scope &amp; Execution Standard
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#4C5562]">
                    {detailService.description}
                  </p>
                </div>
              ) : null}

              {/* Technical Scope & Materials Soft Cards */}
              {detailService.scope || detailService.applications || detailService.materials ? (
                <div
                  className={`grid grid-cols-1 gap-5 ${
                    detailService.scope && (detailService.applications || detailService.materials)
                      ? 'sm:grid-cols-2'
                      : ''
                  }`}
                >
                  {detailService.scope ? (
                    <div className="rounded-3xl border border-[#DCE4F2] bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF3FB] p-7 shadow-[0_14px_34px_-18px_rgba(23,25,29,0.12)]">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55]">
                        <Compass className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-heading text-lg font-bold text-[#17191D]">
                        Technical Scope
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C5562]">
                        {detailService.scope}
                      </p>
                    </div>
                  ) : null}

                  {detailService.applications || detailService.materials ? (
                    <div className="rounded-3xl border border-[#ECE4CE] bg-gradient-to-br from-white via-[#FEFDF9] to-[#F7F2E4] p-7 shadow-[0_14px_34px_-18px_rgba(23,25,29,0.12)]">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#8C6D14]">
                        <Layers className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 font-heading text-lg font-bold text-[#17191D]">
                        {detailService.materials ? 'Materials & Systems' : 'Typical Applications'}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C5562]">
                        {detailService.materials || detailService.applications}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Deliverables Grid */}
              {detailService.deliverables?.length ? (
                <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    What&apos;s Included
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Engineering Deliverables
                  </h2>
                  <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {detailService.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-3 rounded-2xl border border-[#ECEAE4] bg-[#FAF9F6] p-4 text-sm font-medium text-[#17191D]"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#253B55]/10 text-[#253B55]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Previous / Next Pillar Navigation */}
              {prevPillar || nextPillar ? (
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  {prevPillar ? (
                    <Link
                      to={prevPillar.customRoute || `/core-pillars/${prevPillar.slug}`}
                      className="group flex items-center gap-4 rounded-2xl border border-[#E5E3DC] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#253B55]/35 hover:shadow-md"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F3EF] text-[#253B55] transition group-hover:bg-[#253B55] group-hover:text-white">
                        <ArrowLeft className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                          Previous Pillar
                        </p>
                        <p className="truncate font-heading text-sm font-bold text-[#17191D]">
                          {prevPillar.title}
                        </p>
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextPillar ? (
                    <Link
                      to={nextPillar.customRoute || `/core-pillars/${nextPillar.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E5E3DC] bg-white p-5 text-right transition-all hover:-translate-y-0.5 hover:border-[#253B55]/35 hover:shadow-md"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                          Next Pillar
                        </p>
                        <p className="truncate font-heading text-sm font-bold text-[#17191D]">
                          {nextPillar.title}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F3EF] text-[#253B55] transition group-hover:bg-[#253B55] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Sticky Sidebar: Proposal CTA + All 7 Core Pillars */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1E2530] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                  Engineering Proposal
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  Planning a {detailService.title} project?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD3DD]">
                  Share your site location, span requirements, or preliminary drawings for a
                  tailored engineering estimate.
                </p>
                <div className="mt-6">
                  <Button to="/contact" variant="gold" withArrow className="w-full">
                    Request Quotation
                  </Button>
                </div>
              </div>

              <div className="rounded-3xl border border-[#E5E3DC] bg-white p-6 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)]">
                <p className="px-2 text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  All Seven Core Pillars
                </p>
                <ul className="mt-4 space-y-1.5">
                  {pillars.map((p, idx) => {
                    const num = String(p.pillarNumber || idx + 1).padStart(2, '0');
                    const isActive = p.slug === slug;
                    return (
                      <li key={p.slug}>
                        <Link
                          to={p.customRoute || `/core-pillars/${p.slug}`}
                          className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs transition-all ${
                            isActive
                              ? 'bg-[#253B55] font-semibold text-white shadow-sm'
                              : 'font-medium text-[#3E4652] hover:bg-[#F4F3EF] hover:text-[#17191D]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`tabular-nums-engineering flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                isActive
                                  ? 'bg-[#D4AF37] text-[#17191D]'
                                  : 'bg-[#F4F3EF] text-[#253B55]'
                              }`}
                            >
                              {num}
                            </span>
                            <span className="truncate">{p.title}</span>
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Core Pillars | RDS Group"
        description="Explore the seven core pillars of RDS Group: Pre-Engineered Steel Buildings, Structural Steel Fabrication, Roofing & Cladding, Mezzanines, Civil Turnkey, Crane Erection, and Avelora Interior Solutions."
        path="/core-pillars"
      />

      {/* Modern Ambient Dark Hero */}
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
            <span>RDS Group</span>
          </div>

          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Seven Core Engineering &amp; Design Pillars
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            End-to-end structural steel, civil construction, roofing envelope, heavy erection, and
            bespoke interior design capabilities executed under unified control.
          </p>
        </div>
      </section>

      {/* Modern Elevated Showcase Cards */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-8">
          {pillars.map((pillar, idx) => {
            const num = String(pillar.pillarNumber || idx + 1).padStart(2, '0');
            const isAveloraPillar = pillar.slug === 'avelora-interior-solutions';
            return (
              <ScrollReveal key={pillar.slug} delay={0.04}>
                <div className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5E3DC] bg-white shadow-[0_18px_46px_-22px_rgba(23,25,29,0.16)] transition-all duration-300 hover:border-[#253B55]/30 hover:shadow-[0_26px_60px_-22px_rgba(23,25,29,0.22)] lg:grid-cols-12">
                  <div
                    className={`overflow-hidden lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                  >
                    <ArchitecturalMediaFrame
                      media={pillar.coverMedia}
                      variant={isAveloraPillar ? 'avelora' : 'rds'}
                      title={pillar.title}
                      subtitle={pillar.applications || pillar.scope}
                      badge={`Pillar ${num}`}
                      aspect="h-[260px] sm:h-[310px] lg:h-[350px]"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-8 lg:col-span-7 lg:p-11">
                    <div className="space-y-4">
                      <span className="tabular-nums-engineering inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                        Pillar {num} ·{' '}
                        {isAveloraPillar ? 'Interior Architecture' : 'Core Engineering'}
                      </span>

                      <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17191D] transition-colors group-hover:text-[#253B55] sm:text-3xl">
                        {pillar.title}
                      </h2>

                      <p className="text-base leading-relaxed text-[#4C5562]">{pillar.summary}</p>

                      {pillar.deliverables?.length ? (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {pillar.deliverables.slice(0, 3).map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E4DD] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#3E4652]"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#253B55]" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button to={pillar.customRoute || `/core-pillars/${pillar.slug}`} withArrow>
                        {isAveloraPillar ? 'Explore Avelora Studio' : 'View Specifications'}
                      </Button>
                      <Button to="/contact" variant="outlineLight">
                        {isAveloraPillar ? 'Book Consultation' : 'Request Estimate'}
                      </Button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
