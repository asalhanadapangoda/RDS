import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, RotateCcw, Search } from 'lucide-react';
import { formatAreaSqFt } from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import Button from '../components/ui/Button.jsx';
import { useProjectFilters, useProjects } from '../lib/queries.js';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const queryParams = useMemo(
    () => ({
      category: searchParams.get('category') || '',
      company: searchParams.get('company') || '',
      projectState: searchParams.get('state') || '',
      location: searchParams.get('location') || '',
      search: searchParams.get('search') || '',
      sort: searchParams.get('sort') || 'featured',
      page: Number(searchParams.get('page') || 1),
      limit: 24,
    }),
    [searchParams]
  );

  const { data: filters } = useProjectFilters();
  const { data: projectsRes, isFetching } = useProjects(queryParams);
  const projects = projectsRes?.items || [];
  const meta = projectsRes?.meta || { page: 1, totalPages: 1, total: projects.length };

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) next.delete(key);
    else next.set(key, value);
    next.set('page', '1');
    setSearchParams(next);
  };

  const resetAll = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  };

  const hasActiveFilters = Boolean(
    queryParams.category ||
      queryParams.company ||
      queryParams.projectState ||
      queryParams.location ||
      queryParams.search
  );

  const controlClass =
    'rounded-xl border border-[#DCE4F2] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-[#17191D] transition focus:border-[#253B55] focus:bg-white focus:ring-4 focus:ring-[#253B55]/10 focus:outline-none';

  return (
    <>
      <SeoHead
        title="Project Portfolio Explorer | RDS Group"
        description="Explore verified industrial warehouses, commercial steel superstructures, hospitality buildings, agricultural facilities, and interior projects delivered by RDS Group across Sri Lanka."
        path="/projects"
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
            <span>Verified Project Portfolio</span>
          </div>

          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Engineered Structures Delivered Across Sri Lanka
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            Filter our documented portfolio by sector category, business unit, location, or delivery
            status to inspect scope, photography, and engineering specifications.
          </p>
        </div>
      </section>

      {/* Main Content Area: Elevated Filter Card + Modern Project Grid */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-10">
          {/* Elevated Rounded Filter Bar */}
          <div className="rounded-3xl border border-[#E5E3DC] bg-white p-6 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-7">
            <div className="space-y-5">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateFilter('category', '')}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    !queryParams.category
                      ? 'bg-[#253B55] text-white shadow-sm'
                      : 'border border-[#E2E5EC] bg-[#FAFBFD] text-[#3E4652] hover:border-[#253B55]/40 hover:text-[#17191D]'
                  }`}
                >
                  All Projects
                </button>
                {(filters?.categories || []).map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => updateFilter('category', cat.slug)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      queryParams.category === cat.slug
                        ? 'bg-[#253B55] text-white shadow-sm'
                        : 'border border-[#E2E5EC] bg-[#FAFBFD] text-[#3E4652] hover:border-[#253B55]/40 hover:text-[#17191D]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Search, Business Unit, Location, Status & Sort */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                <form onSubmit={handleSearchSubmit} className="relative md:col-span-4">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7E8899]" />
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search project, client, or location..."
                    aria-label="Search projects"
                    className={`w-full pr-4 pl-10 ${controlClass}`}
                  />
                </form>

                <select
                  aria-label="Filter by business unit"
                  value={queryParams.company}
                  onChange={(e) => updateFilter('company', e.target.value)}
                  className={`${controlClass} md:col-span-3`}
                >
                  <option value="">All Business Units</option>
                  {(filters?.companies || []).map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by location"
                  value={queryParams.location}
                  onChange={(e) => updateFilter('location', e.target.value)}
                  className={`${controlClass} md:col-span-2`}
                >
                  <option value="">All Locations</option>
                  {(filters?.locations || []).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by project status"
                  value={queryParams.projectState}
                  onChange={(e) => updateFilter('state', e.target.value)}
                  className={`${controlClass} md:col-span-1`}
                >
                  <option value="">Status</option>
                  <option value="completed">Completed</option>
                  <option value="ongoing">Ongoing</option>
                </select>

                <select
                  aria-label="Sort projects"
                  value={queryParams.sort}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className={`${controlClass} md:col-span-2`}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="area_desc">Largest Area</option>
                  <option value="newest">Newest First</option>
                  <option value="title_asc">A – Z</option>
                </select>
              </div>

              <div className="flex items-center justify-between border-t border-[#ECEBE6] pt-4 text-xs text-[#5B6470]">
                <p className="tabular-nums-engineering">
                  Showing <strong className="text-[#17191D]">{projects.length}</strong> of{' '}
                  <strong className="text-[#17191D]">{meta.total}</strong> verified projects
                  {isFetching ? ' · Updating...' : ''}
                </p>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F3EF] px-3 py-1 font-semibold text-[#253B55] transition hover:bg-[#253B55] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Filters</span>
                  </button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Project Results Grid */}
          {projects.length === 0 ? (
            <div className="rounded-3xl border border-[#E5E3DC] bg-white p-12 text-center shadow-[0_18px_46px_-22px_rgba(23,25,29,0.12)]">
              <p className="font-heading text-xl font-bold text-[#17191D]">
                No projects match the selected filters.
              </p>
              <p className="mt-2 text-sm text-[#5B6470]">
                Try broadening your category, business unit, or location criteria.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 rounded-xl bg-[#253B55] px-6 py-3 font-heading text-sm font-semibold text-white transition hover:bg-[#1B2D42]"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, idx) => {
                const isAveloraProject = project.companyId?.slug === 'avelora';
                return (
                  <ScrollReveal key={project.slug} delay={(idx % 3) * 0.05} className="h-full">
                    <Link
                      to={`/projects/${project.slug}`}
                      className={`group flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 ${
                        isAveloraProject
                          ? 'border-[#D8CEC0] bg-[#FCFBF8] shadow-[0_14px_36px_-18px_rgba(38,30,25,0.16)] hover:border-[#6E4F3A] hover:shadow-[0_24px_50px_-18px_rgba(38,30,25,0.24)]'
                          : 'border-[#E6E5E0] bg-white shadow-[0_14px_36px_-18px_rgba(23,25,29,0.16)] hover:border-[#253B55]/35 hover:shadow-[0_24px_50px_-18px_rgba(23,25,29,0.22)]'
                      }`}
                    >
                      <div>
                        <div className="relative overflow-hidden">
                          <ArchitecturalMediaFrame
                            media={project.coverMedia}
                            variant={isAveloraProject ? 'avelora' : 'rds'}
                            title={project.title}
                            subtitle={project.location}
                            aspect="aspect-[16/10]"
                            imageClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          {project.projectState ? (
                            <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#253B55] capitalize shadow-sm backdrop-blur-sm">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  project.projectState === 'completed'
                                    ? 'bg-[#1E6B45]'
                                    : 'bg-[#D4AF37]'
                                }`}
                              />
                              {project.projectState}
                            </span>
                          ) : null}
                        </div>

                        <div className="space-y-2.5 p-6 sm:p-7">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                            <span
                              className={isAveloraProject ? 'text-[#7D5E22]' : 'text-[#8C6D14]'}
                            >
                              {project.categoryIds?.[0]?.name || 'Engineering'}
                            </span>
                            {project.areaDisplay || project.buildingAreaSqFt ? (
                              <span className="tabular-nums-engineering rounded-full bg-[#F4F3EF] px-2.5 py-0.5 text-[11px] font-semibold text-[#253B55] normal-case tracking-normal">
                                {project.areaDisplay || formatAreaSqFt(project.buildingAreaSqFt)}
                              </span>
                            ) : null}
                          </div>

                          <h2 className="font-heading text-xl leading-snug font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                            {project.title}
                          </h2>

                          <p className="line-clamp-2 text-sm leading-relaxed text-[#5B6470]">
                            {project.overview}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#ECEBE6] px-6 py-4 text-xs text-[#5B6470] sm:px-7">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C6D14]" />
                          <span className="truncate">{project.location}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#253B55] transition-colors group-hover:text-[#17191D]">
                          <span>Case Study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {meta.totalPages > 1 ? (
            <div className="flex items-center justify-center gap-2 pt-2">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set('page', String(pageNum));
                    setSearchParams(next);
                  }}
                  className={`tabular-nums-engineering h-10 w-10 rounded-full text-xs font-semibold transition ${
                    meta.page === pageNum
                      ? 'bg-[#253B55] text-white shadow-sm'
                      : 'border border-[#DCE4F2] bg-white text-[#17191D] hover:border-[#253B55]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>
          ) : null}

          {/* Modern Bottom CTA Banner */}
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#17191D] via-[#1E2530] to-[#253B55] p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)] sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                  Start Your Project
                </p>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Planning a Warehouse, Commercial Frame, or Interior Build?
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD3DD] sm:text-base">
                  Share your site location and project scope with our engineering team for a
                  structured consultation.
                </p>
              </div>
              <Button to="/contact" variant="gold" size="lg" withArrow>
                Discuss Your Project
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
