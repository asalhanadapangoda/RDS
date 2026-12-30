import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_UNIT_SLUGS } from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { FALLBACK_PILLARS } from '../lib/fallbackData.js';
import { useCompany, useProjects } from '../lib/queries.js';

const AVELORA_STYLE_MEDIA = {
  'luxury-residence': {
    secureUrl: '/media/avelora/style-luxury-residence.jpg',
    altText: 'Luxury Residence Interior Design',
  },
  'modern-classic': {
    secureUrl: '/media/avelora/style-modern-classic.jpg',
    altText: 'Modern Classic Interior Design',
  },
  'modern-and-elegant': {
    secureUrl: '/media/avelora/style-modern-and-elegant.jpg',
    altText: 'Modern & Elegant Interior Design',
  },
  'modern-contemporary': {
    secureUrl: '/media/avelora/style-modern-contemporary.jpg',
    altText: 'Modern Contemporary Interior Design',
  },
  'modern-minimalist': {
    secureUrl: '/media/avelora/style-modern-minimalist.jpg',
    altText: 'Modern Minimalist Interior Design',
  },
};

const AVELORA_TABS = [
  { to: '/businesses/avelora', label: 'Studio Overview' },
  { to: '/businesses/avelora/about', label: 'About Avelora' },
  { to: '/businesses/avelora/services', label: 'Interior Services' },
  { to: '/businesses/avelora/projects', label: 'Projects' },
  { to: '/businesses/avelora/furniture', label: 'Custom Furniture' },
  { to: '/contact', label: 'Contact' },
];

