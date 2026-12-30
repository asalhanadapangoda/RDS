import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  FileDown,
  Quote,
  Target,
} from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@rds/shared';
import AnimatedCounter from '../components/motion/AnimatedCounter.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import Button from '../components/ui/Button.jsx';
import { FALLBACK_COMPANIES, FALLBACK_SITE_SETTINGS } from '../lib/fallbackData.js';
import { useCompanies, useSiteSettings, useTeam } from '../lib/queries.js';

const ABOUT_TABS = [
  { to: '/about', label: 'Overview' },
  { to: '/about/our-story', label: 'Our Story' },
  { to: '/about/leadership', label: 'Leadership' },
  { to: '/about/vision-and-mission', label: 'Vision & Mission' },
];

export default function AboutPage() {
  const location = useLocation();
  const { data: settings } = useSiteSettings();
  const { data: companies = [] } = useCompanies();
  const { data: team = [] } = useTeam();

  const rawStats = settings?.verifiedStats?.length
    ? settings.verifiedStats
    : FALLBACK_SITE_SETTINGS.verifiedStats;
  const visibleStats = rawStats.filter((s) => s.visible !== false);

  const mainCompany =
    companies.find((c) => c.slug === 'rds-building-constructors') || companies[0] || {};
  const md = team.find((m) => m.isLeadership) || team[0];
  const divisionList = companies.length ? companies : FALLBACK_COMPANIES;

  const isStory = location.pathname.endsWith('/our-story');
  const isLeadership = location.pathname.endsWith('/leadership');
  const isVision = location.pathname.endsWith('/vision-and-mission');

  const pageTitle = isLeadership
    ? 'Leadership | About RDS Group'
    : isVision
      ? 'Vision & Mission | About RDS Group'
      : isStory
        ? 'Our Story | About RDS Group'
        : 'About RDS Group of Companies';

  const coreValues = mainCompany.coreValues || [
    'Quality excellence',
    'Integrity',
    'Safety',
    'Innovation',
    'Timely delivery',
    'Customer satisfaction',
  ];

  return (
    <>
      <SeoHead
        title={pageTitle}
        description="Learn about RDS Group of Companies, RDS Building Constructors, Managing Director Mr. Dimantha Chanu Ruwan, and our vision, mission, and core values."
        path={location.pathname}
        jsonLd={buildBreadcrumbJsonLd(SITE_URL, [
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />

      {/* Modern Ambient Dark Hero */}
      <section className="page-subhero bg-[#17191D] text-white">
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
            <span>About RDS Group</span>
          </div>

          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Engineering Strength. Building Excellence.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            {mainCompany.overview}
          </p>

          {/* Modern Pill Sub-route Navigation */}
          <nav aria-label="About sections" className="flex flex-wrap gap-2.5 pt-3">
            {ABOUT_TABS.map((tab) => {
              const active = location.pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#D4AF37] text-[#17191D] shadow-sm'
                      : 'border border-white/15 bg-white/5 text-[#D8DEE6] hover:border-white/40 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-10">
          {/* Company Key Numbers Strip */}
          {visibleStats.length > 0 ? (
            <ScrollReveal>
              <div className="grid grid-cols-2 gap-6 rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1C212A] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.4)] sm:p-10 lg:grid-cols-4">
                {visibleStats.slice(0, 4).map((stat) => (
                  <div
                    key={stat.key}
                    className="space-y-2 border-l-2 border-[#D4AF37]/60 pl-4 sm:pl-5"
                  >
                    <div className="font-heading text-3xl leading-none font-bold tracking-tight text-white sm:text-4xl">
                      <AnimatedCounter
                        value={stat.value}
                        prefix={stat.prefix || ''}
                        suffix={stat.suffix || ''}
                      />
                    </div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#CBD3DD] uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          ) : null}

          {/* Story & Verified Corporate Profile */}
          {!isLeadership && !isVision ? (
            <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
              <ScrollReveal className="lg:col-span-7">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-10">
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                      Our Story &amp; Approach
                    </span>
                    <h2 className="font-heading text-2xl leading-snug font-bold tracking-tight text-[#17191D] sm:text-3xl">
                      From Engineering Concept Through Fabrication, Erection &amp; Handover
                    </h2>
                    <p className="text-base leading-relaxed text-[#4C5562]">
                      RDS Building Constructors provides customised structural steel, pre-engineered
                      building, civil construction, roofing and cladding solutions across Sri&#160;Lanka.
                      By integrating in-house engineering coordination with our 14,000 sq.ft
                      Thalagala fabrication plant and dedicated heavy lifting resources, we maintain
                      strict quality and schedule discipline on every contract.
                    </p>
                    <p className="text-base leading-relaxed text-[#4C5562]">
                      Beyond industrial and commercial steel construction, RDS Group operates
                      dedicated specialist units—RDS Roofing, RDS Heavy Solutions, and Avelora
                      Interior Solutions—delivering a cohesive lifecycle partner for developers,
                      manufacturers, and hospitality brands.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08} className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE4F2] bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF3FB] p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-10">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55]">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                          Corporate Facts
                        </p>
                        <h3 className="font-heading text-lg font-bold text-[#17191D]">
                          Verified Corporate Profile
                        </h3>
                      </div>
                    </div>

                    <dl className="mt-7 space-y-4 text-sm">
                      {[
                        { dt: 'Primary Entity', dd: 'RDS Building Constructors' },
                        { dt: 'Registered Office', dd: 'Werahera, Boralesgamuwa, Sri\u00A0Lanka' },
                        { dt: 'Banking Partners', dd: 'Hatton National Bank · Sampath Bank' },
                        { dt: 'Fabrication Plant', dd: '14,000 sq.ft · Thalagala, Sri\u00A0Lanka' },
                      ].map((row, idx, arr) => (
                        <div
                          key={row.dt}
                          className={
                            idx < arr.length - 1 ? 'border-b border-[#E2E8F2] pb-3.5' : ''
                          }
                        >
                          <dt className="text-xs font-medium text-[#5B6470]">{row.dt}</dt>
                          <dd className="mt-0.5 font-heading font-bold text-[#17191D]">{row.dd}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-7 border-t border-[#E2E8F2] pt-5">
                    <a
                      href="/downloads/rds-group-company-profile.pdf"
                      download="RDS-Group-Company-Profile.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#253B55] px-5 py-3 font-heading text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#1B2D42]"
                    >
                      <FileDown className="h-4 w-4 text-[#D4AF37]" />
                      <span>Download Company Profile (PDF)</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          ) : null}

          {/* Group Architecture — Four Specialist Businesses Under One Roof */}
          {!isLeadership && !isVision ? (
            <ScrollReveal>
              <div className="rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.12)] sm:p-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                      Group Architecture
                    </span>
                    <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#17191D] sm:text-3xl">
                      Four Specialist Businesses Under One Roof
                    </h2>
                  </div>
                  <Button to="/our-group" variant="outlineLight" size="sm" withArrow>
                    Group Overview
                  </Button>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {divisionList.map((unit) => {
                    const fallbackUnit = FALLBACK_COMPANIES.find((c) => c.slug === unit.slug);
                    const thumbUrl =
                      unit.heroMedia?.secureUrl ||
                      unit.heroMedia?.url ||
                      fallbackUnit?.heroMedia?.secureUrl;
                    return (
                      <Link
                        key={unit.slug}
                        to={`/businesses/${unit.slug}`}
                        className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E3DC] bg-[#FAF9F6] transition-all duration-300 hover:-translate-y-1 hover:border-[#253B55]/35 hover:bg-white hover:shadow-lg"
                      >
                        <div>
                          <div className="h-[130px] w-full overflow-hidden bg-[#17191D]">
                            {thumbUrl ? (
                              <img
                                src={thumbUrl}
                                alt={unit.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : null}
                          </div>
                          <div className="p-5">
                            <h3 className="font-heading text-base font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                              {unit.name}
                            </h3>
                            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5B6470]">
                              {unit.shortDescription}
                            </p>
                          </div>
                        </div>
                        <div className="border-t border-[#ECEAE4] px-5 py-3">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253B55]">
                            <span>Explore</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          ) : null}

          {/* Executive Leadership Section */}
          {!isStory && !isVision && md ? (
            <ScrollReveal>
              <div className="rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-11">
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                  {/* Executive Portrait Frame */}
                  <div className="lg:col-span-4 xl:col-span-3">
                    <div className="h-full overflow-hidden rounded-2xl border border-[#E5E3DC] bg-gradient-to-br from-[#17191D] via-[#1F2937] to-[#253B55] p-1.5 shadow-sm">
                      {md.photo?.secureUrl || md.photo?.url ? (
                        <img
                          src={md.photo.secureUrl || md.photo.url}
                          alt={md.name}
                          loading="lazy"
                          className="h-full min-h-[280px] w-full rounded-xl object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-b from-[#1E2633] to-[#17191D] px-4 text-center">
                          <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/12 font-heading text-2xl font-bold text-[#D4AF37]">
                            {(md.name || 'MD')
                              .replace(/^Mr\.?\s*/i, '')
                              .split(' ')
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join('')}
                          </span>
                          <p className="mt-4 text-[10px] font-semibold tracking-[0.2em] text-[#CBD3DD]/75 uppercase">
                            Executive Portrait
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Executive Profile & Message */}
                  <div className="flex flex-col justify-between gap-6 lg:col-span-8 xl:col-span-9">
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                        Executive Leadership
                      </span>
                      <div className="border-b border-[#ECEAE4] pb-4">
                        <h2 className="font-heading text-2xl leading-tight font-extrabold tracking-tight text-[#17191D] sm:text-3xl">
                          {md.name}
                        </h2>
                        <p className="mt-1.5 text-sm font-bold tracking-wide text-[#8C6D14]">
                          {md.role}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#253B55]">
                          RDS Group of Companies
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[#4C5562] sm:text-base">
                        {md.bio}
                      </p>
                    </div>

                    <div className="relative rounded-2xl border border-[#ECE4CE] bg-gradient-to-br from-[#FEFDF9] to-[#F7F2E4] p-6 sm:p-8">
                      <Quote className="h-7 w-7 text-[#D4AF37]/50" />
                      <p className="mt-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                        Managing Director&apos;s Message
                      </p>
                      <blockquote className="mt-2.5 font-heading text-lg leading-relaxed font-semibold text-[#17191D] sm:text-xl">
                        &ldquo;{md.messageQuote}&rdquo;
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ) : null}

          {/* Vision, Mission & Core Values */}
          {!isStory && !isLeadership ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <ScrollReveal className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1C212A] to-[#253B55]/85 p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.4)] sm:p-10">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                        <Compass className="h-6 w-6" />
                      </span>
                      <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                        Our Vision
                      </p>
                      <p className="mt-3 font-heading text-2xl leading-snug font-bold text-white">
                        {mainCompany.vision ||
                          'To become a trusted leader in innovative steel building and engineering solutions in Sri Lanka.'}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-[#253B55] bg-gradient-to-br from-[#253B55] via-[#1E334B] to-[#17191D] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.4)] sm:p-10">
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                        <Target className="h-6 w-6" />
                      </span>
                      <p className="mt-5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                        Our Mission
                      </p>
                      <p className="mt-3 font-heading text-2xl leading-snug font-bold text-white">
                        {mainCompany.mission ||
                          'To deliver high-quality, cost-effective construction solutions through professional engineering, efficient fabrication and responsible project management.'}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Core Values */}
              <div className="rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.12)] sm:p-10">
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  <Award className="h-4 w-4" />
                  <span>Core Values</span>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {coreValues.map((val, idx) => (
                    <div
                      key={val}
                      className="group flex items-center gap-4 rounded-2xl border border-[#ECEAE4] bg-[#FAF9F6] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#253B55]/35 hover:bg-white hover:shadow-md"
                    >
                      <span className="tabular-nums-engineering flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#253B55] font-heading text-xs font-bold text-white transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#17191D]">
                        0{idx + 1}
                      </span>
                      <span className="font-heading text-base font-bold text-[#17191D]">{val}</span>
                      <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-[#253B55]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* Modern Bottom CTA Banner */}
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#17191D] via-[#1E2530] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="min-w-0 flex-1 max-w-xl space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                  Work With RDS Group
                </p>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Ready to Discuss Your Next Structural or Interior Project?
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD3DD] sm:text-base">
                  Explore our delivered portfolio or book a direct consultation with our engineering
                  team.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap">
                <Button to="/projects" variant="gold" size="lg" withArrow className="whitespace-nowrap">
                  Explore Our Projects
                </Button>
                <Button to="/contact" variant="outlineDark" size="lg" className="whitespace-nowrap">
                  Request a Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
