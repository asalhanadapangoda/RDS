import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import SeoHead from '../../components/seo/SeoHead.jsx';
import { extractApiError } from '../../lib/apiClient.js';
import { useAdminAuth } from '../useAdminAuth.js';

export default function AdminLoginPage() {
  const { user, login } = useAdminAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const onFinish = async (values) => {
    setError('');
    setSubmitting(true);
    try {
      await login(values);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(extractApiError(err, 'Invalid credentials. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-architectural-grid-dark flex min-h-screen items-center justify-center bg-[#17191D] p-4">
      <SeoHead title="Admin Sign In | RDS Group CMS" path="/admin/login" noIndex />
      <Card style={{ width: '100%', maxWidth: 420 }} bordered={false}>
        <div className="mb-6 space-y-1 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6D14] uppercase">
            RDS Group Digital Platform
          </p>
          <Typography.Title level={3} style={{ margin: 0 }}>
            Admin CMS Sign In
          </Typography.Title>
          <Typography.Text type="secondary">
            Protected by HTTP-only JWT cookies &amp; role-based access control
          </Typography.Text>
        </div>

        {error ? <Alert type="error" message={error} showIcon className="mb-4" /> : null}

        <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item
            name="email"
            label="Work Email"
            rules={[
              { required: true, message: 'Enter your admin email' },
              { type: 'email', message: 'Enter a valid email address' },
            ]}
          >
            <Input prefix={<MailOutlined />} size="large" placeholder="admin@rdsgroup.lk" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Enter your password' }]}
          >
            <Input.Password prefix={<LockOutlined />} size="large" placeholder="••••••••••" />
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={submitting} size="large" block>
            Sign In to CMS
          </Button>
        </Form>

        <div className="mt-5 text-center">
          <Link to="/" className="text-xs text-[#5B6470] hover:text-[#253B55]">
            &larr; Return to Public Website
          </Link>
        </div>
      </Card>
    </div>
  );
}
