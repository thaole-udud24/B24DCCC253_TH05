import React, { useEffect, useState } from 'react';
import { Button, Card, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useModel } from 'umi';
import ApplicationTable from './components/ApplicationTable';
import ApplicationFormModal from './components/ApplicationFormModal';
import RejectModal from './components/RejectModal';
import BatchActionBar from './components/BatchActionBar';
import HistoryDrawer from './components/HistoryDrawer';
import type { IApplication } from '@/types/caulacbo/application';

const ApplicationPage: React.FC = () => {
  const model = useModel('caulacbo.application');

  const [visibleForm, setVisibleForm] = useState(false);
  const [visibleReject, setVisibleReject] = useState(false);
  const [visibleHistory, setVisibleHistory] = useState(false);
  const [editingRecord, setEditingRecord] = useState<IApplication | undefined>(undefined);
  const [rejectRecord, setRejectRecord] = useState<IApplication | undefined>(undefined);

  useEffect(() => {
    model.fetchList();
  }, []);

  const refresh = () => {
    model.fetchList();
    model.setSelectedRowKeys([]);
  };

  const handleCreate = () => {
    setEditingRecord(undefined);
    setVisibleForm(true);
  };

  const handleEdit = (record: IApplication) => {
    setEditingRecord(record);
    setVisibleForm(true);
  };

  const handleDelete = async (record: IApplication) => {
    await model.deleteApplication(record.id);
    message.success('Xóa đơn thành công');
    refresh();
  };

  const handleApprove = async (record: IApplication) => {
    await model.approveApplication(record.id);
    message.success('Duyệt đơn thành công');
    refresh();
  };

  const handleReject = (record: IApplication) => {
    setRejectRecord(record);
    setVisibleReject(true);
  };

  const handleViewHistory = async (record: IApplication) => {
    await model.fetchHistories(record.id);
    setVisibleHistory(true);
  };

  return (
    <Card
      title="Quản lý đơn đăng ký"
      extra={
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Thêm mới
        </Button>
      }
    >
      <BatchActionBar
        count={model.selectedRowKeys.length}
        onApprove={async () => {
          await model.batchApproveApplication(model.selectedRowKeys as string[]);
          message.success('Duyệt hàng loạt thành công');
          refresh();
        }}
        onReject={() => {
          setRejectRecord(undefined);
          setVisibleReject(true);
        }}
        onClear={() => model.setSelectedRowKeys([])}
      />

      <ApplicationTable
        dataSource={model.list}
        loading={model.loading}
        rowSelection={{
          selectedRowKeys: model.selectedRowKeys,
          onChange: (keys: React.Key[]) => model.setSelectedRowKeys(keys),
        }}
        pagination={{
          current: model.params.current,
          pageSize: model.params.pageSize,
          total: model.total,
          onChange: (current: number, pageSize: number) =>
            model.fetchList({ current, pageSize }),
        }}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onApprove={handleApprove}
        onReject={handleReject}
        onViewHistory={handleViewHistory}
      />

      <ApplicationFormModal
        visible={visibleForm}
        initialValues={editingRecord}
        onCancel={() => {
          setVisibleForm(false);
          setEditingRecord(undefined);
        }}
        onSubmit={async (values: Partial<IApplication>) => {
          if (editingRecord && editingRecord.id) {
            await model.updateApplication(editingRecord.id, values);
            message.success('Cập nhật đơn thành công');
          } else {
            await model.createApplication(values);
            message.success('Tạo đơn thành công');
          }

          setVisibleForm(false);
          setEditingRecord(undefined);
          refresh();
        }}
      />

      <RejectModal
        visible={visibleReject}
        title={rejectRecord ? 'Từ chối đơn' : 'Từ chối nhiều đơn'}
        onCancel={() => {
          setVisibleReject(false);
          setRejectRecord(undefined);
        }}
        onSubmit={async (reason: string) => {
          if (rejectRecord && rejectRecord.id) {
            await model.rejectApplication(rejectRecord.id, reason);
            message.success('Từ chối đơn thành công');
          } else {
            await model.batchRejectApplication(model.selectedRowKeys as string[], reason);
            message.success('Từ chối hàng loạt thành công');
          }

          setVisibleReject(false);
          setRejectRecord(undefined);
          refresh();
        }}
      />

      <HistoryDrawer
        visible={visibleHistory}
        onClose={() => setVisibleHistory(false)}
        data={model.histories}
      />
    </Card>
  );
};

export default ApplicationPage;