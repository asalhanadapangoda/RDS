import { Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { ADMIN_ANTD_THEME } from '@rds/standards/tokens';
import { AdminAuthProvider } from './AdminAuthContext.jsx';
import AdminShell from './AdminShell.jsx';
import {
  AdminCompaniesPage,
  AdminServicesPage,
} from './pages/AdminCompaniesAndServicesPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import {
  AdminTeamPage,
  AdminTestimonialsPage,
} from './pages/AdminEditorialPage.jsx';
import AdminEnquiriesPage from './pages/AdminEnquiriesPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminMediaPage from './pages/AdminMediaPage.jsx';
import AdminProjectsPage from './pages/AdminProjectsPage.jsx';
import {
  AdminAuditLogsPage,
  AdminSettingsPage,
  AdminUsersPage,
} from './pages/AdminSystemPage.jsx';

/**
 * Integrated Lazy-Loaded Ant Design Admin CMS (/admin/*)
 * Strictly isolated from public visitor chunks for optimal Core Web Vitals.
 */
export default function AdminRoutes() {
  return (
    <ConfigProvider theme={ADMIN_ANTD_THEME}>
      <AdminAuthProvider>
        <Routes>
          <Route path="login" element={<AdminLoginPage />} />
          <Route element={<AdminShell />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="companies" element={<AdminCompaniesPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route
              path="avelora-projects"
              element={<AdminProjectsPage divisionSlug="avelora" />}
            />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="media" element={<AdminMediaPage />} />
            <Route path="enquiries" element={<AdminEnquiriesPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="seo" element={<AdminSettingsPage mode="seo" />} />
            <Route path="settings" element={<AdminSettingsPage mode="settings" />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="audit-logs" element={<AdminAuditLogsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </AdminAuthProvider>
    </ConfigProvider>
  );
}
