import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Form, Input, message, Modal, Select, Space, Switch, Table, Tag, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { CONTENT_STATUS_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export function AdminInsightsPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: res, isLoading } = useQuery({
    queryKey: ['admin', 'insights'],
    queryFn: async () => (await apiClient.get('/insights?includeAll=true&limit=50')).data,
  });

  const { data: companies = [] } = useQuery({
    queryKey: ['admin', 'companies-ins'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: (values) =>
      editing ? apiClient.put(`/insights/${editing._id}`, values) : apiClient.post('/insights', values),
    onSuccess: () => {
      message.success('Insight saved.');
      setOpen(false);
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'insights'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Insights &amp; Technical Articles</Typography.Title>}
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setOpen(true);
          }}
        >
          New Article
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={res?.data || []}
        columns={[
          { title: 'Title', dataIndex: 'title' },
          { title: 'Category', dataIndex: 'category' },
          { title: 'Status', dataIndex: 'status', render: (v) => <Tag>{v}</Tag> },
          {
            title: 'Action',
            render: (_, r) => (
              <Button
                size="small"
                onClick={() => {
                  setEditing(r);
                  form.setFieldsValue({ ...r, companyId: r.companyId?._id || r.companyId });
                  setOpen(true);
                }}
              >
                Edit
              </Button>
            ),
          },
        ]}
      />

      <Modal
        title={editing ? 'Edit Article' : 'New Engineering Insight'}
        open={open}
        width={760}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => saveMutation.mutate(v)}>
          <Form.Item name="companyId" label="Business Unit" rules={[{ required: true }]}>
            <Select options={companies.map((c) => ({ label: c.name, value: c._id }))} />
          </Form.Item>
          <Form.Item name="title" label="Article Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category" rules={[{ required: true }]}>
            <Input placeholder="Structural Engineering" />
          </Form.Item>
          <Form.Item name="excerpt" label="Excerpt" rules={[{ required: true }]}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="content" label="Body Content" rules={[{ required: true }]}>
            <Input.TextArea rows={6} />
          </Form.Item>
          <Form.Item name="status" label="Status" initialValue="draft">
            <Select options={CONTENT_STATUS_LIST.map((s) => ({ label: s, value: s }))} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export function AdminTeamPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: team = [], isLoading } = useQuery({
    queryKey: ['admin', 'team'],
    queryFn: async () => (await apiClient.get('/team?includeAll=true')).data?.data || [],
  });

  const { data: companies = [] } = useQuery({
    queryKey: ['admin', 'companies-team'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: (values) =>
      editing ? apiClient.put(`/team/${editing._id}`, values) : apiClient.post('/team', values),
    onSuccess: () => {
      message.success('Team profile saved.');
      setOpen(false);
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'team'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Leadership &amp; Team Management</Typography.Title>}
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditing(null);
            form.resetFields();
            setOpen(true);
          }}
        >
          Add Member
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={team}
        columns={[
          { title: 'Name', dataIndex: 'name' },
          { title: 'Role', dataIndex: 'role' },
          { title: 'Leadership', dataIndex: 'isLeadership', render: (v) => (v ? <Tag color="gold">Yes</Tag> : 'No') },
          {
            title: 'Action',
            render: (_, r) => (
              <Button
                size="small"
                onClick={() => {
                  setEditing(r);
                  form.setFieldsValue({ ...r, companyId: r.companyId?._id || r.companyId });
                  setOpen(true);
                }}
              >
                Edit
              </Button>
            ),
          },
        ]}
      />

      <Modal
        title={editing ? `Edit ${editing.name}` : 'Add Team Member'}
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => saveMutation.mutate(v)}>
          <Form.Item name="companyId" label="Business Unit" rules={[{ required: true }]}>
            <Select options={companies.map((c) => ({ label: c.name, value: c._id }))} />
          </Form.Item>
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="role" label="Title / Role" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="bio" label="Biography">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="messageQuote" label="Leadership Message Quote">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="isLeadership" label="Executive Leadership" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export function AdminTestimonialsPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['admin', 'testimonials'],
    queryFn: async () => (await apiClient.get('/testimonials?includeAll=true')).data?.data || [],
  });

  const { data: companies = [] } = useQuery({
    queryKey: ['admin', 'companies-test'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const createMutation = useMutation({
    mutationFn: (values) => apiClient.post('/testimonials', values),
    onSuccess: () => {
      message.success('Verified testimonial saved.');
      setOpen(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['admin', 'testimonials'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, approvedForPublic }) =>
      apiClient.put(`/testimonials/${id}`, {
        approvedForPublic,
        verified: approvedForPublic,
        status: approvedForPublic ? 'published' : 'draft',
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'testimonials'] }),
  });

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Verified Client Testimonials</Typography.Title>}
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
          Add Verified Endorsement
        </Button>
      }
    >
      <Typography.Paragraph type="secondary">
        Only explicitly verified and approved testimonials are published on the public site. Never
        enter fabricated client reviews.
      </Typography.Paragraph>
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={items}
        columns={[
          { title: 'Client Organization', dataIndex: 'clientOrganization' },
          { title: 'Author', dataIndex: 'authorName' },
          { title: 'Quote', dataIndex: 'quote', ellipsis: true },
          {
            title: 'Publicly Approved',
            render: (_, r) => (
              <Switch
                checked={Boolean(r.approvedForPublic)}
                onChange={(checked) =>
                  toggleMutation.mutate({ id: r._id, approvedForPublic: checked })
                }
              />
            ),
          },
        ]}
      />

      <Modal
        title="Add Verified Client Testimonial"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={createMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => createMutation.mutate(v)}>
          <Form.Item name="companyId" label="Business Unit" rules={[{ required: true }]}>
            <Select options={companies.map((c) => ({ label: c.name, value: c._id }))} />
          </Form.Item>
          <Form.Item name="clientOrganization" label="Client Organization" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="authorName" label="Signatory Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="authorTitle" label="Signatory Title">
            <Input />
          </Form.Item>
          <Form.Item name="quote" label="Verified Endorsement Quote" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Space>
            <Form.Item name="verified" label="Verified Written Approval" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item name="approvedForPublic" label="Publish Publicly" valuePropName="checked">
              <Switch />
            </Form.Item>
          </Space>
        </Form>
      </Modal>
    </Card>
  );
}
