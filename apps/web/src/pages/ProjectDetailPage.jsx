import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  Maximize2,
  MapPin,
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
        <div className="h-96 animate-pulse bg-[#F4F3EF]" />
      </div>
    );
  }

  const project = data?.project;
  const relatedProjects = data?.relatedProjects || [];

  if (!project) {
    return (
      <section className="container-architectural section-spacing space-y-4">
        <h1 className="font-heading text-3xl font-bold text-[#17191D]">Project Not Found</h1>
        <p className="text-sm text-[#5B6470]">
          The requested case study could not be located in our portfolio.
        </p>
        <Button to="/projects" withArrow>
          Return to Portfolio
        </Button>
      </section>
    );
  }

  const isAvelora = project.companyId?.slug === 'avelora';
  const galleryItems = [...(project.gallery || []), ...(project.videos || [])].filter(
    (m) => m?.secureUrl
  );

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

      {/* Case Study Hero */}
      <section className="bg-[#17191D] py-16 text-white lg:py-20">
        <div className="container-architectural space-y-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D4AF37] uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Project Explorer</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#D4AF37] uppercase">
              {project.projectState}
            </span>
            {(project.categoryIds || []).map((c) => (
              <span
                key={c.slug}
                className="border border-[#2E343E] bg-[#20242B] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#A7ADB4] uppercase"
              >
                {c.name}
              </span>
            ))}
          </div>

          <h1 className="max-w-4xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          {/* 4-Column Engineering Specification Strip */}
          <div className="grid grid-cols-2 gap-4 border-t border-[#2E343E] pt-6 sm:grid-cols-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#A7ADB4] uppercase">
                <Building2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Client</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {project.clientName || 'Verified Corporate Client'}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#A7ADB4] uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Location</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {project.location}, {project.country || 'Sri Lanka'}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#A7ADB4] uppercase">
                <Ruler className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Building Scale</span>
              </p>
              <p className="tabular-nums-engineering mt-1 text-sm font-semibold text-white">
                {project.areaDisplay || formatAreaSqFt(project.buildingAreaSqFt) || 'Custom Spec'}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[#A7ADB4] uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span>Delivery Status</span>
              </p>
              <p className="mt-1 text-sm font-semibold text-white capitalize">
                {project.projectDate || project.projectState}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="section-spacing bg-white">
        <div className="container-architectural space-y-14">
          <ArchitecturalMediaFrame
            media={project.coverMedia}
            variant={isAvelora ? 'avelora' : 'rds'}
            title={project.title}
            subtitle={`${project.location} · ${project.companyId?.name || 'RDS Building Constructors'}`}
            badge={project.projectState}
            aspect="aspect-[16/9]"
            priority
          />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="space-y-3">
                <h2 className="font-heading text-2xl font-semibold text-[#17191D]">
                  Project Overview
                </h2>
                <p className="text-base leading-relaxed text-[#3E4652]">{project.overview}</p>
              </div>

              {project.scope?.length ? (
                <div className="space-y-3">
                  <h2 className="font-heading text-2xl font-semibold text-[#17191D]">
                    Scope of Works
                  </h2>
                  <ul className="space-y-2.5">
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 border border-[#DDDBD4] bg-[#F4F3EF] p-4 text-sm text-[#17191D]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#253B55]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Before / After Comparison Sliders */}
              {project.beforeAfterPairs?.length ? (
                <div className="space-y-6">
                  <h2 className="font-heading text-2xl font-semibold text-[#17191D]">
                    Construction Progress Comparison
                  </h2>
                  {project.beforeAfterPairs.map((pair, idx) => (
                    <BeforeAfterSlider
                      key={idx}
                      beforeUrl={pair.beforeMedia?.secureUrl}
                      afterUrl={pair.afterMedia?.secureUrl}
                      caption={pair.label}
                    />
                  ))}
                </div>
              ) : null}

              {/* Interactive Project Gallery & Videos with Lightbox */}
              {galleryItems.length > 0 ? (
                <div className="space-y-4">
                  <h2 className="font-heading text-2xl font-semibold text-[#17191D]">
                    Site Photography &amp; Media ({galleryItems.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {galleryItems.map((media, idx) => (
                      <button
                        key={media._id || idx}
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="group relative aspect-[16/10] overflow-hidden border border-[#DDDBD4] bg-[#17191D] text-left"
                      >
                        {media.resourceType === 'video' ? (
                          <video
                            src={media.secureUrl}
                            muted
                            playsInline
                            preload="metadata"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <img
                            src={buildCloudinaryImageUrl(media.secureUrl, { width: 900 })}
                            alt={media.altText || `${project.title} photo ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                        <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center bg-[#17191D]/80 text-white">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Technical Spec Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="border border-[#DDDBD4] bg-[#F4F3EF] p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                  Engineering Record
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="border-b border-[#DDDBD4] pb-3">
                    <dt className="text-xs text-[#5B6470]">Business Unit</dt>
                    <dd className="font-semibold text-[#17191D]">
                      {project.companyId?.name || 'RDS Building Constructors'}
                    </dd>
                  </div>
                  {project.consultant ? (
                    <div className="border-b border-[#DDDBD4] pb-3">
                      <dt className="text-xs text-[#5B6470]">Engineer / Consultant</dt>
                      <dd className="font-semibold text-[#17191D]">{project.consultant}</dd>
                    </div>
                  ) : null}
                  {project.engineeringDetails?.structuralSystem ? (
                    <div className="border-b border-[#DDDBD4] pb-3">
                      <dt className="text-xs text-[#5B6470]">Structural System</dt>
                      <dd className="font-semibold text-[#17191D]">
                        {project.engineeringDetails.structuralSystem}
                      </dd>
                    </div>
                  ) : null}
                  {project.engineeringDetails?.cladding ? (
                    <div className="border-b border-[#DDDBD4] pb-3">
                      <dt className="text-xs text-[#5B6470]">Envelope &amp; Cladding</dt>
                      <dd className="font-semibold text-[#17191D]">
                        {project.engineeringDetails.cladding}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>

              <div className="border border-[#253B55] bg-[#253B55] p-7 text-white">
                <h3 className="font-heading text-lg font-semibold text-white">
                  Planning a Similar Development?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D8E1EC]">
                  Consult our engineering estimators to discuss structural spans, fabrication lead
                  times, and turnkey budgets.
                </p>
                <div className="mt-5">
                  <Button to="/contact" variant="gold" withArrow className="w-full">
                    Request Similar Proposal
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 ? (
            <div className="border-t border-[#DDDBD4] pt-12">
              <div className="mb-8 flex items-end justify-between">
                <h2 className="font-heading text-2xl font-semibold text-[#17191D]">
                  Related Engineering Projects
                </h2>
                <Link
                  to="/projects"
                  className="text-xs font-semibold tracking-[0.14em] text-[#253B55] uppercase hover:underline"
                >
                  View All &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/projects/${rel.slug}`}
                    className="group border border-[#DDDBD4] bg-[#F4F3EF] p-6 transition hover:border-[#253B55] hover:bg-white"
                  >
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C6D14] uppercase">
                      {rel.location}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#17191D] group-hover:text-[#253B55]">
                      {rel.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#253B55]">
                      View Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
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
