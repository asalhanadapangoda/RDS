import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
} from 'antd';
import { EyeOutlined, PlusOutlined } from '@ant-design/icons';
import { CONTENT_STATUS_LIST, PROJECT_STATE_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export default function AdminProjectsPage() {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const { data: projectsRes, isLoading } = useQuery({
    queryKey: ['admin', 'projects'],
    queryFn: async () => (await apiClient.get('/projects?includeAll=true&limit=100')).data,
  });

  const { data: companies = [] } = useQuery({
    queryKey: ['admin', 'companies-select'],
    queryFn: async () => (await apiClient.get('/companies?includeAll=true')).data?.data || [],
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['admin', 'categories-select'],
    queryFn: async () => (await apiClient.get('/projects/categories')).data?.data || [],
  });

  const { data: mediaList = [] } = useQuery({
    queryKey: ['admin', 'media-select'],
    queryFn: async () => (await apiClient.get('/media?limit=100')).data?.data || [],
  });

  const saveMutation = useMutation({
    mutationFn: async (values) => {
      const payload = {
        ...values,
        scope: typeof values.scopeText === 'string'
          ? values.scopeText.split('\n').map((s) => s.trim()).filter(Boolean)
          : [],
      };
      delete payload.scopeText;
      if (editing) {
        return apiClient.put(`/projects/${editing._id}`, payload);
      }
      return apiClient.post('/projects', payload);
    },
    onSuccess: () => {
      message.success(editing ? 'Project updated.' : 'Project created.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'projects'] });
      setModalOpen(false);
      setEditing(null);
      form.resetFields();
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const archiveMutation = useMutation({
    mutationFn: (id) => apiClient.delete(`/projects/${id}`),
    onSuccess: () => {
      message.success('Project archived.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'projects'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({
      country: 'Sri Lanka',
      projectState: 'completed',
      status: 'draft',
      showClientName: true,
      showContractValue: false,
      featured: false,
    });
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({
      title: record.title,
      slug: record.slug,
      companyId: record.companyId?._id || record.companyId,
      categoryIds: (record.categoryIds || []).map((c) => c._id || c),
      clientName: record.clientName,
      showClientName: record.showClientName ?? true,
      consultant: record.consultant,
      location: record.location,
      country: record.country || 'Sri Lanka',
      buildingAreaSqFt: record.buildingAreaSqFt,
      areaDisplay: record.areaDisplay,
      projectState: record.projectState,
      projectDate: record.projectDate,
      showContractValue: record.showContractValue ?? false,
      overview: record.overview,
      scopeText: (record.scope || []).join('\n'),
      coverMedia: record.coverMedia?._id || record.coverMedia || null,
      gallery: (record.gallery || []).map((m) => m._id || m),
      featured: record.featured,
      status: record.status,
      seo: record.seo || {},
    });
    setModalOpen(true);
  };

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Project Portfolio Management</Typography.Title>}
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          New Project
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={projectsRes?.data || []}
        scroll={{ x: 960 }}
        columns={[
          { title: 'Project Title', dataIndex: 'title', width: 260 },
          { title: 'Business Unit', render: (_, r) => r.companyId?.name || '—' },
          { title: 'Location', dataIndex: 'location' },
          {
            title: 'State',
            dataIndex: 'projectState',
            render: (v) => <Tag color={v === 'ongoing' ? 'gold' : 'green'}>{v}</Tag>,
          },
          {
            title: 'Featured',
            dataIndex: 'featured',
            render: (v) => (v ? <Tag color="geekblue">Featured</Tag> : '—'),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (v) => (
              <Tag color={v === 'published' ? 'success' : v === 'draft' ? 'warning' : 'default'}>
                {v}
              </Tag>
            ),
          },
          {
            title: 'Actions',
            render: (_, record) => (
              <Space>
                <Button size="small" onClick={() => openEdit(record)}>
                  Edit
                </Button>
                <Button
                  size="small"
                  icon={<EyeOutlined />}
                  href={`/projects/${record.slug}?preview=true`}
                  target="_blank"
                >
                  Preview
                </Button>
                {record.status !== 'archived' ? (
                  <Button size="small" danger onClick={() => archiveMutation.mutate(record._id)}>
                    Archive
                  </Button>
                ) : null}
              </Space>
            ),
          },
        ]}
      />

      <Modal
        title={editing ? `Edit Project: ${editing.title}` : 'Create New Project'}
        open={modalOpen}
        width={820}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saveMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => saveMutation.mutate(v)}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Form.Item name="title" label="Project Title" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="slug" label="URL Slug (auto-generated if blank)">
              <Input placeholder="rg-brothers-warehouse-hunupitiya" />
            </Form.Item>
            <Form.Item name="companyId" label="Business Unit" rules={[{ required: true }]}>
              <Select
                options={companies.map((c) => ({ label: c.name, value: c._id }))}
              />
            </Form.Item>
            <Form.Item name="categoryIds" label="Project Categories" rules={[{ required: true }]}>
              <Select
                mode="multiple"
                options={categories.map((c) => ({ label: c.name, value: c._id }))}
              />
            </Form.Item>
            <Form.Item name="clientName" label="Client Name">
              <Input />
            </Form.Item>
            <Form.Item name="consultant" label="Engineer / Consultant">
              <Input />
            </Form.Item>
            <Form.Item name="location" label="Location" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="country" label="Country">
              <Input />
            </Form.Item>
            <Form.Item name="buildingAreaSqFt" label="Building Area (sq.ft)">
              <InputNumber style={{ width: '100%' }} min={0} />
            </Form.Item>
            <Form.Item name="areaDisplay" label="Area / Scale Display">
              <Input placeholder="e.g., 35,000 sq.ft or 4-Storey Building" />
            </Form.Item>
            <Form.Item name="projectState" label="Delivery State">
              <Select options={PROJECT_STATE_LIST.map((v) => ({ label: v, value: v }))} />
            </Form.Item>
            <Form.Item name="status" label="Publishing Status">
              <Select options={CONTENT_STATUS_LIST.map((v) => ({ label: v, value: v }))} />
            </Form.Item>
          </div>

          <Form.Item name="overview" label="Project Overview" rules={[{ required: true }]}>
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item name="scopeText" label="Scope of Works (one bullet per line)">
            <Input.TextArea rows={3} />
          </Form.Item>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Form.Item name="coverMedia" label="Cover Image (from Media Library)">
              <Select
                allowClear
                showSearch
                optionFilterProp="label"
                options={mediaList
                  .filter((m) => m.resourceType === 'image')
                  .map((m) => ({ label: m.originalFilename || m.publicId, value: m._id }))}
              />
            </Form.Item>
            <Form.Item name="gallery" label="Gallery Photos">
              <Select
                mode="multiple"
                optionFilterProp="label"
                options={mediaList
                  .filter((m) => m.resourceType === 'image')
                  .map((m) => ({ label: m.originalFilename || m.publicId, value: m._id }))}
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Form.Item name={['seo', 'title']} label="SEO Title">
              <Input />
            </Form.Item>
            <Form.Item name={['seo', 'description']} label="SEO Meta Description">
              <Input />
            </Form.Item>
          </div>

          <Space size="large">
            <Form.Item name="featured" label="Featured on Homepage" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item name="showClientName" label="Display Client Publicly" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item
              name="showContractValue"
              label="Approve Contract Value Disclosure"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </Space>
        </Form>
      </Modal>
    </Card>
  );
}