export default function AveloraPage() {
  const location = useLocation();
  const { data: avelora } = useCompany(BUSINESS_UNIT_SLUGS.AVELORA);
  const { data: aveloraProjectsRes } = useProjects({
    company: BUSINESS_UNIT_SLUGS.AVELORA,
    limit: 12,
  });

  const meta = avelora?.metadata || {};
  const catalog = meta.serviceCatalog || {
    projectAnalysis: [
      'Design Concept',
      'Design Development',
      '3D Visuals',
      'Design Implementation',
      'Schedule Design Work',
    ],
    interiorDesign: [
      'Home Design',
      'Office Design',
      'Restaurant Design',
      'Hotel Design',
      'Resort Design',
      'Hospital Design',
      'Showroom Design',
      'Auditorium Design',
    ],
    customFurniture: [
      'Custom Sofa',
      'Custom Bed',
      'Custom Chair',
      'Custom Kitchen',
      'Custom Cabinet',
      'Custom Table',
      'Custom Reception',
      'Custom Door',
      'Custom Workstation',
    ],
  };

  const whyChooseUs = meta.whyChooseUs || [];
  const designStyles = meta.designStyles || [];
  const aveloraProjects = aveloraProjectsRes?.items || [];
  const aveloraCoreService =
    avelora?.services?.find((s) => s.slug === 'avelora-interior-solutions') ||
    FALLBACK_PILLARS.find((s) => s.slug === 'avelora-interior-solutions');

  const path = location.pathname;
  const section = path.endsWith('/about')
    ? 'about'
    : path.endsWith('/services')
      ? 'services'
      : path.endsWith('/projects')
        ? 'projects'
        : path.endsWith('/furniture')
          ? 'furniture'
          : 'home';

  const titles = {
    home: 'Avelora Interior Solutions | Luxury Interior Architecture & Bespoke Furniture',
    about: 'About Avelora Interior Solutions | Philosophy & Craft',
    services: 'Interior Design Services | Avelora Interior Solutions',
    projects: 'Interior Design Projects | Avelora Interior Solutions',
    furniture: 'Custom Furniture & Bespoke Kitchens | Avelora Interior Solutions',
  };

  return (
    <>
      <SeoHead
        title={titles[section]}
        description="Avelora Interior Solutions — dedicated residential, commercial, hospitality interior design, 3D visualization, turnkey implementation, and custom furniture studio by RDS Group."
        path={path}
      />

      {/* Avelora Warm Luxury Studio Hero */}
      <section className="page-subhero border-b border-[#463A32] bg-[#261E19] text-[#FCFBF8]">
        <img
          src={avelora?.heroMedia?.secureUrl || '/media/heroes/avelora-interior.jpg'}
          alt="Avelora Interior Solutions — bespoke luxury interior architecture"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#261E19]/95 via-[#261E19]/80 to-[#261E19]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#261E19]/70 via-transparent to-[#261E19]/40"
        />
        <div className="container-architectural relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B8924A]/40 bg-[#261E19]/70 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#D8B46C] uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8924A]" />
              <span>Avelora Interior Solutions</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#F7F3EC] px-3.5 py-1.5 shadow-sm">
              <img
                src="/media/logos/avelora-logo.png"
                alt="Avelora Official Emblem"
                width={96}
                height={28}
                className="h-5 w-auto object-contain"
              />
            </div>
          </div>

          <h1 className="max-w-3xl font-heading text-3xl leading-[1.1] font-bold tracking-tight text-[#FCFBF8] sm:text-4xl lg:text-[2.85rem]">
            Transforming Spaces Into Timeless Living &amp; Working Experiences.
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-[#E3D8CC] sm:text-base">
            {avelora?.tagline || 'Premium, Affordable, & Hassle-Free Interior Design'} — tailored
            residential, commercial, and hospitality interiors with bespoke custom furniture under
            one roof.
          </p>

          {/* Avelora Sub-Navigation */}
          <nav aria-label="Avelora studio sections" className="flex flex-wrap gap-2 pt-1">
            {AVELORA_TABS.map((tab) => {
              const active = path === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#B8924A] text-[#261E19] shadow-sm'
                      : 'border border-white/20 bg-[#261E19]/55 text-[#E3D8CC] backdrop-blur-md hover:border-white/50 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Content Area (Warm Cream Canvas) */}
      <section className="section-spacing bg-[#F7F3EC] text-[#3C312A]">
        <div className="container-architectural space-y-16">
          {/* ABOUT / PHILOSOPHY SECTION */}
          {section === 'home' || section === 'about' ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 gap-10 rounded-3xl border border-[#DFD5C7] bg-[#FCFBF8] p-8 shadow-[0_18px_46px_-22px_rgba(38,30,25,0.14)] sm:p-10 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-6">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#7D5E22] uppercase">
                    Focused · Competent · Inspired
                  </p>
                  <h2 className="font-heading text-3xl font-bold tracking-tight text-[#261E19] sm:text-4xl">
                    Where Architectural Clarity Meets Warm Everyday Comfort
                  </h2>
                  <p className="text-base leading-relaxed text-[#3C312A]">{avelora?.overview}</p>
                  {meta.designStatement ? (
                    <blockquote className="rounded-2xl border border-[#E6DAC8] bg-[#F7F3EC] p-5 font-heading text-lg leading-relaxed text-[#261E19] italic">
                      &ldquo;{meta.designStatement}&rdquo;
                    </blockquote>
                  ) : null}
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border border-[#DFD5C7]">
                    <ArchitecturalMediaFrame
                      media={avelora?.heroMedia}
                      variant="avelora"
                      title="Avelora Interior Architecture"
                      subtitle="Residential · Commercial · Hospitality · Custom Furniture"
                      badge="Interior Studio"
                      aspect="h-[240px] sm:h-[290px]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {(avelora?.highlights || []).map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-xl border border-[#E6DAC8] bg-[#F7F3EC] px-3.5 py-2.5 text-xs font-semibold text-[#261E19]"
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#7D5E22]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4 Pillars: Why Use Our Design Service */}
              {whyChooseUs.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                  {whyChooseUs.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8924A]/60 hover:shadow-md"
                    >
                      <span className="tabular-nums-engineering text-xs font-semibold text-[#7D5E22]">
                        0{pillar.number}
                      </span>
                      <h3 className="mt-3 font-heading text-lg font-bold text-[#261E19]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#63564B]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* SERVICES SECTION */}
          {section === 'home' || section === 'services' ? (
            <div className="space-y-8">
              {/* Featured Core Service 07 Showcase (matching RDS Group Business Units) */}
              {aveloraCoreService ? (
                <div className="rounded-3xl border border-[#DFD5C7] bg-[#FCFBF8] p-6 shadow-[0_18px_46px_-22px_rgba(38,30,25,0.12)] sm:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DAC8] pb-6">
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#261E19] sm:text-3xl">
                      Core Services
                    </h2>
                  </div>

                  <div className="mt-6">
                    <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-3xl bg-[#261E19] p-6 text-[#FCFBF8] shadow-[0_24px_56px_-22px_rgba(38,30,25,0.5)] sm:min-h-[260px] sm:p-8">
                      <img
                        src={
                          aveloraCoreService.coverMedia?.secureUrl ||
                          '/media/heroes/avelora-interior.jpg'
                        }
                        alt={aveloraCoreService.title}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#261E19]/95 via-[#261E19]/50 to-[#261E19]/20"
                      />
                      <div className="relative z-10 flex items-center justify-end gap-4">
                        <Link
                          to="/businesses/avelora/services"
                          aria-label={`Inspect ${aveloraCoreService.title}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-[#B8924A] hover:bg-[#B8924A] hover:text-[#261E19]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="relative z-10 mt-auto max-w-xl space-y-2.5 pt-6">
                        <div className="h-[2px] w-10 rounded-full bg-[#B8924A]" />
                        <h3 className="font-heading text-2xl leading-tight font-bold tracking-tight text-[#FCFBF8] sm:text-3xl">
                          {aveloraCoreService.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#E3D8CC] sm:text-base">
                          {aveloraCoreService.summary}
                        </p>
                        <div className="pt-2">
                          <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-xl bg-[#B8924A] px-5 py-2.5 font-heading text-xs font-semibold text-[#261E19] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#CCA65A]"
                          >
                            <span>Enquire Now</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#7D5E22] uppercase">
                  Interior Design Services
                </p>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-[#261E19] sm:text-4xl">
                  End-to-End Interior Architecture &amp; Implementation
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] p-8 shadow-xs">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#7D5E22] uppercase">
                    01 / Project Analysis &amp; Process
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#261E19]">
                    Concept to Implementation
                  </h3>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#3C312A]">
                    {(catalog.projectAnalysis || []).map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6E4F3A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] p-8 shadow-xs">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#7D5E22] uppercase">
                    02 / Residential &amp; Commercial
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-[#261E19]">
                    Interior Design Spaces
                  </h3>
                  <ul className="mt-5 grid grid-cols-2 gap-2.5 text-sm text-[#3C312A]">
                    {(catalog.interiorDesign || []).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6E4F3A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#6E4F3A] bg-gradient-to-br from-[#261E19] via-[#31251E] to-[#4A3528] p-8 text-[#FCFBF8] shadow-sm">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#B8924A] uppercase">
                      03 / Bespoke Joinery
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-[#FCFBF8]">
                      Custom Furniture Studio
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C9BFB3]">
                      Tailored proportions, fabrics, and natural timber finishes crafted exclusively
                      for your interior scheme.
                    </p>
                  </div>
                  <Link
                    to="/businesses/avelora/furniture"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#B8924A] uppercase hover:underline"
                  >
                    <span>Explore Furniture Portfolio</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {/* SIGNATURE STYLES & PORTFOLIO */}
          {section === 'home' || section === 'projects' ? (
            <div className="space-y-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#7D5E22] uppercase">
                    Signature Aesthetics &amp; Portfolio
                  </p>
                  <h2 className="font-heading text-3xl font-bold tracking-tight text-[#261E19] sm:text-4xl">
                    Curated Interior Design Directions
                  </h2>
                </div>
                {section === 'home' ? (
                  <Link
                    to="/businesses/avelora/projects"
                    className="text-xs font-semibold tracking-[0.14em] text-[#6E4F3A] uppercase hover:underline"
                  >
                    Full Avelora Portfolio &rarr;
                  </Link>
                ) : null}
              </div>

              {aveloraProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {aveloraProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/projects/${proj.slug}`}
                      className="group overflow-hidden rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#6E4F3A] hover:shadow-lg"
                    >
                      <ArchitecturalMediaFrame
                        media={proj.coverMedia}
                        variant="avelora"
                        title={proj.title}
                        subtitle={proj.location}
                        badge="Avelora Project"
                        aspect="h-[220px]"
                      />
                      <div className="p-6">
                        <h3 className="font-heading text-lg font-bold text-[#261E19] group-hover:text-[#6E4F3A]">
                          {proj.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-[#63564B]">{proj.overview}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : null}

              {/* Verified Avelora Design Style Showcases */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
                {designStyles.map((style, idx) => {
                  const styleMedia = style.coverMedia?.secureUrl
                    ? style.coverMedia
                    : AVELORA_STYLE_MEDIA[style.slug] || null;
                  const spanClass =
                    designStyles.length === 5 && idx >= 3 ? 'lg:col-span-3' : 'lg:col-span-2';
                  return (
                    <div
                      key={style.slug}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#B8924A]/60 hover:shadow-lg ${spanClass}`}
                    >
                      <ArchitecturalMediaFrame
                        media={styleMedia}
                        variant="avelora"
                        title={style.name}
                        subtitle="Avelora Signature Direction"
                        badge={`Style 0${idx + 1}`}
                        aspect={designStyles.length === 5 && idx >= 3 ? 'h-[230px] sm:h-[260px]' : 'h-[210px] sm:h-[230px]'}
                      />
                      <div className="space-y-2 p-6">
                        <h3 className="font-heading text-lg font-bold text-[#261E19] transition-colors group-hover:text-[#6E4F3A]">
                          {style.name}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#63564B]">
                          {style.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* BESPOKE CUSTOM FURNITURE PORTFOLIO */}
          {section === 'home' || section === 'furniture' ? (
            <div className="space-y-8 border-t border-[#D8CEC0] pt-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#7D5E22] uppercase">
                  Bespoke Craftsmanship
                </p>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-[#261E19] sm:text-4xl">
                  Custom Furniture &amp; Tailored Joinery
                </h2>
                <p className="text-base text-[#63564B]">
                  Every piece is engineered and finished to match your exact room dimensions,
                  ergonomics, and material palette.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(catalog.customFurniture || []).map((piece, idx) => (
                  <div
                    key={piece}
                    className="flex items-center justify-between rounded-2xl border border-[#DFD5C7] bg-[#FCFBF8] px-6 py-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6E4F3A]/50 hover:shadow-md"
                  >
                    <div>
                      <span className="tabular-nums-engineering text-[11px] font-semibold text-[#7D5E22]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-[#261E19]">
                        {piece}
                      </h3>
                    </div>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-[#6E4F3A] hover:underline"
                    >
                      Enquire &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* UNIFIED CONTACT CTA */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DFD5C7] bg-[#FCFBF8] p-8 shadow-[0_18px_46px_-22px_rgba(38,30,25,0.12)] sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#7D5E22] uppercase">
                Start Your Interior Project
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#261E19] sm:text-3xl">
                Begin Your Interior Transformation
              </h2>
              <p className="text-sm leading-relaxed text-[#63564B]">
                Share your floor plan, architectural drawings, or inspiration brief with our team.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#6E4F3A] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FCFBF8] uppercase transition hover:-translate-y-0.5 hover:bg-[#583E2C]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
