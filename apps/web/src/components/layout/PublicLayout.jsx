import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteFooter from './SiteFooter.jsx';
import SiteHeader from './SiteHeader.jsx';

export default function PublicLayout() {
  const location = useLocation();
  const isAvelora = location.pathname.startsWith('/businesses/avelora');
  const hasFullBleedHero = location.pathname === '/' || location.pathname === '/contact';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div
      data-brand={isAvelora ? 'avelora' : 'rds'}
      className="flex min-h-screen flex-col bg-[var(--brand-bg-primary)] text-[var(--brand-text-body)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#17191D]"
      >
        Skip to main content
      </a>

      <SiteHeader isAvelora={isAvelora} />

      <main id="main-content" className={hasFullBleedHero ? 'flex-1' : 'flex-1 pt-24'}>
        <Outlet />
      </main>

      <SiteFooter isAvelora={isAvelora} />
    </div>
  );
}
