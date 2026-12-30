import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Maximize2,
  Play,
  Ruler,
} from 'lucide-react';
import {
  buildBreadcrumbJsonLd,
  buildCloudinaryImageUrl,
  buildProjectJsonLd,
  formatAreaSqFt,
} from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import BeforeAfterSlider from '../components/media/BeforeAfterSlider.jsx';
import MediaLightbox from '../components/media/MediaLightbox.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import Button from '../components/ui/Button.jsx';
import { useProject } from '../lib/queries.js';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { data, isLoading } = useProject(slug);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  if (isLoading) {
    return (
      <div className="container-architectural section-spacing">
        <div className="h-96 animate-pulse rounded-3xl bg-[#E8E6DF]" />
      </div>
    );
  }

  const project = data?.project;
  const relatedProjects = data?.relatedProjects || [];

  if (!project) {
    return (
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural">
          <div className="rounded-3xl border border-[#E5E3DC] bg-white p-12 text-center shadow-sm">
            <h1 className="font-heading text-3xl font-bold text-[#17191D]">Project Not Found</h1>
            <p className="mt-2 text-sm text-[#5B6470]">
              The requested case study could not be located in our portfolio.
            </p>
            <div className="mt-6">
              <Button to="/projects" withArrow>
                Return to Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const isAvelora = project.companyId?.slug === 'avelora';
  const photoItems = (project.gallery || []).filter((m) => m?.secureUrl && m.resourceType !== 'video');
  const videoItems = [
    ...(project.gallery || []).filter((m) => m?.secureUrl && m.resourceType === 'video'),
    ...(project.videos || []).filter((m) => m?.secureUrl),
  ];
  const galleryItems = [...photoItems, ...videoItems];
  const countryDisplay = (project.country || 'Sri Lanka').replace(/Sri Lanka/g, 'Sri\u00A0Lanka');

  return (
    <>
      <SeoHead
        title={`${project.title} | RDS Project Case Study`}
        description={project.overview}
        path={`/projects/${project.slug}`}
        ogImage={project.coverMedia?.secureUrl || ''}
        jsonLd={[
          buildBreadcrumbJsonLd(SITE_URL, [
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/projects' },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
          buildProjectJsonLd(SITE_URL, project),
        ]}
      />

      {/* Modern Ambient Dark Hero */}
      <section className="relative overflow-hidden bg-[#17191D] py-16 text-white lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#253B55]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl"
        />

        <div className="container-architectural relative z-10 space-y-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm transition hover:border-[#D4AF37]/50 hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Project Explorer</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {project.projectState ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#253B55] capitalize">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.projectState === 'completed' ? 'bg-[#1E6B45]' : 'bg-[#D4AF37]'
                  }`}
                />
                {project.projectState}
              </span>
            ) : null}
            {(project.categoryIds || []).map((c) => (
              <span
                key={c.slug}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-[#D8DEE6]"
              >
                {c.name}
              </span>
            ))}
          </div>

          <h1 className="max-w-4xl font-heading text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          {/* 4-Column Frosted Spec Strip */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Building2,
                label: 'Client',
                value: project.clientName || 'Verified Corporate Client',
              },
              {
                icon: MapPin,
                label: 'Location',
                value: `${project.location}, ${countryDisplay}`,
              },
              {
                icon: Ruler,
                label: 'Building Scale',
                value:
                  project.areaDisplay || formatAreaSqFt(project.buildingAreaSqFt) || 'Custom Spec',
                tabular: true,
              },
              {
                icon: Calendar,
                label: 'Delivery Status',
                value: project.projectDate || project.projectState,
                capitalize: true,
              },
            ].map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#A7ADB4] uppercase">
                    <Icon className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{spec.label}</span>
                  </p>
                  <p
                    className={`mt-1.5 text-sm font-semibold text-white ${
                      spec.tabular ? 'tabular-nums-engineering' : ''
                    } ${spec.capitalize ? 'capitalize' : ''}`}
                  >
                    {spec.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-12">
          {/* Fixed-Height Rounded Feature Photo */}
          <div className="overflow-hidden rounded-3xl border border-[#E5E3DC] bg-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.22)]">
            <ArchitecturalMediaFrame
              media={project.coverMedia}
              variant={isAvelora ? 'avelora' : 'rds'}
              title={project.title}
              subtitle={`${project.location} · ${project.companyId?.name || 'RDS Building Constructors'}`}
              aspect="h-[280px] sm:h-[400px] lg:h-[500px]"
              priority
            />
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              {/* Project Overview Card */}
              <ScrollReveal>
                <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    Project Brief
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Project Overview
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#4C5562]">
                    {project.overview}
                  </p>
                </div>
              </ScrollReveal>

              {/* Scope of Works Card */}
              {project.scope?.length ? (
                <ScrollReveal>
                  <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                      Execution Breakdown
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                      Scope of Works
                    </h2>
                    <ul className="mt-5 space-y-3">
                      {project.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-2xl border border-[#ECEAE4] bg-[#FAF9F6] p-4 text-sm font-medium text-[#17191D]"
                        >
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#253B55]/10 text-[#253B55]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ) : null}

              {/* Before / After Comparison Sliders */}
              {project.beforeAfterPairs?.length ? (
                <ScrollReveal>
                  <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                      Visual Progress
                    </p>
                    <h2 className="mt-2 mb-6 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                      Construction Progress Comparison
                    </h2>
                    <div className="space-y-6">
                      {project.beforeAfterPairs.map((pair, idx) => (
                        <div key={idx} className="overflow-hidden rounded-2xl">
                          <BeforeAfterSlider
                            beforeUrl={pair.beforeMedia?.secureUrl}
                            afterUrl={pair.afterMedia?.secureUrl}
                            caption={pair.label}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ) : null}

              {/* Dedicated Site Photography Section */}
              {photoItems.length > 0 ? (
                <ScrollReveal>
                  <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                          Site Documentation
                        </p>
                        <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                          Site Photography ({photoItems.length})
                        </h2>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {photoItems.map((media, idx) => (
                        <button
                          key={media._id || idx}
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          className="group relative h-[220px] overflow-hidden rounded-2xl border border-[#E5E3DC] bg-[#17191D] text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:h-[240px]"
                        >
                          <img
                            src={buildCloudinaryImageUrl(media.secureUrl, { width: 900 })}
                            alt={media.altText || `${project.title} photo ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#17191D]/75 text-white backdrop-blur-md transition group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#17191D]">
                            <Maximize2 className="h-4 w-4" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ) : null}

              {/* Dedicated Site Videos Section */}
              {videoItems.length > 0 ? (
                <ScrollReveal>
                  <div className="rounded-3xl border border-[#E5E3DC] bg-white p-7 shadow-[0_14px_36px_-18px_rgba(23,25,29,0.12)] sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                          Site Footage
                        </p>
                        <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                          Site Videos ({videoItems.length})
                        </h2>
                      </div>
                    </div>

                    <div
                      className={`mt-6 grid grid-cols-1 gap-4 ${
                        videoItems.length > 1 ? 'sm:grid-cols-2' : ''
                      }`}
                    >
                      {videoItems.map((media, idx) => {
                        const lightboxIndex = photoItems.length + idx;
                        return (
                          <div
                            key={media._id || idx}
                            className="group overflow-hidden rounded-2xl border border-[#E5E3DC] bg-[#17191D] shadow-sm"
                          >
                            <div className="relative h-[240px] sm:h-[280px]">
                              <video
                                src={media.secureUrl}
                                controls
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => setLightboxIdx(lightboxIndex)}
                                aria-label={`Expand video ${idx + 1}`}
                                className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#17191D]/75 text-white backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#17191D]"
                              >
                                <Maximize2 className="h-4 w-4" />
                              </button>
                            </div>
                            {media.caption ? (
                              <div className="flex items-center gap-2 bg-[#17191D] px-4 py-3 text-xs text-[#D8DEE6]">
                                <Play className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                                <span className="truncate">{media.caption}</span>
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </ScrollReveal>
              ) : null}
            </div>

            {/* Sticky Technical Spec Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="rounded-3xl border border-[#DCE4F2] bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF3FB] p-7 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)]">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  Engineering Record
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="border-b border-[#E2E8F2] pb-3.5">
                    <dt className="text-xs font-medium text-[#5B6470]">Business Unit</dt>
                    <dd className="mt-0.5 font-heading font-bold text-[#17191D]">
                      {project.companyId?.name || 'RDS Building Constructors'}
                    </dd>
                  </div>
                  {project.consultant ? (
                    <div className="border-b border-[#E2E8F2] pb-3.5">
                      <dt className="text-xs font-medium text-[#5B6470]">Engineer / Consultant</dt>
                      <dd className="mt-0.5 font-heading font-bold text-[#17191D]">
                        {project.consultant}
                      </dd>
                    </div>
                  ) : null}
                  {project.engineeringDetails?.structuralSystem ? (
                    <div className="border-b border-[#E2E8F2] pb-3.5">
                      <dt className="text-xs font-medium text-[#5B6470]">Structural System</dt>
                      <dd className="mt-0.5 font-heading font-bold text-[#17191D]">
                        {project.engineeringDetails.structuralSystem}
                      </dd>
                    </div>
                  ) : null}
                  {project.engineeringDetails?.cladding ? (
                    <div>
                      <dt className="text-xs font-medium text-[#5B6470]">Envelope &amp; Cladding</dt>
                      <dd className="mt-0.5 font-heading font-bold text-[#17191D]">
                        {project.engineeringDetails.cladding}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1E2530] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)]">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                  Project Consultation
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  Planning a Similar Development?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD3DD]">
                  Consult our engineering estimators to discuss structural spans, fabrication lead
                  times, and turnkey budgets.
                </p>
                <div className="mt-6">
                  <Button to="/contact" variant="gold" withArrow className="w-full">
                    Request Similar Proposal
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 ? (
            <div className="border-t border-[#E2DFD7] pt-12">
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    Continue Exploring
                  </p>
                  <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Related Engineering Projects
                  </h2>
                </div>
                <Button to="/projects" variant="outlineLight" size="sm" withArrow>
                  View All
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/projects/${rel.slug}`}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white shadow-[0_14px_36px_-18px_rgba(23,25,29,0.14)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#253B55]/35 hover:shadow-[0_24px_50px_-18px_rgba(23,25,29,0.2)]"
                  >
                    <div>
                      <div className="overflow-hidden">
                        <ArchitecturalMediaFrame
                          media={rel.coverMedia}
                          title={rel.title}
                          subtitle={rel.location}
                          aspect="h-[190px]"
                          imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#8C6D14] uppercase">
                          <MapPin className="h-3 w-3" />
                          <span>{rel.location}</span>
                        </p>
                        <h3 className="mt-2 font-heading text-lg font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                          {rel.title}
                        </h3>
                      </div>
                    </div>
                    <div className="border-t border-[#ECEBE6] px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253B55] transition-colors group-hover:text-[#17191D]">
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <MediaLightbox
        items={galleryItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </>
  );
}
