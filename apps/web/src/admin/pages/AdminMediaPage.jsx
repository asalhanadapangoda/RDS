import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Card, Form, Input, message, Modal, Popconfirm, Select, Space, Table, Tag, Typography } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import axios from 'axios';
import apiClient, { extractApiError } from '../../lib/apiClient.js';

export default function AdminMediaPage() {
  const queryClient = useQueryClient();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [file, setFile] = useState(null);
  const [folder, setFolder] = useState('projects');
  const [altText, setAltText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editForm] = Form.useForm();

  const { data: res, isLoading } = useQuery({
    queryKey: ['admin', 'media'],
    queryFn: async () => (await apiClient.get('/media?limit=60')).data,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => apiClient.delete(`/media/${id}`),
    onSuccess: () => {
      message.success('Media asset deleted.');
      queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  const updateMetaMutation = useMutation({
    mutationFn: ({ id, payload }) => apiClient.put(`/media/${id}`, payload),
    onSuccess: () => {
      message.success('Media metadata saved.');
      setEditing(null);
      queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => message.error(extractApiError(err)),
  });

  /**
   * Secure Cloudinary signed direct upload flow:
   * 1. Request short-lived HMAC signature from /api/v1/media/sign-upload
   * 2. Upload file directly to Cloudinary CDN (never stores binary in MongoDB)
   * 3. Register asset metadata & alt text via /api/v1/media/register
   */
  const handleSignedUpload = async () => {
    if (!file) {
      message.warning('Select an image or video file first.');
      return;
    }
    setUploading(true);
    try {
      const resourceType = file.type.startsWith('video/') ? 'video' : 'image';
      const signRes = await apiClient.post('/media/sign-upload', { folder, resourceType });
      const params = signRes.data?.data;

      if (!params?.configured) {
        message.error(
          'Cloudinary credentials are not yet configured on the API server (.env). Add CLOUDINARY_* keys to enable uploads.'
        );
        return;
      }

      const fd = new FormData();
      fd.append('file', file);
      fd.append('api_key', params.apiKey);
      fd.append('timestamp', String(params.timestamp));
      fd.append('signature', params.signature);
      fd.append('folder', params.folder);

      const cloudResp = await axios.post(params.uploadUrl, fd);
      const asset = cloudResp.data;

      await apiClient.post('/media/register', {
        publicId: asset.public_id,
        secureUrl: asset.secure_url,
        resourceType,
        folder: params.folder,
        originalFilename: file.name,
        format: asset.format || '',
        width: asset.width || null,
        height: asset.height || null,
        bytes: asset.bytes || file.size,
        duration: asset.duration || null,
        altText: altText.trim() || file.name,
      });

      message.success('Media uploaded via signed Cloudinary channel.');
      setUploadOpen(false);
      setFile(null);
      setAltText('');
      queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    } catch (err) {
      message.error(extractApiError(err, 'Signed media upload failed.'));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card
      title={<Typography.Title level={4} style={{ margin: 0 }}>Cloudinary Media Library</Typography.Title>}
      extra={
        <Button type="primary" icon={<UploadOutlined />} onClick={() => setUploadOpen(true)}>
          Upload Media (Signed)
        </Button>
      }
    >
      <Table
        rowKey="_id"
        loading={isLoading}
        dataSource={res?.data || []}
        scroll={{ x: 860 }}
        columns={[
          {
            title: 'Preview',
            width: 96,
            render: (_, r) =>
              r.resourceType === 'image' ? (
                <img
                  src={r.secureUrl}
                  alt={r.altText}
                  style={{ width: 72, height: 48, objectFit: 'cover', borderRadius: 2 }}
                />
              ) : (
                <Tag color="purple">{r.resourceType}</Tag>
              ),
          },
          { title: 'Filename', dataIndex: 'originalFilename' },
          { title: 'Folder', dataIndex: 'folder' },
          { title: 'Alt Text', dataIndex: 'altText', ellipsis: true },
          {
            title: 'Actions',
            render: (_, r) => (
              <Space>
                <Button
                  size="small"
                  onClick={() => {
                    setEditing(r);
                    editForm.setFieldsValue({ altText: r.altText, caption: r.caption });
                  }}
                >
                  Metadata
                </Button>
                <Popconfirm title="Delete from Cloudinary & CMS?" onConfirm={() => deleteMutation.mutate(r._id)}>
                  <Button size="small" danger>
                    Delete
                  </Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />

      <Modal
        title="Signed Upload to Cloudinary"
        open={uploadOpen}
        onCancel={() => setUploadOpen(false)}
        onOk={handleSignedUpload}
        confirmLoading={uploading}
        okText="Upload Asset"
      >
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase">Target Folder</label>
            <Select
              style={{ width: '100%' }}
              value={folder}
              onChange={setFolder}
              options={[
                { label: 'Projects', value: 'projects' },
                { label: 'Facilities & Workshop', value: 'facilities' },
                { label: 'Avelora Interiors', value: 'avelora' },
                { label: 'Insights & Editorial', value: 'insights' },
                { label: 'General', value: 'general' },
              ]}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase">SEO Alt Text</label>
            <Input
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Descriptive alt text for accessibility & SEO"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase">Image or Video File</label>
            <input
              type="file"
              accept="image/*,video/mp4,video/webm"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </div>
        </div>
      </Modal>

      <Modal
        title="Edit Media Metadata"
        open={Boolean(editing)}
        onCancel={() => setEditing(null)}
        onOk={() => editForm.submit()}
        confirmLoading={updateMetaMutation.isPending}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={(values) => updateMetaMutation.mutate({ id: editing._id, payload: values })}
        >
          <Form.Item name="altText" label="Alt Text">
            <Input />
          </Form.Item>
          <Form.Item name="caption" label="Caption">
            <Input.TextArea rows={2} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}
