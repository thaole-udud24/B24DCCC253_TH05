import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, Form, Input, InputNumber, Row, Space, message } from 'antd';
import { PlusOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import SoVanBangForm from './components/SoVanBangForm';
import SoVanBangTable from './components/SoVanBangTable';
import type { SoVanBang, SoVanBangFilter, SoVanBangFormValues } from '@/types/vanbang';

const SoVanBangPage = () => {
  const {
    list = [],
    loading = false,
    fetchList,
    createItem,
    updateItem,
    deleteItem,
  } = useModel('vanbang.soVanBang');

  const [filterForm] = Form.useForm<SoVanBangFilter>();
  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingRecord, setEditingRecord] = useState<SoVanBang | null>(null);

  useEffect(() => {
    fetchList();
  }, []);

  const total = useMemo(() => list.length || 0, [list]);

  const handleSubmit = async (values: SoVanBangFormValues) => {
    setSubmitting(true);
    try {
      if (editingRecord?.id) {
        await updateItem(editingRecord.id, values);
        message.success('Cập nhật sổ văn bằng thành công');
      } else {
        await createItem(values);
        message.success('Thêm mới sổ văn bằng thành công');
      }
      setVisible(false);
      setEditingRecord(null);
    } catch (error: any) {
      message.error(error?.message || 'Có lỗi xảy ra');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (record: SoVanBang) => {
    try {
      await deleteItem(record.id);
      message.success('Xóa sổ văn bằng thành công');
    } catch (error: any) {
      message.error(error?.message || 'Có lỗi xảy ra');
    }
  };

  const handleSearch = async () => {
    const values = await filterForm.validateFields();
    await fetchList(values);
  };

  const handleReset = async () => {
    filterForm.resetFields();
    await fetchList();
  };

  return (
    <Card title="Sổ văn bằng">
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Row gutter={[16, 16]} justify="space-between" align="middle">
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingRecord(null);
                setVisible(true);
              }}
            >
              Thêm mới
            </Button>
          </Col>
          <Col>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={handleReset}>
                Tải lại
              </Button>
              <Button icon={<SearchOutlined />} onClick={handleSearch}>
                Tìm kiếm
              </Button>
            </Space>
          </Col>
        </Row>

        <Card size="small">
          <Form form={filterForm} layout="vertical">
            <Row gutter={[16, 0]}>
              <Col xs={24} sm={12} md={8}>
                <Form.Item label="Năm" name="nam">
                  <InputNumber style={{ width: '100%' }} min={1900} max={3000} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={10}>
                <Form.Item label="Tên sổ" name="tenSo">
                  <Input allowClear />
                </Form.Item>
              </Col>
              <Col xs={24} md={6}>
                <Form.Item label="Tổng số">
                  <Input value={total} readOnly />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>

        <SoVanBangTable
          loading={loading}
          dataSource={list}
          onEdit={(record) => {
            setEditingRecord(record);
            setVisible(true);
          }}
          onDelete={handleDelete}
        />
      </Space>

      <SoVanBangForm
        visible={visible}
        loading={submitting}
        initialValues={editingRecord}
        onCancel={() => {
          setVisible(false);
          setEditingRecord(null);
        }}
        onSubmit={handleSubmit}
      />
    </Card>
  );
};

export default SoVanBangPage;