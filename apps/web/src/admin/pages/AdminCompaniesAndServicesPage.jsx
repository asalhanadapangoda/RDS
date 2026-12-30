import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Form, Input, InputNumber, message, Modal, Select, Table, Tag, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { CONTENT_STATUS_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export function AdminCompaniesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: companies = [], isLoading } = useQuery({
    queryKey: ['admin', 'companies'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: ({ id, payload }) => apiClient.put(`/companies/${id}`, payload),
    onSuccess: () => {
      message.success('Company profile updated.');
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'companies'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card title={<Typography.Title level={4} style={{ margin: 0 }}>RDS Group Companies Management</Typography.Title>}>
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={companies}
        columns={[
          { title: 'Business Unit', dataIndex: 'name' },
          { title: 'Slug', dataIndex: 'slug' },
          {
            title: 'Theme',
            dataIndex: 'themeKey',
            render: (v) => <Tag color={v === 'avelora-luxury' ? 'gold' : 'geekblue'}>{v}</Tag>,
          },
          { title: 'Status', dataIndex: 'status', render: (v) => <Tag color="green">{v}</Tag> },
          {
            title: 'Action',
            render: (_, r) => (
              <Button
                size="small"
                onClick={() => {
                  setEditing(r);
                  form.setFieldsValue(r);
                }}
              >
                Edit Profile
              </Button>
            ),
          },
        ]}
      />

      <Modal
        title={editing ? `Edit ${editing.name}` : 'Edit Company'}
        open={Boolean(editing)}
        width={680}
        onCancel={() => setEditing(null)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => saveMutation.mutate({ id: editing._id, payload: values })}
        >
          <Form.Item name="name" label="Display Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="tagline" label="Tagline">
            <Input />
          </Form.Item>
          <Form.Item name="shortDescription" label="Short Description">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="overview" label="Full Corporate Overview">
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name={['contact', 'email']} label="Contact Email">
            <Input />
          </Form.Item>
          <Form.Item name={['contact', 'address']} label="Office / Workshop Address">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export function AdminServicesPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: services = [], isLoading } = useQuery({
    queryKey: ['admin', 'services'],
    queryFn: async () => (await apiClient.get('/services?includeAll=true')).data?.data || [],
  });

  const { data: companies = [] } = useQuery({
    queryKey: ['admin', 'companies-svc'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: (values) =>
      editing ? apiClient.put(`/services/${editing._id}`, values) : apiClient.post('/services', values),
    onSuccess: () => {
      message.success('Service saved.');
      setOpen(false);
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'services'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Services &amp; Core Engineering Pillars</Typography.Title>}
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
          Add Service
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={services}
        columns={[
          { title: 'Title', dataIndex: 'title' },
          { title: 'Business Unit', render: (_, r) => r.companyId?.name || '—' },
          { title: 'Pillar #', dataIndex: 'pillarNumber', render: (v) => v || '—' },
          { title: 'Status', dataIndex: 'status', render: (v) => <Tag>{v}</Tag> },
          {
            title: 'Action',
            render: (_, r) => (
              <Button
                size="small"
                onClick={() => {
                  setEditing(r);
                  form.setFieldsValue({
                    ...r,
                    companyId: r.companyId?._id || r.companyId,
                  });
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
        title={editing ? `Edit ${editing.title}` : 'Create Service'}
        open={open}
        width={680}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => saveMutation.mutate(v)}>
          <Form.Item name="companyId" label="Business Unit" rules={[{ required: true }]}>
            <Select options={companies.map((c) => ({ label: c.name, value: c._id }))} />
          </Form.Item>
          <Form.Item name="title" label="Service Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="slug" label="Slug" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="pillarNumber" label="Core Pillar Number (1–6 for RDS Pillars)">
            <InputNumber min={1} max={20} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="summary" label="Summary" rules={[{ required: true }]}>
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="scope" label="Technical Scope">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="status" label="Status" initialValue="published">
            <Select options={CONTENT_STATUS_LIST.map((s) => ({ label: s, value: s }))} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export function AdminFacilitiesPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: facilities = [], isLoading } = useQuery({
    queryKey: ['admin', 'facilities'],
    queryFn: async () => (await apiClient.get('/facilities?includeAll=true')).data?.data || [],
  });

  const { data: stages = [] } = useQuery({
    queryKey: ['admin', 'stages'],
    queryFn: async () => (await apiClient.get('/facilities/stages')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: ({ id, payload }) => apiClient.put(`/facilities/${id}`, payload),
    onSuccess: () => {
      message.success('Facility updated.');
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'facilities'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <div className="space-y-6">
      <Card title={<Typography.Title level={4} style={{ margin: 0 }}>Workshop &amp; Equipment Facilities</Typography.Title>}>
        <Table
          rowKey="_id"
          loading={isLoading}
          dataSource={facilities}
          pagination={false}
          columns={[
            { title: 'Facility', dataIndex: 'name' },
            { title: 'Type', dataIndex: 'type', render: (v) => <Tag>{v}</Tag> },
            { title: 'Area (sq.ft)', dataIndex: 'areaSqFt', render: (v) => v?.toLocaleString() || '—' },
            { title: 'Address', dataIndex: 'address', ellipsis: true },
            {
              title: 'Action',
              render: (_, r) => (
                <Button
                  size="small"
                  onClick={() => {
                    setEditing(r);
                    form.setFieldsValue(r);
                  }}
                >
                  Edit
                </Button>
              ),
            },
          ]}
        />
      </Card>

      <Card title="8-Stage Project Delivery Process">
        <Table
          rowKey="_id"
          dataSource={stages}
          pagination={false}
          columns={[
            { title: 'Stage', dataIndex: 'stageNumber', width: 80 },
            { title: 'Title', dataIndex: 'title' },
            { title: 'Summary', dataIndex: 'summary', ellipsis: true },
          ]}
        />
      </Card>

      <Modal
        title={editing ? `Edit ${editing.name}` : 'Edit Facility'}
        open={Boolean(editing)}
        onCancel={() => setEditing(null)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => saveMutation.mutate({ id: editing._id, payload: values })}
        >
          <Form.Item name="name" label="Facility Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="areaSqFt" label="Area (sq.ft)">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="address" label="Address">
            <Input />
          </Form.Item>
          <Form.Item name="summary" label="Summary">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
