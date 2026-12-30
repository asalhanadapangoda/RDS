import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ClipboardCheck,
  KeyRound,
  MessagesSquare,
  PackageCheck,
  PaintBucket,
  PencilRuler,
  Truck,
  Factory,
  MapPin,
  Wrench,
} from 'lucide-react';
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  formatAreaSqFt,
} from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import AnimatedCounter from '../components/motion/AnimatedCounter.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import Button from '../components/ui/Button.jsx';
import SectionHeader from '../components/ui/SectionHeader.jsx';
import { FALLBACK_COMPANIES, FALLBACK_PARTNERS, FALLBACK_SITE_SETTINGS } from '../lib/fallbackData.js';
import {
  useCompanies,
  useFacilities,
  useProjects,
  useProjectStages,
  useServices,
  useSiteSettings,
} from '../lib/queries.js';
import { useReducedMotion } from '../lib/useReducedMotion.js';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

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

export default function HomePage() {
  const { data: settings } = useSiteSettings();
  const { data: companies = [] } = useCompanies();
  const { data: services = [] } = useServices({ pillarsOnly: 'true' });
  const { data: projectsRes } = useProjects({ featured: 'true', limit: 6 });
  const { data: facilities = [] } = useFacilities();
  const { data: stages = [] } = useProjectStages();

  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [activeHeroIdx, setActiveHeroIdx] = useState(0);

  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const pillars = services.filter((s) => s.pillarNumber).slice(0, 7);
  const featuredProjects = projectsRes?.items || [];
  const workshop = facilities.find((f) => f.type === 'workshop') || facilities[0];
  const rawStats = settings?.verifiedStats?.length
    ? settings.verifiedStats
    : FALLBACK_SITE_SETTINGS.verifiedStats;
  const visibleStats = rawStats.filter((s) => s.visible !== false);
  const faqs = settings?.aeoFaqs || [];

  // GSAP Hero Entrance & Subtle Parallax
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.to('.hero-parallax', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const heroConfig = settings?.heroConfig || {};
  const heroSlides = heroConfig.heroSlides?.length
    ? heroConfig.heroSlides
    : heroConfig.heroMedia?.secureUrl
      ? [heroConfig.heroMedia]
      : FALLBACK_SITE_SETTINGS.heroConfig.heroSlides || [];

  useEffect(() => {
    if (reducedMotion || heroSlides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, heroSlides.length]);

  const headlineLines = (
    heroConfig.headline || 'ENGINEERING STRENGTH.\nBUILDING EXCELLENCE.'
  ).split('\n');

  const jsonLd = [
    buildOrganizationJsonLd(SITE_URL, settings?.globalContact || {}),
    buildFaqJsonLd(faqs),
  ];

  return (
    <>
      <SeoHead
        title="RDS Group | Engineering Strength. Building Excellence."
        description="Integrated structural steel engineering, pre-engineered steel buildings, industrial roofing, heavy lifting logistics, and Avelora luxury interior solutions in Sri Lanka."
        path="/"
        jsonLd={jsonLd}
      />

      {/* ============================================================
          SECTION 01: PREMIUM CINEMATIC HERO
         ============================================================ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#17191D] text-white"
      >
        {/* Background Layer (Full-Bleed 3-Photo Verified RDS Project Slideshow) */}
        <div className="hero-parallax pointer-events-none absolute inset-0">
          {heroSlides.length > 0 ? (
            <div className="relative h-full w-full overflow-hidden bg-[#17191D]">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === activeHeroIdx % heroSlides.length;
                return (
                  <img
                    key={slide.secureUrl || idx}
                    src={slide.secureUrl}
                    alt={slide.altText || slide.projectLabel || 'RDS Group structural steel project'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-out ${isActive
                      ? 'scale-100 opacity-80'
                      : 'scale-105 opacity-0'
                      }`}
                  />
                );
              })}
            </div>
          ) : (
            <div className="bg-architectural-grid-dark relative h-full w-full bg-[#17191D]">
              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full opacity-25"
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <linearGradient id="steelBeam" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#253B55" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M120 820 L120 340 L720 140 L1320 340 L1320 820"
                  fill="none"
                  stroke="url(#steelBeam)"
                  strokeWidth="2"
                />
                <path
                  d="M280 820 V285 M460 820 V225 M720 820 V140 M980 820 V225 M1160 820 V285"
                  fill="none"
                  stroke="#A7ADB4"
                  strokeWidth="0.7"
                  strokeDasharray="6 6"
                  opacity="0.45"
                />
                <path
                  d="M120 520 H1320 M120 680 H1320"
                  fill="none"
                  stroke="#253B55"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <path
                  d="M120 340 L460 520 L720 340 L980 520 L1320 340"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  opacity="0.35"
                />
              </svg>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#17191D]/80 via-[#17191D]/45 to-[#17191D]/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#17191D]/45 via-transparent to-[#17191D]/65" />
        </div>

        {/* Full-Screen Hero Lockup (100svh) */}
        <div className="container-architectural relative z-10 flex min-h-[100svh] flex-col justify-center pt-24 pb-16">
          <div className="max-w-4xl space-y-6">
            <div className="hero-stagger inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <span className="h-[1px] w-10 bg-[#D4AF37]" />
              <span>{heroConfig.eyebrow || 'RDS Group of Companies · Sri Lanka'}</span>
            </div>

            <h1 className="hero-stagger font-heading text-4xl leading-[1.03] font-bold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.75rem]">
              {headlineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="hero-stagger max-w-2xl text-base leading-relaxed text-[#D0D5DC] sm:text-xl">
              {heroConfig.subheadline ||
                'Integrated engineering, steel construction and interior solutions, delivered with precision and purpose.'}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Button to={heroConfig.primaryCtaHref || '/projects'} variant="gold" size="lg" withArrow>
                {heroConfig.primaryCtaLabel || 'Explore Projects'}
              </Button>
              <Button
                to={heroConfig.secondaryCtaHref || '/contact'}
                variant="outlineDark"
                size="lg"
              >
                {heroConfig.secondaryCtaLabel || 'Request a Proposal'}
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll-Revealed Editorial Metrics Strip (Over Continuous Hero Photography) */}
        <div className="relative z-10">
          <div className="container-architectural">
            <ScrollReveal y={24}>
              <div className="grid grid-cols-2 gap-x-10 gap-y-8 border-t border-white/20 py-12 sm:py-14 lg:grid-cols-4 lg:py-16">
                {visibleStats.slice(0, 4).map((stat) => (
                  <div key={stat.key} className="space-y-2.5">
                    <div className="font-heading text-3xl leading-none font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                      <AnimatedCounter
                        value={stat.value}
                        prefix={stat.prefix || ''}
                        suffix={stat.suffix || ''}
                      />
                    </div>
                    <p className="text-[10px] font-medium tracking-[0.22em] text-[#C5CBD3] uppercase sm:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 02: COMPANY INTRODUCTION
         ============================================================ */}
      <section id="introduction" className="section-spacing bg-white">
        <div className="container-architectural">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-5 lg:col-span-5">
                <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  <span className="h-[1px] w-8 bg-[#D4AF37]" />
                  <span>Corporate Identity</span>
                </div>
                <h2 className="font-heading text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-[#17191D] sm:text-4xl">
                  Built on Engineering Precision, In-House Fabrication &amp; Accountable Delivery.
                </h2>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <p className="text-lg leading-relaxed text-[#3E4652]">
                  RDS Group of Companies brings together specialized structural steel engineering,
                  industrial roofing, heavy lifting logistics, and bespoke interior architecture
                  under one unified corporate umbrella in Sri Lanka.
                </p>
                <p className="text-base leading-relaxed text-[#5B6470]">
                  Anchored by <strong>RDS Building Constructors</strong> and our 14,000
                  sq.ft fabrication workshop in Thalagala, we execute complex warehouses, factories,
                  multi-storey commercial steel superstructures, and hospitality developments from
                  initial site inspection through handover.
                </p>

                <div className="grid grid-cols-2 gap-4 border-y border-[#DDDBD4] py-6 sm:grid-cols-3">
                  {['Design Coordination', 'In-House Fabrication', 'Turnkey Construction', 'Roofing & Cladding', 'Heavy Erection', 'Luxury Interiors'].map(
                    (cap) => (
                      <div key={cap} className="flex items-center gap-2.5 text-sm font-medium text-[#17191D]">
                        <span className="h-1.5 w-1.5 bg-[#253B55]" />
                        <span>{cap}</span>
                      </div>
                    )
                  )}
                </div>

                <div className="flex flex-wrap gap-5 pt-2">
                  <Button to="/about" withArrow>
                    Company Profile
                  </Button>
                  <Button to="/our-group" variant="outlineLight">
                    Explore Group Companies
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 04: CORE EXPERTISE (SIX ENGINEERING PILLARS)
         ============================================================ */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural">
          <SectionHeader
            eyebrow="Services"
            title="Integrated Engineering & Design Services"
            description="Complete structural steel, civil construction, heavy erection, and bespoke interior architecture with single-point accountability."
            action={
                <Button to="/services" variant="outlineLight" withArrow>
                  All Services
                </Button>
            }
          />

                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
                  {pillars.map((pillar, idx) => {
                    const num = `0${pillar.pillarNumber || idx + 1}`;
                    const bentoSpan = [
                      'lg:col-span-7',
                      'lg:col-span-5',
                      'lg:col-span-5',
                      'lg:col-span-7',
                      'lg:col-span-4',
                      'lg:col-span-4',
                      'lg:col-span-4',
                    ][idx % 7];
                    const isAveloraPillar = pillar.slug === 'avelora-interior-solutions';
                    const targetHref = pillar.customRoute || `/services/${pillar.slug}`;

                    return (
                      <ScrollReveal
                        key={pillar.slug}
                        delay={(idx % 3) * 0.06}
                        className={`${bentoSpan} h-full`}
                      >
                        <Link
                          to={targetHref}
                          className={`group focus-ring-brand relative flex min-h-[380px] h-full flex-col justify-between overflow-hidden rounded-2xl border p-7 shadow-[0_18px_44px_-18px_rgba(23,25,29,0.42)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D4AF37]/60 hover:shadow-[0_28px_60px_-18px_rgba(23,25,29,0.55)] sm:min-h-[410px] sm:p-8 ${isAveloraPillar
                            ? 'border-[#B8924A]/35 bg-gradient-to-br from-[#2B221C] via-[#3A2C22] to-[#17191D]'
                            : 'border-[#2A2F38]/20 bg-[#17191D]'
                            }`}
                        >
                          {/* Full-Bleed Architectural Photograph */}
                          {pillar.coverMedia?.secureUrl || pillar.coverMedia?.url ? (
                            <img
                              src={pillar.coverMedia.secureUrl || pillar.coverMedia.url}
                              alt={pillar.coverMedia.altText || pillar.title}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          ) : null}

                          {/* Editorial Dark Gradient Scrim */}
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#17191D]/95 via-[#17191D]/55 to-[#17191D]/20 transition-opacity duration-500 group-hover:from-[#17191D]/90"
                          />

                          {/* Subtle Architectural Watermark Number */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-5 bottom-2 font-heading text-8xl leading-none font-extrabold tracking-tighter text-white/[0.06] transition-transform duration-500 group-hover:-translate-y-2 group-hover:text-[#D4AF37]/[0.12] sm:text-9xl"
                          >
                            {num}
                          </span>

                          {/* Top Floating Controls */}
                          <div className="relative z-10 flex items-center justify-between gap-4">
                            <span className="tabular-nums-engineering inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#17191D]/60 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#D4AF37] uppercase backdrop-blur-md">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                              Service {num}
                            </span>

                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#17191D]">
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>

                          {/* Bottom Editorial Content Overlay */}
                          <div className="relative z-10 mt-auto pt-16">
                            <div className="h-[2px] w-9 bg-[#D4AF37] transition-all duration-500 group-hover:w-20" />

                            <h3 className="mt-4 font-heading text-2xl leading-tight font-bold tracking-tight text-white sm:text-[1.65rem]">
                              {pillar.title}
                            </h3>

                            <p className="mt-2.5 max-w-xl line-clamp-2 text-sm leading-relaxed text-[#D8DEE6]">
                              {pillar.summary}
                            </p>

                            {pillar.deliverables?.length ? (
                              <div className="mt-5 flex flex-wrap gap-2">
                                {pillar.deliverables.slice(0, 2).map((item) => (
                                  <span
                                    key={item}
                                    className="max-w-full truncate rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </Link>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
      </section>

      {/* ============================================================
          SECTION 05: FEATURED PROJECTS (ASYMMETRIC EDITORIAL LAYOUT)
         ============================================================ */}
      <section className="section-spacing bg-white">
        <div className="container-architectural">
          <SectionHeader
            eyebrow="Selected Portfolio"
            title="Landmark Projects Engineered Across Sri Lanka"
            description="From 44,500 sq.ft logistics complexes to four-storey urban steel superstructures."
            action={
              <Button to="/projects" withArrow>
                Explore All Projects
              </Button>
            }
          />

          {/* Flagship Lead Project (7 / 5 Modern Split) */}
          {featuredProjects[0] ? (
            <ScrollReveal className="mt-12">
              <Link
                to={`/projects/${featuredProjects[0].slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5E3DC] bg-gradient-to-br from-white via-[#FAFCFF] to-[#F1F5FB] shadow-[0_22px_56px_-22px_rgba(23,25,29,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#253B55]/35 hover:shadow-[0_32px_68px_-22px_rgba(23,25,29,0.24)] lg:grid-cols-12"
              >
                <div className="relative overflow-hidden lg:col-span-7">
                  <ArchitecturalMediaFrame
                    media={featuredProjects[0].coverMedia}
                    title={featuredProjects[0].title}
                    subtitle={`${featuredProjects[0].location} · ${featuredProjects[0].areaDisplay ||
                      formatAreaSqFt(featuredProjects[0].buildingAreaSqFt)
                      }`}
                    aspect="h-[280px] sm:h-[360px] lg:h-[430px]"
                    imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {featuredProjects[0].projectState ? (
                    <span className="absolute top-5 left-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#253B55] capitalize shadow-sm backdrop-blur-sm">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${featuredProjects[0].projectState === 'completed'
                          ? 'bg-[#1E6B45]'
                          : 'bg-[#D4AF37]'
                          }`}
                      />
                      {featuredProjects[0].projectState}
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-11">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {(featuredProjects[0].categoryIds || []).map((c) => (
                        <span
                          key={c.slug}
                          className="rounded-full border border-[#DCE4F2] bg-white px-3 py-1 text-[11px] font-semibold text-[#253B55]"
                        >
                          {c.name}
                        </span>
                      ))}
                      {featuredProjects[0].areaDisplay || featuredProjects[0].buildingAreaSqFt ? (
                        <span className="tabular-nums-engineering rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold text-[#8C6D14]">
                          {featuredProjects[0].areaDisplay ||
                            formatAreaSqFt(featuredProjects[0].buildingAreaSqFt)}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-heading text-2xl leading-snug font-bold tracking-tight text-[#17191D] transition-colors group-hover:text-[#253B55] sm:text-3xl">
                      {featuredProjects[0].title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#4C5562] sm:text-base">
                      {featuredProjects[0].overview}
                    </p>
                  </div>

                  <div className="mt-8 space-y-4 border-t border-[#E4E7EE] pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#5B6470]">
                      {featuredProjects[0].clientName ? (
                        <span>
                          <strong className="text-[#17191D]">Client:</strong>{' '}
                          {featuredProjects[0].clientName}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#17191D]">
                        <MapPin className="h-3.5 w-3.5 text-[#8C6D14]" />
                        <span>{featuredProjects[0].location}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#253B55] transition-colors group-hover:text-[#17191D]">
                        <span>View Case Study</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4F2] bg-white text-[#253B55] transition-all duration-300 group-hover:border-[#253B55] group-hover:bg-[#253B55] group-hover:text-[#D4AF37]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ) : null}

          {/* Asymmetric Secondary Editorial Pairs */}
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-12">
            {featuredProjects.slice(1, 5).map((project, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <ScrollReveal key={project.slug} delay={index * 0.08} className={spanClass}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E5E0] bg-white shadow-[0_14px_36px_-18px_rgba(23,25,29,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#253B55]/35 hover:shadow-[0_24px_50px_-18px_rgba(23,25,29,0.22)]"
                  >
                    <div className="relative overflow-hidden">
                      <ArchitecturalMediaFrame
                        media={project.coverMedia}
                        title={project.title}
                        subtitle={project.location}
                        aspect="h-[240px] sm:h-[270px]"
                        imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {project.projectState ? (
                        <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#253B55] capitalize shadow-sm backdrop-blur-sm">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${project.projectState === 'completed'
                              ? 'bg-[#1E6B45]'
                              : 'bg-[#D4AF37]'
                              }`}
                          />
                          {project.projectState}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#8C6D14] uppercase">
                          <span>{project.categoryIds?.[0]?.name || 'Structural Steel'}</span>
                          {project.areaDisplay || project.buildingAreaSqFt ? (
                            <span className="tabular-nums-engineering rounded-full bg-[#F4F3EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#253B55] normal-case tracking-normal">
                              {project.areaDisplay || formatAreaSqFt(project.buildingAreaSqFt)}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-heading text-xl font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                          {project.title}
                        </h3>
                        <p className="line-clamp-2 text-sm leading-relaxed text-[#5B6470]">
                          {project.overview}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#ECEBE6] pt-4 text-xs text-[#5B6470]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#8C6D14]" />
                          <span>{project.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#253B55] transition-colors group-hover:text-[#17191D]">
                          <span>Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 06: OUR FACILITIES (14,000 SQ.FT WORKSHOP)
         ============================================================ */}
      <section className="section-spacing relative overflow-hidden bg-[#17191D] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#253B55]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#D4AF37]/8 blur-3xl"
        />

        <div className="container-architectural relative z-10">
          <SectionHeader
            eyebrow="Manufacturing & Facilities"
            title="14,000 sq.ft In-House Steel Fabrication Workshop"
            description="Located at Thalagala, our dedicated facility gives RDS complete control over fabrication accuracy, weld integrity, surface protection, and dispatch schedules."
            dark
            action={
              <Button to="/our-process" variant="outlineDark" withArrow>
                Our Delivery Process
              </Button>
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Rounded Workshop Feature Frame */}
            <ScrollReveal className="lg:col-span-7">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#20242B] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]">
                <ArchitecturalMediaFrame
                  media={workshop?.gallery?.[0]}
                  title="Thalagala Fabrication Plant — 14,000 sq.ft"
                  subtitle="No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka"
                  aspect="h-[300px] sm:h-[380px] lg:h-[450px]"
                  imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17191D]/80 via-transparent to-[#17191D]/25"
                />
                <span className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#17191D]/65 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#D4AF37] uppercase backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                  In-House Manufacturing · 14,000 sq.ft
                </span>
                <div className="absolute right-5 bottom-5 left-5 z-10 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#17191D]/70 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Thalagala, Sri Lanka</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Modern Dark Glass Equipment Panel */}
            <ScrollReveal delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-[#21262E] via-[#1C212A] to-[#253B55]/45 p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)] sm:p-9">
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/15 text-[#D4AF37]">
                      <Factory className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                        In-House Fleet
                      </p>
                      <h3 className="font-heading text-lg font-bold text-white">
                        Workshop Equipment
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#B9C0C9]">
                    Equipped for end-to-end structural steel fabrication and paired with our
                    dedicated site lifting and erection fleet.
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                    {(workshop?.equipmentList || []).map((eq) => (
                      <div
                        key={eq.name}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-xs font-medium text-white transition hover:border-[#D4AF37]/40 hover:bg-white/[0.08]"
                      >
                        <Wrench className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                        <span>{eq.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-start gap-2.5 border-t border-white/10 pt-5 text-xs text-[#B9C0C9]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>
                    <strong className="text-white">Plant Address:</strong> No. 245, Moragahahena
                    Gonapola Road, Thalagala,{' '}
                    <span className="whitespace-nowrap">Sri Lanka</span>
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 6 Modern Fabrication Process Cards */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {(workshop?.processes || []).map((proc, idx) => (
              <ScrollReveal key={proc.title} delay={idx * 0.05} className="h-full">
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/45 hover:bg-white/[0.08]">
                  <div>
                    <span className="tabular-nums-engineering inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/15 font-heading text-xs font-bold text-[#D4AF37] transition-colors group-hover:bg-[#D4AF37] group-hover:text-[#17191D]">
                      0{proc.order}
                    </span>
                    <h3 className="mt-4 font-heading text-sm font-bold text-white">
                      {proc.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A7ADB4]">
                      {proc.description}
                    </p>
                  </div>
                  <div className="mt-4 h-[2px] w-6 rounded-full bg-[#D4AF37]/40 transition-all duration-300 group-hover:w-12 group-hover:bg-[#D4AF37]" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 07: INTERACTIVE 8-STAGE PROJECT DELIVERY PROCESS
         ============================================================ */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural">
          <SectionHeader
            eyebrow="Project Delivery Process"
            title="Eight Disciplined Stages from Concept to Handover"
            description="Every RDS project follows a transparent engineering and inspection sequence designed to eliminate site surprises."
            action={
              <Button to="/our-process" variant="outlineLight" withArrow>
                Full Process Guide
              </Button>
            }
          />

          <div className="mt-14">
            {[stages.slice(0, 4), stages.slice(4, 8)].map((rowStages, rowIdx) =>
              rowStages.length ? (
                <div key={rowIdx}>
                  {rowIdx === 1 ? (
                    /* Seamless Row-to-Row Flow Connector (Stage 04 → Stage 05) */
                    <div
                      aria-hidden="true"
                      className="relative my-3 hidden h-14 w-full lg:block"
                    >
                      <svg
                        viewBox="0 0 1200 64"
                        fill="none"
                        preserveAspectRatio="none"
                        className="h-full w-full text-[#253B55]/45"
                      >
                        <path
                          d="M1050 2 V18 C1050 28 1042 32 1032 32 H168 C158 32 150 36 150 46 V58"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeDasharray="6 6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M143 51 L150 60 L157 51"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  ) : null}

                  <ol
                    className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7 ${rowIdx === 1 ? 'mt-6 lg:mt-0' : ''
                      }`}
                  >
                    {rowStages.map((stage, localIdx) => {
                      const idx = rowIdx * 4 + localIdx;
                      const StageIcon = STAGE_ICONS[idx % STAGE_ICONS.length];
                      const num = String(stage.stageNumber || idx + 1).padStart(2, '0');
                      const isSteppedDown = localIdx % 2 === 1;
                      const showConnector = localIdx < rowStages.length - 1;

                      return (
                        <li
                          key={stage.slug || stage.title}
                          className={`relative ${isSteppedDown ? 'lg:mt-10' : 'lg:mb-10'}`}
                        >
                          {/* Curved Directional Flow Arrow between desktop cards */}
                          {showConnector ? (
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 44 28"
                              fill="none"
                              className={`pointer-events-none absolute -right-6 z-20 hidden h-7 w-10 text-[#253B55]/75 lg:block ${isSteppedDown ? 'bottom-8' : 'top-8'
                                }`}
                            >
                              {isSteppedDown ? (
                                <path
                                  d="M4 22 C16 24, 28 18, 38 7 M30 7 L38 7 L37 15"
                                  stroke="currentColor"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              ) : (
                                <path
                                  d="M4 8 C16 4, 28 9, 38 20 M37 12 L38 20 L30 20"
                                  stroke="currentColor"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              )}
                            </svg>
                          ) : null}

                          <ScrollReveal delay={localIdx * 0.08} className="h-full">
                            <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6E4DD] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#253B55]/35 hover:shadow-[0_24px_50px_-18px_rgba(23,25,29,0.22)]">
                              <div>
                                <div className="flex items-center justify-between gap-3">
                                  <span className="tabular-nums-engineering flex h-12 w-12 items-center justify-center rounded-full bg-[#253B55] font-heading text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(37,59,85,0.55)] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#17191D]">
                                    {num}
                                  </span>
                                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F3EF] text-[#253B55] transition-colors duration-300 group-hover:bg-[#253B55]/10">
                                    <StageIcon className="h-5 w-5" />
                                  </span>
                                </div>

                                <h3 className="mt-5 font-heading text-lg leading-snug font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                                  {stage.title}
                                </h3>

                                <p className="mt-2.5 text-sm leading-relaxed text-[#5B6470]">
                                  {stage.summary || stage.description}
                                </p>
                              </div>

                              <div className="mt-6 h-[3px] w-8 rounded-full bg-[#D4AF37]/60 transition-all duration-300 group-hover:w-16 group-hover:bg-[#D4AF37]" />
                            </div>
                          </ScrollReveal>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 08: GROUP COMPANIES (RDS UNITS + DISTINCT AVELORA)
         ============================================================ */}
      <section className="section-spacing bg-white">
        <div className="container-architectural">
          <SectionHeader
            eyebrow="RDS Group Ecosystem"
            title="Specialized Companies, One Unified Standard"
            description="Each RDS Group business operates as a dedicated specialist division with its own technical focus and portfolio."
            action={
              <Button to="/our-group" variant="outlineLight" withArrow>
                Group Overview
              </Button>
            }
          />

          {/* All Four Group Businesses (Uniform Cards) */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-4">
            {companies.map((unit, idx) => {
              const fallbackUnit = FALLBACK_COMPANIES.find((c) => c.slug === unit.slug);
              const coverMedia =
                unit.heroMedia?.secureUrl || unit.heroMedia?.url
                  ? unit.heroMedia
                  : fallbackUnit?.heroMedia;
              const coverUrl = coverMedia?.secureUrl || coverMedia?.url;
              const pillLabels = {
                'rds-building-constructors': 'Steel & Turnkey',
                'rds-roofing': 'Roofing & Cladding',
                'rds-heavy-solutions': 'Lifting & Logistics',
                avelora: 'Interior Design',
              };
              const pillLabel = pillLabels[unit.slug] || `Division 0${idx + 1}`;
              const shortWordmark = unit.name.replace(/^RDS\s+/i, '');

              return (
                <ScrollReveal key={unit.slug} delay={idx * 0.06} className="h-full">
                  <Link
                    to={`/businesses/${unit.slug}`}
                    className="group focus-ring-brand flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E5E0] bg-white shadow-[0_12px_36px_-14px_rgba(23,25,29,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#253B55]/30 hover:shadow-[0_24px_48px_-16px_rgba(23,25,29,0.22)]"
                  >
                    {/* Top Visual Banner with Floating White Pill Badge */}
                    <div className="relative h-[220px] w-full overflow-hidden bg-[#17191D] sm:h-[240px]">
                      {coverUrl ? (
                        <img
                          src={coverUrl}
                          alt={coverMedia.altText || unit.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : null}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#17191D]/85 via-[#17191D]/20 to-[#17191D]/10"
                      />

                      {/* Top-Left White Pill Tag */}
                      <span className="absolute top-4 left-4 z-10 inline-flex items-center rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#253B55] shadow-sm backdrop-blur-sm">
                        {pillLabel}
                      </span>

                      {/* Bottom-Left Division Brand Overlay (keeps photo subject unobstructed) */}
                      <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex flex-col">
                        <span className="text-[10px] font-bold tracking-[0.26em] text-[#D4AF37] uppercase drop-shadow-sm">
                          {unit.slug === 'avelora' ? 'Interior Studio' : 'RDS Group'}
                        </span>
                        <span className="mt-0.5 font-heading text-lg font-extrabold tracking-tight text-white drop-shadow-sm sm:text-xl">
                          {shortWordmark}
                        </span>
                      </div>
                    </div>

                    {/* Clean White Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <h3 className="font-heading text-xl font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                          {unit.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#4C5562]">
                          {unit.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#ECEBE6] pt-5">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#253B55] transition-colors group-hover:text-[#17191D]">
                          <span>Explore Division</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>


        </div>
      </section>

      {/* ============================================================
          SECTION 08B: OUR PARTNERS (DARK MONOCHROME LOGO MARQUEE)
         ============================================================ */}
      <section className="overflow-hidden border-y border-white/10 bg-[#17191D] py-16 text-white sm:py-20">
        <div className="container-architectural text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span>Our Partners</span>
            <span className="h-px w-6 bg-[#D4AF37]" />
          </p>
        </div>

        <div className="relative mt-10">
          {/* Soft Dark Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#17191D] to-transparent sm:w-36"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#17191D] to-transparent sm:w-36"
          />

          <div className="partner-marquee-track items-center">
            {[0, 1].map((dupIndex) => {
              const partnerList = settings?.partners?.length
                ? settings.partners
                : FALLBACK_PARTNERS;
              return (
                <ul
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
                >
                  {partnerList.map((partner) => (
                    <li
                      key={`${dupIndex}-${partner.name}`}
                      className="group flex shrink-0 flex-col items-center justify-center text-center opacity-55 transition-opacity duration-300 hover:opacity-100"
                    >
                      {partner.logo?.url ? (
                        <img
                          src={partner.logo.url}
                          alt={dupIndex === 0 ? partner.name : ''}
                          loading="lazy"
                          className="h-10 w-auto object-contain brightness-0 invert sm:h-12"
                        />
                      ) : (
                        <span className="font-heading text-xl font-extrabold tracking-[0.06em] whitespace-nowrap text-[#E2E6EC] uppercase sm:text-2xl">
                          {partner.name}
                        </span>
                      )}
                      <span className="mt-1.5 text-[10px] font-medium tracking-[0.22em] text-[#A7ADB4] uppercase">
                        {partner.role}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 09: ENGINEERING FAQ
         ============================================================ */}
      {faqs.length > 0 ? (
        <section className="section-spacing bg-[#F4F3EF]">
          <div className="container-architectural">
            {/* AEO Knowledge Accordion */}
            {faqs.length > 0 ? (
              <div className="border border-[#DDDBD4] bg-white p-8 lg:p-10">
                <div className="mb-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    Key Engineering &amp; Service Questions
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-semibold text-[#17191D]">
                    Frequently Asked Questions
                  </h3>
                </div>
                <div className="divide-y divide-[#DDDBD4]">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="focus-ring-brand flex w-full items-center justify-between gap-4 text-left"
                        >
                          <span className="font-heading text-base font-semibold text-[#17191D]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#253B55] transition-transform ${isOpen ? 'rotate-180' : ''
                              }`}
                          />
                        </button>
                        {isOpen ? (
                          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#3E4652]">
                            {faq.answer}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ============================================================
          SECTION 10: CALL TO ACTION
         ============================================================ */}
      <section className="bg-architectural-grid-dark bg-[#253B55] py-20 text-white lg:py-28">
        <div className="container-architectural">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                Start Your Next Project
              </p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
                HAVE A PROJECT IN MIND?
              </h2>
              <p className="text-lg text-[#D8E1EC]">
                Let&apos;s build something exceptional together. Share your structural, industrial,
                or interior scope for an engineering consultation.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="gold" size="lg" withArrow>
                Discuss Your Project
              </Button>
              <Button href="tel:+94772177729" variant="outlineDark" size="lg">
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
