import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo.jsx';

const CORE_PILLAR_LINKS = [
  { to: '/core-pillars/pre-engineered-steel-buildings', label: 'Pre-Engineered Steel Buildings' },
  { to: '/core-pillars/structural-steel-fabrication', label: 'Structural Steel Fabrication' },
  { to: '/core-pillars/roofing-and-wall-cladding', label: 'Roofing & Wall Cladding' },
  { to: '/core-pillars/mezzanine-floors-and-staircases', label: 'Mezzanine Floors & Staircases' },
  { to: '/core-pillars/civil-and-turnkey-construction', label: 'Civil & Turnkey Construction' },
  { to: '/core-pillars/crane-erection-and-logistics', label: 'Crane, Erection & Logistics' },
  { to: '/businesses/avelora', label: 'Avelora Interior Solutions' },
];

const GROUP_LINKS = [
  {
    to: '/businesses/rds-building-constructors',
    label: 'RDS Building Constructors',
    sub: 'Structural steel & civil construction',
  },
  {
    to: '/businesses/rds-roofing',
    label: 'RDS Roofing',
    sub: 'Roofing, cladding & accessories',
  },
  {
    to: '/businesses/rds-heavy-solutions',
    label: 'RDS Heavy Solutions',
    sub: 'Heavy lifting, transport & erection',
  },
  {
    to: '/businesses/avelora',
    label: 'Avelora Interior Solutions',
    sub: 'Dedicated luxury interior architecture & furniture',
  },
];

export default function SiteHeader({ isAvelora = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();
  const mobileOpen = mobileOpenPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCorePillarsActive = location.pathname.startsWith('/core-pillars');
  const isGroupActive =
    location.pathname === '/our-group' || location.pathname.startsWith('/businesses/');

  const navLinkClass = ({ isActive }) =>
    `relative py-1.5 text-sm transition-colors ${
      isActive
        ? 'font-semibold text-[#17191D] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-[#D4AF37]'
        : 'font-medium text-[#3E4652] hover:text-[#17191D]'
    }`;

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`pointer-events-auto mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-6 rounded-2xl border px-4 backdrop-blur-md transition-all duration-300 sm:px-6 ${
          isAvelora
            ? 'border-[#D8CEC0] bg-[#FCFBF8]/96 text-[#261E19]'
            : 'border-[#E6E5E0]/90 bg-white/96 text-[#17191D]'
        } ${
          scrolled
            ? 'shadow-[0_14px_40px_-10px_rgba(23,25,29,0.22)]'
            : 'shadow-[0_10px_30px_-10px_rgba(23,25,29,0.16)]'
        }`}
      >
        <Link to={isAvelora ? '/businesses/avelora' : '/'} className="focus-ring-brand shrink-0">
          <BrandLogo brand={isAvelora ? 'avelora' : 'rds'} light={false} />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          {/* Core Pillars Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('core-pillars')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/core-pillars"
              className={`relative inline-flex items-center gap-1 py-1.5 text-sm transition-colors ${
                isCorePillarsActive
                  ? 'font-semibold text-[#17191D] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-[#D4AF37]'
                  : 'font-medium text-[#3E4652] hover:text-[#17191D]'
              }`}
            >
              <span>Core Pillars</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </Link>
            {openMenu === 'core-pillars' ? (
              <div className="absolute top-full left-0 pt-3">
                <div className="w-80 rounded-xl border border-[#E6E5E0] bg-white p-2.5 shadow-[0_20px_50px_-14px_rgba(23,25,29,0.22)]">
                  <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    Seven Core Pillars
                  </p>
                  <ul className="space-y-0.5">
                    {CORE_PILLAR_LINKS.map((item, idx) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-[#17191D] transition hover:bg-[#F4F3EF] hover:text-[#253B55]"
                        >
                          <span className="tabular-nums-engineering text-[10px] font-semibold text-[#8C6D14]">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>

          {/* Group Companies Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('group')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              to="/our-group"
              className={`relative inline-flex items-center gap-1 py-1.5 text-sm transition-colors ${
                isGroupActive
                  ? 'font-semibold text-[#17191D] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-[#D4AF37]'
                  : 'font-medium text-[#3E4652] hover:text-[#17191D]'
              }`}
            >
              <span>Our Group</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-75" />
            </Link>
            {openMenu === 'group' ? (
              <div className="absolute top-full right-0 pt-3">
                <div className="w-96 rounded-xl border border-[#E6E5E0] bg-white p-2.5 shadow-[0_20px_50px_-14px_rgba(23,25,29,0.22)]">
                  <p className="px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-[#8C6D14] uppercase">
                    RDS Group Business Units
                  </p>
                  <ul className="space-y-1">
                    {GROUP_LINKS.map((unit) => (
                      <li key={unit.to}>
                        <Link
                          to={unit.to}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-lg px-3.5 py-2.5 transition hover:bg-[#F4F3EF]"
                        >
                          <p className="text-xs font-semibold text-[#17191D]">{unit.label}</p>
                          <p className="mt-0.5 text-[11px] text-[#5B6470]">{unit.sub}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/our-process" className={navLinkClass}>
            Process
          </NavLink>
        </nav>

        {/* Right Primary Button */}
        <div className="hidden items-center lg:flex">
          <Link
            to="/contact"
            className={`focus-ring-brand inline-flex items-center justify-center rounded-xl px-6 py-2.5 text-sm font-semibold transition ${
              isAvelora
                ? 'bg-[#B8924A] text-[#261E19] hover:bg-[#CDA75E]'
                : 'bg-[#D4AF37] text-[#17191D] hover:bg-[#C49E29]'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() =>
            setMobileOpenPath((prev) => (prev === location.pathname ? null : location.pathname))
          }
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="focus-ring-brand inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDDBD4] text-[#17191D] transition hover:bg-[#F4F3EF] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="pointer-events-auto mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-[1380px] overflow-y-auto rounded-2xl border border-[#E6E5E0] bg-white px-6 py-5 shadow-2xl lg:hidden">
          <div className="space-y-3">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About RDS Group' },
              { to: '/core-pillars', label: 'Core Pillars' },
              { to: '/projects', label: 'Project Portfolio' },
              { to: '/our-process', label: '8-Stage Delivery Process' },
              { to: '/our-group', label: 'Group Companies' },
              { to: '/businesses/avelora', label: 'Avelora Interior Solutions' },
              { to: '/careers', label: 'Careers' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block border-b border-[#ECEBE6] pb-3 text-sm font-medium text-[#17191D] transition hover:text-[#253B55]"
              >
                {item.label}
              </Link>
            ))}

            <div className="flex items-center justify-between gap-4 pt-2">
              <a
                href="tel:+94772177729"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#253B55]"
              >
                <Phone className="h-4 w-4 text-[#8C6D14]" />
                <span>077 2177729</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#D4AF37] px-5 py-2 text-xs font-semibold text-[#17191D]"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
