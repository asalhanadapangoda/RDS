import { useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button, Layout, Menu, Spin, Tag, Typography } from 'antd';
import {
  AuditOutlined,
  BankOutlined,
  BuildOutlined,
  CommentOutlined,
  DashboardOutlined,
  GlobalOutlined,
  HomeOutlined,
  InboxOutlined,
  LogoutOutlined,
  PictureOutlined,
  ProjectOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import SeoHead from '../components/seo/SeoHead.jsx';
import { useAdminAuth } from './useAdminAuth.js';

const { Header, Sider, Content } = Layout;

const NAV_ITEMS = [
  { key: '/admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard', perm: 'dashboard:read' },
  { key: '/admin/projects', icon: <ProjectOutlined />, label: 'Projects', perm: 'projects:read' },
  { key: '/admin/avelora-projects', icon: <HomeOutlined />, label: 'Avelora Projects', perm: 'projects:read' },
  { key: '/admin/enquiries', icon: <InboxOutlined />, label: 'Enquiries', perm: 'enquiries:read' },
  { key: '/admin/media', icon: <PictureOutlined />, label: 'Media Library', perm: 'media:read' },
  { key: '/admin/companies', icon: <BankOutlined />, label: 'Companies', perm: 'companies:read' },
  { key: '/admin/services', icon: <BuildOutlined />, label: 'Services', perm: 'services:read' },
  { key: '/admin/team', icon: <TeamOutlined />, label: 'Team', perm: 'team:read' },
  { key: '/admin/testimonials', icon: <CommentOutlined />, label: 'Testimonials', perm: 'testimonials:read' },
  { key: '/admin/seo', icon: <GlobalOutlined />, label: 'SEO & AEO', perm: 'seo:read' },
  { key: '/admin/settings', icon: <SettingOutlined />, label: 'Settings', perm: 'settings:read' },
  { key: '/admin/users', icon: <UserOutlined />, label: 'Users & RBAC', perm: 'users:write' },
  { key: '/admin/audit-logs', icon: <AuditOutlined />, label: 'Audit Logs', perm: 'audit:read' },
];

export default function AdminShell() {
  const { user, loading, logout, can } = useAdminAuth();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F3EF]">
        <Spin size="large" tip="Verifying admin session..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const visibleItems = NAV_ITEMS.filter((item) => can(item.perm)).map((item) => ({
    key: item.key,
    icon: item.icon,
    label: item.label,
  }));

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <SeoHead title="RDS Group Admin CMS" path={location.pathname} noIndex />
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        width={240}
      >
        <div className="flex h-16 items-center justify-center border-b border-[#2E343E] px-4">
          <Link to="/admin/dashboard" className="font-heading text-sm font-bold tracking-[0.18em] text-white uppercase">
            {collapsed ? 'RDS' : 'RDS GROUP CMS'}
          </Link>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={visibleItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>

      <Layout>
        <Header className="flex items-center justify-between border-b border-[#DDDBD4] px-6">
          <div className="flex items-center gap-3">
            <Typography.Text strong>{user.name}</Typography.Text>
            <Tag color="geekblue">{user.role}</Tag>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold tracking-wide text-[#253B55] uppercase hover:underline"
            >
              View Live Site &rarr;
            </Link>
            <Button icon={<LogoutOutlined />} onClick={handleLogout} size="small">
              Sign Out
            </Button>
          </div>
        </Header>

        <Content className="p-6">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
