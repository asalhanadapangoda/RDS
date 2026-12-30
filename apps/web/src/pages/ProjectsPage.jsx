import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, MapPin, RotateCcw, Search } from 'lucide-react';
import { formatAreaSqFt } from '@rds/shared';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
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
      limit: 9,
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

  return (
    <>
      <SeoHead
        title="Project Portfolio Explorer | RDS Group"
        description="Explore verified industrial warehouses, commercial steel superstructures, hospitality buildings, agricultural facilities, and interior projects delivered by RDS Group across Sri Lanka."
        path="/projects"
      />

      <section className="bg-architectural-grid-dark bg-[#17191D] py-20 text-white">
        <div className="container-architectural space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
            Verified Project Portfolio
          </p>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineered Structures Delivered Across Sri Lanka
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#A7ADB4] sm:text-lg">
            Filter our documented portfolio by sector category, business unit, location, or delivery
            status to inspect scope and engineering specifications.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section className="border-b border-[#DDDBD4] bg-[#F4F3EF] py-6">
        <div className="container-architectural space-y-5">
          {/* Dynamic Category Pills (driven by actual assigned categories) */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updateFilter('category', '')}
              className={`border px-3.5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                !queryParams.category
                  ? 'border-[#17191D] bg-[#17191D] text-white'
                  : 'border-[#DDDBD4] bg-white text-[#17191D] hover:border-[#253B55]'
              }`}
            >
              All Projects
            </button>
            {(filters?.categories || []).map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateFilter('category', cat.slug)}
                className={`border px-3.5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                  queryParams.category === cat.slug
                    ? 'border-[#253B55] bg-[#253B55] text-white'
                    : 'border-[#DDDBD4] bg-white text-[#17191D] hover:border-[#253B55]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search, Business Unit, Location, Status & Sort */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <form onSubmit={handleSearchSubmit} className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B6470]" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search project, client, or location..."
                aria-label="Search projects"
                className="w-full rounded-[2px] border border-[#DDDBD4] bg-white py-2.5 pr-4 pl-10 text-sm text-[#17191D] focus:border-[#253B55] focus:outline-none"
              />
            </form>

            <select
              aria-label="Filter by business unit"
              value={queryParams.company}
              onChange={(e) => updateFilter('company', e.target.value)}
              className="rounded-[2px] border border-[#DDDBD4] bg-white px-3 py-2.5 text-sm text-[#17191D] md:col-span-3"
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
              className="rounded-[2px] border border-[#DDDBD4] bg-white px-3 py-2.5 text-sm text-[#17191D] md:col-span-2"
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
              className="rounded-[2px] border border-[#DDDBD4] bg-white px-3 py-2.5 text-sm text-[#17191D] md:col-span-1"
            >
              <option value="">Status</option>
              <option value="completed">Completed</option>
              <option value="ongoing">Ongoing</option>
            </select>

            <select
              aria-label="Sort projects"
              value={queryParams.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="rounded-[2px] border border-[#DDDBD4] bg-white px-3 py-2.5 text-sm text-[#17191D] md:col-span-2"
            >
              <option value="featured">Sort: Featured</option>
              <option value="area_desc">Largest Area</option>
              <option value="newest">Newest First</option>
              <option value="title_asc">A – Z</option>
            </select>
          </div>

          <div className="flex items-center justify-between text-xs text-[#5B6470]">
            <p className="tabular-nums-engineering">
              Showing <strong className="text-[#17191D]">{projects.length}</strong> of{' '}
              <strong className="text-[#17191D]">{meta.total}</strong> verified projects
              {isFetching ? ' · Updating...' : ''}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 font-semibold text-[#253B55] hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Project Results Grid */}
      <section className="section-spacing bg-white">
        <div className="container-architectural">
          {projects.length === 0 ? (
            <div className="border border-[#DDDBD4] bg-[#F4F3EF] p-12 text-center">
              <p className="font-heading text-xl font-semibold text-[#17191D]">
                No projects match the selected filters.
              </p>
              <p className="mt-2 text-sm text-[#5B6470]">
                Try broadening your category, business unit, or location criteria.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 bg-[#253B55] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => {
                const isAveloraProject = project.companyId?.slug === 'avelora';
                return (
                  <Link
                    key={project.slug}
                    to={`/projects/${project.slug}`}
                    className={`group flex flex-col justify-between border transition ${
                      isAveloraProject
                        ? 'border-[#D8CEC0] bg-[#F7F3EC] hover:border-[#6E4F3A]'
                        : 'border-[#DDDBD4] bg-white hover:border-[#253B55]'
                    }`}
                  >
                    <div>
                      <ArchitecturalMediaFrame
                        media={project.coverMedia}
                        variant={isAveloraProject ? 'avelora' : 'rds'}
                        title={project.title}
                        subtitle={project.location}
                        badge={project.projectState}
                        aspect="aspect-[16/10]"
                      />
                      <div className="space-y-3 p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                          <span className={isAveloraProject ? 'text-[#7D5E22]' : 'text-[#8C6D14]'}>
                            {project.categoryIds?.[0]?.name || 'Engineering'}
                          </span>
                          <span className="tabular-nums-engineering text-[#253B55]">
                            {project.areaDisplay || formatAreaSqFt(project.buildingAreaSqFt)}
                          </span>
                        </div>
                        <h2 className="font-heading text-xl font-semibold text-[#17191D] group-hover:text-[#253B55]">
                          {project.title}
                        </h2>
                        <p className="line-clamp-2 text-sm text-[#5B6470]">{project.overview}</p>
                      </div>
                    </div>

                    <div className="space-y-2 border-t border-[#DDDBD4] px-6 py-4 text-xs text-[#5B6470]">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#8C6D14]" />
                          <span>{project.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#17191D]">
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      {project.companyId?.name ? (
                        <p className="text-[11px] text-[#5B6470]">{project.companyId.name}</p>
                      ) : null}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {meta.totalPages > 1 ? (
            <div className="mt-12 flex items-center justify-center gap-2">
              {Array.from({ length: meta.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.set('page', String(pageNum));
                    setSearchParams(next);
                  }}
                  className={`tabular-nums-engineering h-10 w-10 border text-xs font-semibold transition ${
                    meta.page === pageNum
                      ? 'border-[#17191D] bg-[#17191D] text-white'
                      : 'border-[#DDDBD4] bg-white text-[#17191D] hover:border-[#253B55]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
