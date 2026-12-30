import { useQuery } from '@tanstack/react-query';
import { Card, Col, Row, Statistic, Table, Tag, Typography } from 'antd';
import { Link } from 'react-router-dom';
import apiClient from '../../lib/apiClient.js';

export default function AdminDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: async () => {
      const res = await apiClient.get('/settings/dashboard');
      return res.data?.data;
    },
  });

  const m = data?.metrics || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>
            Executive Dashboard
          </Typography.Title>
          <Typography.Text type="secondary">
            Live overview of RDS Group &amp; Avelora CMS operations
          </Typography.Text>
        </div>
        <Link
          to="/admin/projects"
          className="rounded-[2px] bg-[#253B55] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase"
        >
          Manage Projects
        </Link>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}>
          <Card loading={isLoading}>
            <Statistic title="Published Projects" value={m.publishedProjectsCount || 0} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card loading={isLoading}>
            <Statistic title="Draft Projects" value={m.draftProjectsCount || 0} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card loading={isLoading}>
            <Statistic
              title="New Enquiries"
              value={m.newEnquiriesCount || 0}
              valueStyle={{ color: '#253B55' }}
            />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card loading={isLoading}>
            <Statistic title="Media Assets" value={m.mediaCount || 0} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={14}>
          <Card
            title="Recent Customer Enquiries"
            extra={<Link to="/admin/enquiries">View All</Link>}
          >
            <Table
              rowKey="_id"
              size="small"
              pagination={false}
              loading={isLoading}
              dataSource={data?.recentEnquiries || []}
              columns={[
                { title: 'Ref', dataIndex: 'referenceCode' },
                { title: 'Client', dataIndex: 'fullName' },
                { title: 'Division', dataIndex: 'businessUnitSlug' },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  render: (val) => <Tag color={val === 'new' ? 'blue' : 'default'}>{val}</Tag>,
                },
              ]}
            />
          </Card>
        </Col>

        <Col xs={24} lg={10}>
          <Card title="Recent Audit Activity" extra={<Link to="/admin/audit-logs">Full Log</Link>}>
            <Table
              rowKey="_id"
              size="small"
              pagination={false}
              loading={isLoading}
              dataSource={data?.recentAuditLogs || []}
              columns={[
                { title: 'Action', dataIndex: 'action', render: (v) => <Tag>{v}</Tag> },
                { title: 'Actor', dataIndex: 'actorEmail' },
                { title: 'Summary', dataIndex: 'summary', ellipsis: true },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
