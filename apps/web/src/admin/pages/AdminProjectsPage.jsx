import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Button,
  Card,
  Empty,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Segmented,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  Typography,
} from 'antd';
import { EyeOutlined, PictureOutlined, PlusOutlined } from '@ant-design/icons';
import { CONTENT_STATUS_LIST, PROJECT_STATE_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export default function AdminProjectsPage({ divisionSlug = null }) {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(divisionSlug || 'all');
  const [form] = Form.useForm();

  const isAveloraOnly = divisionSlug === 'avelora';
  const activeUnitSlug = divisionSlug || selectedUnit;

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

  const allProjects = useMemo(() => projectsRes?.data || [], [projectsRes?.data]);

  const filteredProjects = useMemo(() => {
    if (!activeUnitSlug || activeUnitSlug === 'all') return allProjects;
    return allProjects.filter((p) => p.companyId?.slug === activeUnitSlug);
  }, [allProjects, activeUnitSlug]);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    const targetCompany =
      activeUnitSlug && activeUnitSlug !== 'all'
        ? companies.find((c) => c.slug === activeUnitSlug)
        : null;
    form.setFieldsValue({
      companyId: targetCompany?._id || undefined,
      country: 'Sri Lanka',
      projectState: 'completed',
      status: 'published',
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

  const segmentedOptions = useMemo(() => {
    const base = [{ label: `All (${allProjects.length})`, value: 'all' }];
    companies.forEach((c) => {
      const count = allProjects.filter((p) => p.companyId?.slug === c.slug).length;
      base.push({ label: `${c.name} (${count})`, value: c.slug });
    });
    return base;
  }, [allProjects, companies]);

  return (
    <Card
      title={
        <div className="flex flex-col gap-0.5 py-1">
          <Typography.Title level={4} style={{ margin: 0 }}>
            {isAveloraOnly ? 'Avelora Interior Projects' : 'Project Portfolio Management'}
          </Typography.Title>
          {isAveloraOnly ? (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              Dedicated portfolio manager for Avelora Interior Solutions. Published projects appear
              automatically on the Avelora studio page.
            </Typography.Text>
          ) : null}
        </div>
      }
      extra={
        <Space>
          <Link to="/admin/media">
            <Button icon={<PictureOutlined />}>Upload Photos</Button>
          </Link>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            {isAveloraOnly ? 'Add Avelora Project' : 'New Project'}
          </Button>
        </Space>
      }
    >
      {!divisionSlug && companies.length > 0 ? (
        <div className="mb-4 overflow-x-auto pb-1">
          <Segmented
            value={selectedUnit}
            onChange={(val) => setSelectedUnit(String(val))}
            options={segmentedOptions}
          />
        </div>
      ) : null}

      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={filteredProjects}
        locale={{
          emptyText: (
            <Empty
              description={
                isAveloraOnly
                  ? 'No Avelora interior projects added yet.'
                  : 'No projects found for this business unit.'
              }
            >
              <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
                {isAveloraOnly ? 'Add First Avelora Project' : 'Add Project'}
              </Button>
            </Empty>
          ),
        }}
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
        title={
          editing
            ? `Edit Project: ${editing.title}`
            : isAveloraOnly
              ? 'Add Avelora Interior Project'
              : 'Create New Project'
        }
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
