import { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildBreadcrumbJsonLd } from '@rds/shared';
import EnquiryForm from '../components/forms/EnquiryForm.jsx';
import ScrollReveal from '../components/motion/ScrollReveal.jsx';
import SeoHead from '../components/seo/SeoHead.jsx';
import { SITE_URL } from '../components/seo/headContext.js';
import { useSiteSettings } from '../lib/queries.js';

export default function ContactPage() {
  const { data: settings } = useSiteSettings();
  const contact = settings?.globalContact || {};
  const [activeMapKey, setActiveMapKey] = useState('office');

  const rawOfficeAddress =
    contact.registeredOffice ||
    'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka';
  const rawWorkshopAddress =
    contact.workshopAddress || 'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka';

  const officeAddress = rawOfficeAddress.replace(/Sri Lanka/g, 'Sri\u00A0Lanka');
  const workshopAddress = rawWorkshopAddress.replace(/Sri Lanka/g, 'Sri\u00A0Lanka');

  const phone = contact.phone || '077 2177729';
  const phoneE164 = contact.phoneE164 || '+94772177729';
  const whatsappDigits = phoneE164.replace(/[^\d]/g, '');
  const email = contact.email || 'rdsconstructionpvt@gmail.com';
  const aveloraPhone = contact.aveloraPhone || '071 9843413 / 077 2177729';
  const aveloraEmail = contact.aveloraEmail || 'rdsyashodha@gmail.com';

  const WORKSHOP_MAP_URL = 'https://maps.app.goo.gl/oLX9RGKZEDoiXmwa7';

  const mapLocations = {
    office: {
      key: 'office',
      badge: 'Corporate Headquarters',
      title: 'Registered Office — Werahera',
      address: officeAddress,
      rawAddress: rawOfficeAddress,
      mapQuery: 'Werahera, Boralesgamuwa, Sri Lanka',
      externalUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawOfficeAddress)}`,
    },
    workshop: {
      key: 'workshop',
      badge: '14,000 sq.ft Plant',
      title: 'Fabrication Workshop — Thalagala',
      address: workshopAddress,
      rawAddress: rawWorkshopAddress,
      mapQuery: 'RDS Building Constructors, Moragahahena Gonapola Road, Thalagala, Sri Lanka',
      externalUrl: WORKSHOP_MAP_URL,
    },
  };

  const activeLocation = mapLocations[activeMapKey];

  return (
    <>
      <SeoHead
        title="Contact Us | RDS Group"
        description="Contact RDS Group and RDS Building Constructors for structural steel buildings, warehousing, civil construction, roofing, heavy erection, or Avelora interior design."
        path="/contact"
        jsonLd={buildBreadcrumbJsonLd(SITE_URL, [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      {/* Full-Window Architectural Studio Hero */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#17191D] pt-28 pb-16 text-white">
        <img
          src="/media/heroes/contact-hero.jpg"
          alt="RDS Group architectural engineering consultation studio"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#17191D]/95 via-[#17191D]/75 to-[#17191D]/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17191D]/80 via-transparent to-[#17191D]/35"
        />

        <div className="container-architectural relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span>Contact RDS Group</span>
          </div>

          <h1 className="max-w-3xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Discuss Your Next Engineering or Interior Project
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#B9C0C9] sm:text-lg">
            Reach our engineering estimators directly or submit your project brief with drawings and
            BOQs. Every enquiry is routed to the right RDS Group specialist division.
          </p>

          {/* Direct Quick-Action Pills */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${phoneE164}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-heading text-sm font-semibold text-[#17191D] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#C39F2D]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums-engineering">Call {phone}</span>
            </a>
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 font-heading text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#17191D]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Direct</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 font-heading text-sm font-semibold text-[#D8DEE6] backdrop-blur-md transition hover:border-white/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#D4AF37]" />
              <span>{email}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quick Contact Channels Strip */}
      <section className="border-b border-[#E5E3DC] bg-[#F4F3EF] py-12">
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
              href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawOfficeAddress)}`,
              icon: MapPin,
              label: 'Registered Office',
              value: 'Werahera, Boralesgamuwa, Sri\u00A0Lanka',
              valueClass: 'text-sm leading-snug font-semibold text-[#17191D]',
              external: true,
            },
            {
              href: WORKSHOP_MAP_URL,
              icon: Building2,
              label: 'Workshop',
              value: 'Thalagala, Sri\u00A0Lanka',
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
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E3DC] bg-white p-6 shadow-[0_14px_34px_-18px_rgba(23,25,29,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#253B55]/35 hover:shadow-[0_22px_46px_-18px_rgba(23,25,29,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#253B55]/10 text-[#253B55] transition-colors duration-300 group-hover:bg-[#253B55] group-hover:text-[#D4AF37]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E3DC] bg-[#FAF9F6] text-[#7E8899] transition-all duration-300 group-hover:border-[#253B55] group-hover:text-[#253B55]">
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

      {/* Main Enquiry Form + Direct Desks */}
      <section className="section-spacing bg-[#F4F3EF]">
        <div className="container-architectural space-y-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col lg:col-span-7">
              <EnquiryForm sourcePage="/contact" />
            </div>

            <aside className="flex flex-col justify-between gap-6 lg:col-span-5">
              {/* RDS Building Constructors Desk */}
              <div className="rounded-3xl border border-[#2E343E] bg-gradient-to-br from-[#17191D] via-[#1C212A] to-[#253B55]/75 p-8 text-white shadow-[0_24px_60px_-24px_rgba(23,25,29,0.45)] sm:p-9">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                  RDS Building Constructors
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#B9C0C9]">
                  For structural steel buildings, industrial warehouses, roofing, heavy erection,
                  and turnkey civil tenders.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#D0D5DC]">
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
                  <li className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D4AF37]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <span className="text-xs leading-relaxed text-[#CBD3DD]">
                      <strong className="block text-sm text-white">Consultation Response</strong>
                      Engineering enquiries are typically reviewed within one business day.
                    </span>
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

          {/* Interactive Locations & Embedded Google Map */}
          <ScrollReveal>
            <div className="overflow-hidden rounded-3xl border border-[#E5E3DC] bg-white p-6 shadow-[0_18px_46px_-22px_rgba(23,25,29,0.14)] sm:p-8">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#ECEBE6] pb-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F3EF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#8C6D14] uppercase">
                    Visit Our Locations
                  </span>
                  <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-tight text-[#17191D]">
                    Corporate Office &amp; Fabrication Plant
                  </h2>
                </div>

                {/* Location Toggle Pills */}
                <div className="flex flex-wrap gap-2">
                  {Object.values(mapLocations).map((loc) => {
                    const isActive = activeMapKey === loc.key;
                    return (
                      <button
                        key={loc.key}
                        type="button"
                        onClick={() => setActiveMapKey(loc.key)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[#253B55] text-white shadow-sm'
                            : 'border border-[#E5E3DC] bg-[#FAF9F6] text-[#3E4652] hover:border-[#253B55]/40 hover:text-[#17191D]'
                        }`}
                      >
                        {loc.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Embedded Map */}
                <div className="overflow-hidden rounded-2xl border border-[#E5E3DC] bg-[#F4F3EF] lg:col-span-8">
                  <iframe
                    title={activeLocation.title}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[320px] w-full border-0 sm:h-[380px]"
                  />
                </div>

                {/* Selected Location Details Panel */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#ECEAE4] bg-[#FAF9F6] p-6 lg:col-span-4">
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#8C6D14] uppercase shadow-2xs">
                      {activeLocation.badge}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#17191D]">
                      {activeLocation.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4C5562]">
                      {activeLocation.address}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-[#E5E3DC] pt-5">
                    <a
                      href={activeLocation.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#253B55] px-5 py-3 font-heading text-sm font-semibold text-white transition hover:bg-[#1B2D42]"
                    >
                      <Navigation className="h-4 w-4 text-[#D4AF37]" />
                      <span>Open in Google Maps</span>
                    </a>
                    <a
                      href={`tel:${phoneE164}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E3DC] bg-white px-5 py-3 font-heading text-sm font-semibold text-[#17191D] transition hover:border-[#253B55]"
                    >
                      <Phone className="h-4 w-4 text-[#253B55]" />
                      <span className="tabular-nums-engineering">{phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
