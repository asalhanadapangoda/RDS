import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import ArchitecturalMediaFrame from '../components/media/ArchitecturalMediaFrame.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import Button from '../components/ui/Button.jsx';
import { useCompanies, useCompany } from '../lib/queries.js';

export default function GroupPage() {
  const { slug } = useParams();
  const { data: companies = [] } = useCompanies();
  const { data: businessDetail } = useCompany(slug);

  if (slug && businessDetail) {
    return (
      <>
        <SeoHead
          title={`${businessDetail.name} | RDS Group`}
          description={businessDetail.shortDescription}
          path={`/businesses/${businessDetail.slug}`}
        />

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
              <Link to="/our-group" className="transition hover:text-white">
                RDS Group Companies
              </Link>
              <span className="text-white/35">/</span>
              <span>Business Unit</span>
            </div>
            <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {businessDetail.name}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
              {businessDetail.tagline || businessDetail.shortDescription}
            </p>
          </div>
        </section>

        <section className="section-spacing bg-[#F4F3EF]">
          <div className="container-architectural space-y-12">
            <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
              <div className="space-y-5 rounded-3xl border border-[#E5E3DC] bg-white p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-10 lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17191D] sm:text-3xl">
                  Division Overview
                </h2>
                <p className="text-base leading-relaxed text-[#4C5562]">
                  {businessDetail.overview || businessDetail.shortDescription}
                </p>

                {businessDetail.coreValues?.length ? (
                  <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                    {businessDetail.coreValues.map((val) => (
                      <div
                        key={val}
                        className="flex items-center gap-2.5 rounded-xl border border-[#ECEAE4] bg-[#FAF9F6] px-4 py-3 text-xs font-semibold text-[#17191D]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#253B55]" />
                        <span>{val}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col justify-between rounded-3xl border border-[#DCE4F2] bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF3FB] p-8 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                    Division Contact
                  </p>
                  <ul className="mt-6 space-y-4 text-sm text-[#4C5562]">
                    {businessDetail.contact?.address ? (
                      <li className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55]">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <span className="pt-1 leading-relaxed">
                          {businessDetail.contact.address}
                        </span>
                      </li>
                    ) : null}
                    {businessDetail.contact?.phones?.length ? (
                      <li className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55]">
                          <Phone className="h-4 w-4" />
                        </span>
                        <span className="tabular-nums-engineering font-semibold text-[#17191D]">
                          {businessDetail.contact.phones.join(' / ')}
                        </span>
                      </li>
                    ) : null}
                    {businessDetail.contact?.email ? (
                      <li className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55]">
                          <Mail className="h-4 w-4" />
                        </span>
                        <span className="truncate font-semibold text-[#17191D]">
                          {businessDetail.contact.email}
                        </span>
                      </li>
                    ) : null}
                  </ul>
                </div>
                <div className="mt-8">
                  <Button to="/contact" withArrow className="w-full">
                    Enquire With This Division
                  </Button>
                </div>
              </div>
            </div>

            {businessDetail.services?.length ? (
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                  Core Services
                </h2>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {businessDetail.services.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={svc.pillarNumber ? `/services/${svc.slug}` : '/contact'}
                      className="group rounded-2xl border border-[#E5E3DC] bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#253B55]/35 hover:shadow-md"
                    >
                      <h3 className="font-heading text-lg font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                        {svc.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">{svc.summary}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {businessDetail.featuredProjects?.length ? (
              <div className="space-y-6">
                <div className="flex items-end justify-between">
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Division Portfolio
                  </h2>
                  <Link
                    to={`/projects?company=${businessDetail.slug}`}
                    className="text-xs font-semibold tracking-[0.14em] text-[#253B55] uppercase hover:underline"
                  >
                    Filter All &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {businessDetail.featuredProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/projects/${proj.slug}`}
                      className="group overflow-hidden rounded-2xl border border-[#E5E3DC] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#253B55]/35 hover:shadow-lg"
                    >
                      <ArchitecturalMediaFrame
                        media={proj.coverMedia}
                        title={proj.title}
                        subtitle={proj.location}
                        badge={proj.projectState}
                        aspect="h-[210px] sm:h-[230px]"
                      />
                      <div className="p-5">
                        <h3 className="font-heading text-base font-bold text-[#17191D] transition-colors group-hover:text-[#253B55]">
                          {proj.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#5B6470]">{proj.location}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Our Group Companies | RDS Group Ecosystem"
        description="Explore all four specialist businesses under RDS Group: RDS Building Constructors, RDS Roofing, RDS Heavy Solutions, and Avelora Interior Solutions."
        path="/our-group"
      />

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
            <span>RDS Group of Companies</span>
          </div>
          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Four Specialist Businesses. One Integrated Group.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            Each division brings dedicated technical mastery and operational leadership while
            sharing RDS Group&apos;s commitment to engineering quality and client trust.
          </p>
        </div>
      </section>

      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-8">
          {companies.map((unit, idx) => {
            const isAvelora = unit.slug === 'avelora';
            return (
              <div
                key={unit.slug}
                className={`grid grid-cols-1 overflow-hidden rounded-3xl border shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] transition-all duration-300 hover:shadow-[0_24px_56px_-22px_rgba(23,25,29,0.2)] lg:grid-cols-12 ${
                  isAvelora
                    ? 'border-[#D8CEC0] bg-[#F7F3EC]'
                    : 'border-[#E5E3DC] bg-white'
                }`}
              >
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                  <div className="space-y-4">
                    <span
                      className={`tabular-nums-engineering text-xs font-semibold tracking-[0.18em] uppercase ${
                        isAvelora ? 'text-[#7D5E22]' : 'text-[#8C6D14]'
                      }`}
                    >
                      0{idx + 1} · {isAvelora ? 'Interior Architecture Division' : 'Engineering Division'}
                    </span>
                    <h2
                      className={`font-heading text-3xl font-bold tracking-tight ${
                        isAvelora ? 'text-[#261E19]' : 'text-[#17191D]'
                      }`}
                    >
                      {unit.name}
                    </h2>
                    <p
                      className={`text-base leading-relaxed ${
                        isAvelora ? 'text-[#3C312A]' : 'text-[#4C5562]'
                      }`}
                    >
                      {unit.shortDescription}
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      to={`/businesses/${unit.slug}`}
                      className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-heading text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 ${
                        isAvelora
                          ? 'bg-[#6E4F3A] hover:bg-[#583E2C]'
                          : 'bg-[#253B55] hover:bg-[#1D2F45]'
                      }`}
                    >
                      <span>{isAvelora ? 'Explore Avelora Studio' : 'Explore Business Unit'}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <ArchitecturalMediaFrame
                    media={unit.heroMedia}
                    variant={isAvelora ? 'avelora' : 'rds'}
                    title={unit.name}
                    subtitle={unit.tagline}
                    badge={isAvelora ? 'Interior Design' : 'RDS Engineering'}
                    aspect="h-[260px] sm:h-[310px] lg:h-[340px]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
