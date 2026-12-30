import { Link, useLocation } from 'react-router-dom';
import { Award, Building2, CheckCircle2, Compass, Target } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@rds/shared';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import Button from '../components/ui/Button.jsx';
import { useCompanies, useTeam } from '../lib/queries.js';

const ABOUT_TABS = [
  { to: '/about', label: 'Overview' },
  { to: '/about/our-story', label: 'Our Story' },
  { to: '/about/leadership', label: 'Leadership' },
  { to: '/about/vision-and-mission', label: 'Vision & Mission' },
];

export default function AboutPage() {
  const location = useLocation();
  const { data: companies = [] } = useCompanies();
  const { data: team = [] } = useTeam();

  const mainCompany =
    companies.find((c) => c.slug === 'rds-building-constructors') || companies[0] || {};
  const md = team.find((m) => m.isLeadership) || team[0];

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

      {/* Page Hero */}
      <section className="bg-architectural-grid-dark bg-[#17191D] py-20 text-white">
        <div className="container-architectural space-y-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
            About RDS Group
          </p>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering Strength. Building Excellence.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#A7ADB4] sm:text-lg">
            {mainCompany.overview}
          </p>

          {/* Sub-route Navigation */}
          <nav aria-label="About sections" className="flex flex-wrap gap-2 pt-4">
            {ABOUT_TABS.map((tab) => {
              const active = location.pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#17191D]'
                      : 'border-[#2E343E] text-[#A7ADB4] hover:border-white hover:text-white'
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
      <section className="section-spacing bg-white">
        <div className="container-architectural space-y-16">
          {/* Story & Corporate Credentials */}
          {!isLeadership && !isVision ? (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  Our Story &amp; Approach
                </p>
                <h2 className="font-heading text-3xl font-semibold text-[#17191D]">
                  From Engineering Concept Through Fabrication, Erection &amp; Handover
                </h2>
                <p className="text-base leading-relaxed text-[#3E4652]">
                  RDS Building Constructors provides customised structural steel,
                  pre-engineered building, civil construction, roofing and cladding solutions across
                  Sri Lanka. By integrating in-house engineering coordination with our 14,000 sq.ft
                  Thalagala fabrication plant and dedicated heavy lifting resources, we maintain
                  strict quality and schedule discipline on every contract.
                </p>
                <p className="text-base leading-relaxed text-[#3E4652]">
                  Beyond industrial and commercial steel construction, RDS Group operates dedicated
                  specialist units—RDS Roofing, RDS Heavy Solutions, and Avelora Interior
                  Solutions—delivering a cohesive lifecycle partner for developers, manufacturers,
                  and hospitality brands.
                </p>
              </div>

              <div className="border border-[#DDDBD4] bg-[#F4F3EF] p-8 lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#253B55] uppercase">
                  <Building2 className="h-4 w-4" />
                  <span>Verified Corporate Profile</span>
                </div>
                <dl className="mt-6 space-y-4 text-sm">
                  <div className="border-b border-[#DDDBD4] pb-3">
                    <dt className="text-xs text-[#5B6470]">Registered Entity</dt>
                    <dd className="font-semibold text-[#17191D]">
                      RDS Building Constructors
                    </dd>
                  </div>
                  <div className="border-b border-[#DDDBD4] pb-3">
                    <dt className="text-xs text-[#5B6470]">Registered Office</dt>
                    <dd className="font-semibold text-[#17191D]">
                      Werahera, Boralesgamuwa, Sri Lanka
                    </dd>
                  </div>
                  <div className="border-b border-[#DDDBD4] pb-3">
                    <dt className="text-xs text-[#5B6470]">Banking Partners</dt>
                    <dd className="font-semibold text-[#17191D]">
                      Hatton National Bank · Sampath Bank
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5B6470]">Fabrication Plant</dt>
                    <dd className="font-semibold text-[#17191D]">
                      14,000 sq.ft · Thalagala, Sri Lanka
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}

          {/* Leadership Section */}
          {!isStory && !isVision && md ? (
            <div className="border border-[#DDDBD4] bg-[#F4F3EF] p-8 sm:p-12">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                Executive Leadership
              </p>
              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-4">
                  <h2 className="font-heading text-2xl font-semibold text-[#17191D]">{md.name}</h2>
                  <p className="text-sm font-medium text-[#253B55]">{md.role}</p>
                  <p className="pt-2 text-sm leading-relaxed text-[#5B6470]">{md.bio}</p>
                </div>
                <div className="border-t border-[#DDDBD4] pt-6 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#5B6470] uppercase">
                    Managing Director&apos;s Message
                  </p>
                  <blockquote className="mt-4 font-heading text-xl leading-relaxed font-medium text-[#17191D] sm:text-2xl">
                    &ldquo;{md.messageQuote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          ) : null}

          {/* Vision, Mission & Core Values */}
          {!isStory && !isLeadership ? (
            <div className="space-y-10">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="border border-[#DDDBD4] bg-[#17191D] p-8 text-white sm:p-10">
                  <Compass className="h-6 w-6 text-[#D4AF37]" />
                  <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                    Our Vision
                  </p>
                  <p className="mt-3 font-heading text-2xl leading-snug font-semibold text-white">
                    {mainCompany.vision ||
                      'To become a trusted leader in innovative steel building and engineering solutions in Sri Lanka.'}
                  </p>
                </div>

                <div className="border border-[#DDDBD4] bg-[#253B55] p-8 text-white sm:p-10">
                  <Target className="h-6 w-6 text-[#D4AF37]" />
                  <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                    Our Mission
                  </p>
                  <p className="mt-3 font-heading text-2xl leading-snug font-semibold text-white">
                    {mainCompany.mission ||
                      'To deliver high-quality, cost-effective construction solutions through professional engineering, efficient fabrication and responsible project management.'}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                  <Award className="h-4 w-4" />
                  <span>Core Values</span>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {(
                    mainCompany.coreValues || [
                      'Quality excellence',
                      'Integrity',
                      'Safety',
                      'Innovation',
                      'Timely delivery',
                      'Customer satisfaction',
                    ]
                  ).map((val, idx) => (
                    <div
                      key={val}
                      className="flex items-center gap-4 border border-[#DDDBD4] bg-[#F4F3EF] p-5"
                    >
                      <span className="tabular-nums-engineering text-xs font-bold text-[#8C6D14]">
                        0{idx + 1}
                      </span>
                      <span className="font-heading text-base font-semibold text-[#17191D]">
                        {val}
                      </span>
                      <CheckCircle2 className="ml-auto h-4 w-4 text-[#253B55]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-4 border-t border-[#DDDBD4] pt-8">
            <Button to="/projects" withArrow>
              Explore Our Projects
            </Button>
            <Button to="/contact" variant="outlineLight">
              Request a Consultation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
