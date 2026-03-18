import { useEffect, useState } from 'react';
import { Button, Card, message, Space } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import QuyetDinhForm from './components/QuyetDinhForm';
import QuyetDinhTable from './components/QuyetDinhTable';
import type { QuyetDinh, QuyetDinhFormValues } from '@/types/vanbang';

const QuyetDinhPage = () => {
  const {
    list,
    loading,
    fetchList,
    createItem,
    updateItem,
    deleteItem,
  } = useModel('vanbang.quyetDinh');

  const { list: soVanBangList, fetchList: fetchSoVanBangList } = useModel('vanbang.soVanBang');

  const [visible, setVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingRecord, setEditingRecord] = useState<QuyetDinh | null>(null);

  useEffect(() => {
    fetchList();
    fetchSoVanBangList();
  }, []);

  const handleSubmit = async (values: QuyetDinhFormValues) => {
    setSubmitting(true);
    try {
      if (editingRecord) {
        await updateItem(editingRecord.id, values);
        message.success('Cập nhật quyết định thành công');
      } else {
        await createItem(values);
        message.success('Thêm mới quyết định thành công');
      }
      setVisible(false);
      setEditingRecord(null);
    } catch (error: any) {
      message.error(error?.message || 'Có lỗi xảy ra');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card
      title="Quyết định tốt nghiệp"
      extra={
        <Space>
          <Button icon={<ReloadOutlined />} onClick={() => fetchList()}>
            Tải lại
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)}>
            Thêm mới
          </Button>
        </Space>
      }
    >
      <QuyetDinhTable
        data={list}
        loading={loading}
        soVanBangList={soVanBangList}
        onEdit={(record) => {
          setEditingRecord(record);
          setVisible(true);
        }}
        onDelete={async (record) => {
          try {
            await deleteItem(record.id);
            message.success('Xóa quyết định thành công');
          } catch (error: any) {
            message.error(error?.message || 'Có lỗi xảy ra');
          }
        }}
      />

      <QuyetDinhForm
        visible={visible}
        loading={submitting}
        initialValues={editingRecord}
        soVanBangList={soVanBangList}
        onCancel={() => {
          setVisible(false);
          setEditingRecord(null);
        }}
        onSubmit={handleSubmit}
      />
    </Card>
  );
};

export default QuyetDinhPage;