import { Link } from 'react-router-dom';
import { Building2, FileDown, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteSettings } from '../../lib/queries.js';
import BrandLogo from '../ui/BrandLogo.jsx';

export default function SiteFooter({ isAvelora = false }) {
  const { data: settings } = useSiteSettings();
  const contact = settings?.globalContact || {};

  return (
    <footer
      className={`border-t text-sm ${
        isAvelora
          ? 'border-[#463A32] bg-[#261E19] text-[#C9BFB3]'
          : 'border-[#2E343E] bg-[#17191D] text-[#A7ADB4]'
      }`}
    >
      <div className="container-architectural py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Overview */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo brand={isAvelora ? 'avelora' : 'rds'} light />
            <p className="max-w-sm text-sm leading-relaxed">
              {isAvelora
                ? 'Avelora Interior Solutions is the dedicated luxury residential and commercial interior architecture and bespoke furniture division of RDS Group.'
                : 'RDS Group of Companies delivers customised structural steel, pre-engineered steel buildings, industrial roofing, heavy lifting logistics, and turnkey interior solutions across Sri Lanka.'}
            </p>
            <div className="border-t border-white/10 pt-4 text-xs">
              <p className="text-white/90">RDS Building Constructors</p>
              <p className="mt-1">Werahera, Boralesgamuwa · Thalagala, Sri Lanka</p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
              Corporate
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/about', label: 'About Us' },
                { to: '/about/leadership', label: 'Leadership' },
                { to: '/projects', label: 'Projects' },
                { to: '/our-process', label: 'Our Process' },
                
                { to: '/careers', label: 'Careers' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={
                    isAvelora
                      ? '/downloads/avelora-interior-solutions-profile.pdf'
                      : '/downloads/rds-group-company-profile.pdf'
                  }
                  download={
                    isAvelora
                      ? 'Avelora-Interior-Solutions-Profile.pdf'
                      : 'RDS-Group-Company-Profile.pdf'
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/90 transition hover:text-[#D4AF37]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{isAvelora ? 'Avelora Profile (PDF)' : 'Company Profile (PDF)'}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Group Businesses & Pillars */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
              Group &amp; Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/businesses/rds-building-constructors" className="transition hover:text-white">
                  RDS Building Constructors
                </Link>
              </li>
              <li>
                <Link to="/businesses/rds-roofing" className="transition hover:text-white">
                  RDS Roofing
                </Link>
              </li>
              <li>
                <Link to="/businesses/rds-heavy-solutions" className="transition hover:text-white">
                  RDS Heavy Solutions
                </Link>
              </li>
              <li>
                <Link to="/businesses/avelora" className="transition hover:text-white">
                  Avelora Interior Solutions
                </Link>
              </li>
              <li className="pt-2">
                <Link to="/services/pre-engineered-steel-buildings" className="transition hover:text-white">
                  Pre-Engineered Steel Buildings
                </Link>
              </li>
              <li>
                <Link to="/services/structural-steel-fabrication" className="transition hover:text-white">
                  Structural Steel Fabrication
                </Link>
              </li>
              <li>
                <Link to="/services/civil-and-turnkey-construction" className="transition hover:text-white">
                  Civil &amp; Turnkey Construction
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
              Contact &amp; Workshop
            </h3>
            <ul className="space-y-3.5 text-xs leading-relaxed">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  <strong className="block text-white">Registered Office</strong>
                  {(
                    contact.registeredOffice ||
                    'No. 494/1/D, 10th Mile Post Road, Werahera, Boralesgamuwa, Sri Lanka'
                  ).replace(/Sri Lanka/g, 'Sri\u00A0Lanka')}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  <strong className="block text-white">14,000 sq.ft Fabrication Workshop</strong>
                  {(
                    contact.workshopAddress ||
                    'No. 245, Moragahahena Gonapola Road, Thalagala, Sri Lanka'
                  ).replace(/Sri Lanka/g, 'Sri\u00A0Lanka')}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`tel:${contact.phoneE164 || '+94772177729'}`}
                  className="text-white transition hover:text-[#D4AF37]"
                >
                  {isAvelora
                    ? contact.aveloraPhone || '071 9843413 / 077 2177729'
                    : contact.phone || '077 2177729'}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`mailto:${
                    isAvelora
                      ? contact.aveloraEmail || 'rdsyashodha@gmail.com'
                      : contact.email || 'rdsconstructionpvt@gmail.com'
                  }`}
                  className="text-white transition hover:text-[#D4AF37]"
                >
                  {isAvelora
                    ? contact.aveloraEmail || 'rdsyashodha@gmail.com'
                    : contact.email || 'rdsconstructionpvt@gmail.com'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-architectural flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} RDS Group of Companies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="transition hover:text-white">
              Request Proposal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
