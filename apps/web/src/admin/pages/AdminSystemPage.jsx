import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Form, Input, InputNumber, message, Modal, Select, Switch, Table, Tag, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { USER_ROLE_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export function AdminSettingsPage({ mode = 'settings' }) {
  const queryClient = useQueryClient();
  const [form] = Form.useForm();

  const { data: settings, isLoading } = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: async () => (await apiClient.get('/settings')).data?.data || {},
  });

  useEffect(() => {
    if (settings && Object.keys(settings).length) {
      form.setFieldsValue(settings);
    }
  }, [settings, form]);

  const saveMutation = useMutation({
    mutationFn: (values) => apiClient.put('/settings', values),
    onSuccess: () => {
      message.success(mode === 'seo' ? 'SEO settings saved.' : 'Website settings saved.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
      queryClient.invalidateQueries({ queryKey: ['public', 'settings'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card
      loading={isLoading}
      title={
        <Typography.Title level={4} style={{ margin: 0 }}>
          {mode === 'seo' ? 'Global SEO, GEO & AEO Management' : 'Website Settings & Verified Metrics'}
        </Typography.Title>
      }
    >
      <Form form={form} layout="vertical" onFinish={(v) => saveMutation.mutate(v)}>
        {mode === 'seo' ? (
          <>
            <Form.Item name={['seoDefaults', 'title']} label="Default Site Title">
              <Input />
            </Form.Item>
            <Form.Item name={['seoDefaults', 'description']} label="Default Meta Description">
              <Input.TextArea rows={3} />
            </Form.Item>
            <Typography.Title level={5}>AEO Frequently Asked Questions (Schema.org FAQPage)</Typography.Title>
            <Form.List name="aeoFaqs">
              {(fields, { add, remove }) => (
                <div className="space-y-4">
                  {fields.map(({ key, name }) => (
                    <Card key={key} size="small" extra={<Button size="small" danger onClick={() => remove(name)}>Remove</Button>}>
                      <Form.Item name={[name, 'question']} label="Question" rules={[{ required: true }]}>
                        <Input />
                      </Form.Item>
                      <Form.Item name={[name, 'answer']} label="Verified Answer" rules={[{ required: true }]}>
                        <Input.TextArea rows={2} />
                      </Form.Item>
                    </Card>
                  ))}
                  <Button type="dashed" onClick={() => add()} block>
                    + Add AEO FAQ Entry
                  </Button>
                </div>
              )}
            </Form.List>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Form.Item name="siteName" label="Corporate Site Name">
                <Input />
              </Form.Item>
              <Form.Item name="defaultTagline" label="Tagline">
                <Input />
              </Form.Item>
              <Form.Item name={['heroConfig', 'headline']} label="Homepage Hero Headline">
                <Input.TextArea rows={2} />
              </Form.Item>
              <Form.Item name={['heroConfig', 'subheadline']} label="Homepage Hero Subheadline">
                <Input.TextArea rows={2} />
              </Form.Item>
              <Form.Item name={['globalContact', 'phone']} label="Corporate Phone">
                <Input />
              </Form.Item>
              <Form.Item name={['globalContact', 'email']} label="Corporate Email">
                <Input />
              </Form.Item>
              <Form.Item name={['globalContact', 'aveloraPhone']} label="Avelora Phone">
                <Input />
              </Form.Item>
              <Form.Item name={['globalContact', 'aveloraEmail']} label="Avelora Email">
                <Input />
              </Form.Item>
            </div>

            <Typography.Title level={5} className="mt-4">
              Verified Homepage Statistics (Editable from CMS)
            </Typography.Title>
            <Form.List name="verifiedStats">
              {(fields) => (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {fields.map(({ key, name }) => (
                    <Card key={key} size="small">
                      <Form.Item name={[name, 'label']} label="Metric Label">
                        <Input />
                      </Form.Item>
                      <div className="grid grid-cols-2 gap-3">
                        <Form.Item name={[name, 'value']} label="Verified Number">
                          <InputNumber style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name={[name, 'suffix']} label="Suffix (e.g. sq.ft)">
                          <Input />
                        </Form.Item>
                      </div>
                      <Form.Item name={[name, 'visible']} label="Show on Homepage" valuePropName="checked">
                        <Switch />
                      </Form.Item>
                    </Card>
                  ))}
                </div>
              )}
            </Form.List>
          </>
        )}

        <div className="mt-6">
          <Button type="primary" htmlType="submit" loading={saveMutation.isPending}>
            Save Configuration
          </Button>
        </div>
      </Form>
    </Card>
  );
}

export function AdminUsersPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: async () => (await apiClient.get('/admin/users')).data?.data || [],
  });

  const createMutation = useMutation({
    mutationFn: (values) => apiClient.post('/admin/users', values),
    onSuccess: () => {
      message.success('Admin user created.');
      setOpen(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['admin', 'users'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const toggleActive = useMutation({
    mutationFn: ({ id, isActive }) => apiClient.put(`/admin/users/${id}`, { isActive }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin', 'users'] }),
    onError: (err) => message.error(extractApiError(err)),
  });

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Admin Users &amp; Role-Based Access Control</Typography.Title>}
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
          Create User
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={users}
        columns={[
          { title: 'Name', dataIndex: 'name' },
          { title: 'Email', dataIndex: 'email' },
          { title: 'Role', dataIndex: 'role', render: (v) => <Tag color="geekblue">{v}</Tag> },
          {
            title: 'Active',
            render: (_, r) => (
              <Switch
                checked={r.isActive}
                onChange={(checked) => toggleActive.mutate({ id: r._id, isActive: checked })}
              />
            ),
          },
        ]}
      />

      <Modal
        title="Create Admin Account"
        open={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={createMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={(v) => createMutation.mutate(v)}>
          <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Temporary Strong Password" rules={[{ required: true, min: 10 }]}>
            <Input.Password placeholder="Min 10 chars, upper, lower, number" />
          </Form.Item>
          <Form.Item name="role" label="RBAC Role" rules={[{ required: true }]}>
            <Select options={USER_ROLE_LIST.map((r) => ({ label: r, value: r }))} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export function AdminAuditLogsPage() {
  const { data: res, isLoading } = useQuery({
    queryKey: ['admin', 'audit-logs'],
    queryFn: async () => (await apiClient.get('/audit-logs?limit=50')).data,
  });

  return (
    <Card title={<Typography.Title level={4} style={{ margin: 0 }}>Immutable Security &amp; CMS Audit Logs</Typography.Title>}>
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={res?.data || []}
        scroll={{ x: 900 }}
        columns={[
          {
            title: 'Timestamp',
            dataIndex: 'createdAt',
            render: (v) => new Date(v).toLocaleString(),
          },
          { title: 'Action', dataIndex: 'action', render: (v) => <Tag color="blue">{v}</Tag> },
          { title: 'Actor', dataIndex: 'actorEmail' },
          { title: 'Role', dataIndex: 'actorRole' },
          { title: 'Resource', dataIndex: 'resourceType' },
          { title: 'Summary', dataIndex: 'summary' },
        ]}
      />
    </Card>
  );
}
