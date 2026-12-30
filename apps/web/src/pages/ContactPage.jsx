import { ArrowUpRight, Building2, Mail, MapPin, Phone } from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@rds/shared';
import EnquiryForm from '../components/forms/EnquiryForm.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import { useSiteSettings } from '../lib/queries.js';

export default function ContactPage() {
  const { data: settings } = useSiteSettings();
  const contact = settings?.globalContact || {};

  const officeAddress = (
    contact.registeredOffice ||
    'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka'
  ).replace(/Sri Lanka/g, 'Sri\u00A0Lanka');
  const workshopAddress = (
    contact.workshopAddress || 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka'
  ).replace(/Sri Lanka/g, 'Sri\u00A0Lanka');
  const phone = contact.phone || '077 2177729';
  const phoneE164 = contact.phoneE164 || '+94772177729';
  const email = contact.email || 'rdsconstructionpvt@gmail.com';
  const aveloraPhone = contact.aveloraPhone || '071 9843413 / 077 2177729';
  const aveloraEmail = contact.aveloraEmail || 'rdsyashodha@gmail.com';

  return (
    <>
      <SeoHead
        title="Contact Us & Request a Proposal | RDS Group"
        description="Contact RDS Group of Companies for pre-engineered steel buildings, structural steel fabrication, industrial roofing, heavy lifting logistics, or Avelora interior design consultations."
        path="/contact"
        jsonLd={buildBreadcrumbJsonLd(SITE_URL, [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      {/* Contact Hero */}
      <section className="bg-architectural-grid-dark bg-[#17191D] py-20 text-white">
        <div className="container-architectural space-y-5">
          <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
            <span className="h-[1px] w-8 bg-[#D4AF37]" />
            <span>Contact RDS Group</span>
          </div>
          <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Discuss Your Engineering or Interior Project
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#A7ADB4] sm:text-lg">
            Reach our engineering estimators directly or submit your project brief with drawings and
            BOQs. Every enquiry is routed to the appropriate RDS Group specialist division.
          </p>
        </div>
      </section>

      {/* Quick Contact Channels Strip */}
      <section className="border-b border-[#E4E7EE] bg-[#F4F3EF] py-12">
        <div className="container-architectural grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: `tel:${phoneE164}`,
              icon: Phone,
              label: 'Direct Hotline',
              value: phone,
              valueClass: 'tabular-nums-engineering font-heading text-lg font-bold text-[#17191D]',
              external: false,
            },
            {
              href: `mailto:${email}`,
              icon: Mail,
              label: 'Engineering Desk',
              value: email,
              valueClass: 'truncate font-heading text-sm font-bold text-[#17191D]',
              external: false,
            },
            {
              href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(officeAddress)}`,
              icon: MapPin,
              label: 'Registered Office',
              value: 'Werahera, Boralesgamuwa, Sri Lanka',
              valueClass: 'text-sm leading-snug font-semibold text-[#17191D]',
              external: true,
            },
            {
              href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(workshopAddress)}`,
              icon: Building2,
              label: 'Workshop',
              value: 'Thalagala, Sri Lanka',
              valueClass: 'text-sm leading-snug font-semibold text-[#17191D]',
              external: true,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE4F2] bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF3FB] p-6 shadow-[0_14px_34px_-18px_rgba(23,25,29,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#253B55]/35 hover:shadow-[0_22px_46px_-18px_rgba(23,25,29,0.22)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55] transition-colors duration-300 group-hover:bg-[#253B55] group-hover:text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE4F2] bg-white text-[#7E8899] transition-all duration-300 group-hover:border-[#253B55] group-hover:text-[#253B55]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div className="mt-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                    {item.label}
                  </p>
                  <p className={`mt-1.5 ${item.valueClass}`}>{item.value}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Main Enquiry Form + Detailed Offices */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <EnquiryForm sourcePage="/contact" />
          </div>

          <aside className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1C212A] to-[#253B55]/70 p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)] sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                RDS Building Constructors
              </p>
              <ul className="mt-6 space-y-5 text-sm text-[#D0D5DC]">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4AF37]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-white">Registered Office</strong>
                    {officeAddress}
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4AF37]">
                    <Building2 className="h-4 w-4" />
                  </span>
                  <span>
                    <strong className="block text-white">Workshop</strong>
                    {workshopAddress}
                  </span>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4AF37]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:${phoneE164}`}
                    className="font-semibold text-white transition hover:text-[#D4AF37]"
                  >
                    {phone}
                  </a>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4AF37]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold text-white transition hover:text-[#D4AF37]"
                  >
                    {email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Dedicated Avelora Interior Studio Contact Card */}
            <div className="rounded-3xl border border-[#D8CEC0] bg-gradient-to-br from-[#FCFBF8] via-[#F7F3EC] to-[#EFE8DC] p-8 shadow-[0_18px_46px_-22px_rgba(38,30,25,0.16)]">
              <div className="mb-4 inline-flex items-center">
                <img
                  src="/media/logos/avelora-logo.png"
                  alt="Avelora Interior Solutions"
                  width={108}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#7D5E22] uppercase">
                Interior Design &amp; Custom Furniture Desk
              </p>
              <p className="mt-2 text-sm text-[#3C312A]">
                For residential, office, hospitality interiors, 3D visualization, and custom
                furniture enquiries:
              </p>
              <div className="mt-5 space-y-2.5 text-sm font-medium text-[#261E19]">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#7D5E22]" />
                  <span>{aveloraPhone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#7D5E22]" />
                  <a href={`mailto:${aveloraEmail}`} className="underline hover:text-[#6E4F3A]">
                    {aveloraEmail}
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
