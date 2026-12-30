import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout.jsx';
import AboutPage from './pages/AboutPage.jsx';
import AveloraPage from './pages/AveloraPage.jsx';
import CareersPage from './pages/CareersPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import ExpertisePage from './pages/ExpertisePage.jsx';
import GroupPage from './pages/GroupPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProcessPage from './pages/ProcessPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';

// Lazy-loaded integrated Admin CMS so Ant Design never enters public page bundles
const AdminRoutes = lazy(() => import('./admin/AdminRoutes.jsx'));

function AdminLoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#17191D] text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
      Loading RDS Group CMS...
    </div>
  );
}

function LegacyServiceRedirect() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/services/${slug}` : '/services'} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Integrated Lazy-Loaded Admin CMS */}
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<AdminLoadingFallback />}>
            <AdminRoutes />
          </Suspense>
        }
      />

      {/* Public Corporate & Avelora Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />

        {/* About */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/our-story" element={<AboutPage />} />
        <Route path="/about/leadership" element={<AboutPage />} />
        <Route path="/about/vision-and-mission" element={<AboutPage />} />

        {/* Services */}
        <Route path="/services" element={<ExpertisePage />} />
        <Route path="/services/:slug" element={<ExpertisePage />} />
        <Route path="/core-pillars" element={<Navigate to="/services" replace />} />
        <Route path="/core-pillars/:slug" element={<LegacyServiceRedirect />} />
        <Route path="/expertise" element={<Navigate to="/services" replace />} />
        <Route path="/expertise/:slug" element={<LegacyServiceRedirect />} />

        {/* Projects Portfolio & Case Studies */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />

        {/* Quality & Process */}
        <Route path="/quality-safety" element={<Navigate to="/" replace />} />
        <Route path="/our-process" element={<ProcessPage />} />

        {/* Group Companies & Dedicated Avelora Studio */}
        <Route path="/our-group" element={<GroupPage />} />
        <Route path="/businesses/avelora" element={<AveloraPage />} />
        <Route path="/businesses/avelora/about" element={<AveloraPage />} />
        <Route path="/businesses/avelora/services" element={<AveloraPage />} />
        <Route path="/businesses/avelora/design-directions" element={<AveloraPage />} />
        <Route path="/businesses/avelora/projects" element={<AveloraPage />} />
        <Route path="/businesses/avelora/furniture" element={<AveloraPage />} />
        <Route path="/businesses/avelora/contact" element={<Navigate to="/contact" replace />} />
        <Route path="/businesses/:slug" element={<GroupPage />} />

        {/* Other */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
