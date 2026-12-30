import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Button,
  Card,
  Descriptions,
  Drawer,
  Form,
  Input,
  List,
  message,
  Select,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import { ENQUIRY_STATUS_LIST } from '@rds/shared';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

const STATUS_COLORS = {
  new: 'blue',
  reviewing: 'gold',
  contacted: 'cyan',
  in_progress: 'geekblue',
  completed: 'green',
  closed: 'default',
};

export default function AdminEnquiriesPage() {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [form] = Form.useForm();

  const { data: res, isLoading } = useQuery({
    queryKey: ['admin', 'enquiries', statusFilter],
    queryFn: async () =>
      (await apiClient.get('/enquiries', { params: { status: statusFilter || undefined, limit: 50 } }))
        .data,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => apiClient.patch(`/enquiries/${id}`, payload),
    onSuccess: (resp) => {
      message.success('Enquiry updated.');
      setSelected(resp.data?.data);
      form.setFieldValue('note', '');
      queryClient.invalidateQueries({ queryKey: ['admin', 'enquiries'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const openDrawer = (record) => {
    setSelected(record);
    form.setFieldsValue({
      status: record.status,
      priority: record.priority || 'normal',
      note: '',
    });
  };

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Customer Enquiries &amp; Leads</Typography.Title>}
      extra={
        <Select
          allowClear
          placeholder="Filter by status"
          style={{ width: 180 }}
          value={statusFilter || undefined}
          onChange={(v) => setStatusFilter(v || '')}
          options={ENQUIRY_STATUS_LIST.map((s) => ({ label: s.replace('_', ' '), value: s }))}
        />
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={res?.data || []}
        scroll={{ x: 900 }}
        columns={[
          { title: 'Reference', dataIndex: 'referenceCode' },
          { title: 'Client', dataIndex: 'fullName' },
          { title: 'Company', dataIndex: 'companyName', render: (v) => v || '—' },
          { title: 'Business Unit', dataIndex: 'businessUnitSlug' },
          { title: 'Service', dataIndex: 'serviceCategory' },
          { title: 'Location', dataIndex: 'projectLocation' },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (v) => <Tag color={STATUS_COLORS[v] || 'default'}>{v}</Tag>,
          },
          {
            title: 'Action',
            render: (_, r) => (
              <Button size="small" type="primary" onClick={() => openDrawer(r)}>
                Inspect
              </Button>
            ),
          },
        ]}
      />

      <Drawer
        title={selected ? `Enquiry ${selected.referenceCode}` : 'Enquiry Details'}
        open={Boolean(selected)}
        width={600}
        onClose={() => setSelected(null)}
      >
        {selected ? (
          <div className="space-y-6">
            <Descriptions bordered size="small" column={1}>
              <Descriptions.Item label="Full Name">{selected.fullName}</Descriptions.Item>
              <Descriptions.Item label="Company">{selected.companyName || '—'}</Descriptions.Item>
              <Descriptions.Item label="Email">{selected.email}</Descriptions.Item>
              <Descriptions.Item label="Phone">{selected.phone}</Descriptions.Item>
              <Descriptions.Item label="Country">{selected.country}</Descriptions.Item>
              <Descriptions.Item label="Business Unit">{selected.businessUnitSlug}</Descriptions.Item>
              <Descriptions.Item label="Service">{selected.serviceCategory}</Descriptions.Item>
              <Descriptions.Item label="Project Location">{selected.projectLocation}</Descriptions.Item>
              <Descriptions.Item label="Estimated Size">{selected.estimatedSize || '—'}</Descriptions.Item>
              <Descriptions.Item label="Description">{selected.projectDescription}</Descriptions.Item>
            </Descriptions>

            {selected.attachments?.length ? (
              <div>
                <Typography.Text strong>Attached Documents</Typography.Text>
                <List
                  size="small"
                  bordered
                  className="mt-2"
                  dataSource={selected.attachments}
                  renderItem={(att) => (
                    <List.Item>
                      {att.url ? (
                        <a href={att.url} target="_blank" rel="noreferrer">
                          {att.filename} ({Math.round(att.bytes / 1024)} KB)
                        </a>
                      ) : (
                        <span>
                          {att.filename} ({Math.round(att.bytes / 1024)} KB · metadata recorded)
                        </span>
                      )}
                    </List.Item>
                  )}
                />
              </div>
            ) : null}

            <Form
              form={form}
              layout="vertical"
              onFinish={(values) =>
                updateMutation.mutate({
                  id: selected._id,
                  payload: {
                    status: values.status,
                    priority: values.priority,
                    ...(values.note?.trim() ? { note: values.note.trim() } : {}),
                  },
                })
              }
            >
              <Space style={{ width: '100%' }} size="middle">
                <Form.Item name="status" label="Status" style={{ minWidth: 180 }}>
                  <Select
                    options={ENQUIRY_STATUS_LIST.map((s) => ({
                      label: s.replace('_', ' '),
                      value: s,
                    }))}
                  />
                </Form.Item>
                <Form.Item name="priority" label="Priority" style={{ minWidth: 140 }}>
                  <Select
                    options={['low', 'normal', 'high', 'urgent'].map((p) => ({
                      label: p,
                      value: p,
                    }))}
                  />
                </Form.Item>
              </Space>

              <Form.Item name="note" label="Add Internal Follow-up Note">
                <Input.TextArea rows={3} placeholder="Record call outcome, site visit date, or quote reference..." />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={updateMutation.isPending}>
                Save Enquiry Update
              </Button>
            </Form>

            {selected.adminNotes?.length ? (
              <div>
                <Typography.Text strong>Follow-Up Notes History</Typography.Text>
                <List
                  size="small"
                  className="mt-2"
                  dataSource={[...selected.adminNotes].reverse()}
                  renderItem={(item) => (
                    <List.Item>
                      <div>
                        <p className="m-0 text-sm">{item.note}</p>
                        <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                          {item.authorName} · {new Date(item.createdAt).toLocaleString()}
                        </Typography.Text>
                      </div>
                    </List.Item>
                  )}
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </Drawer>
    </Card>
  );
}
