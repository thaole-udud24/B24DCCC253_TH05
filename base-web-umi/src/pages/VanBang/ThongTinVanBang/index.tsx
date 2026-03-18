import { useEffect, useState } from 'react';
import { Button, Card, message, Table } from 'antd';
import { useModel } from 'umi';
import ThongTinVanBangForm from './components/ThongTinVanBangForm';
import VanBangDetailDrawer from './components/VanBangDetailDrawer';
import type { ThongTinVanBangFormValues, QuyetDinh } from '@/types/vanbang';

const Page = () => {
  const { list, loading, fetchList, create } = useModel('vanbang.thongTinVanBang');
  const { list: quyetDinhList, fetchList: fetchQuyetDinhList } = useModel('vanbang.quyetDinh');
  const { list: bieuMauList, fetch: fetchBieuMauList } = useModel('vanbang.bieuMau');

  const [visible, setVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  useEffect(() => {
    fetchList();
    fetchQuyetDinhList();
    fetchBieuMauList();
  }, []);

  const getSoFromQD = (qdId: string): string => {
    const qd = quyetDinhList.find((i: QuyetDinh) => i.id === qdId);
    return qd?.soVanBangId || '';
  };

  return (
    <Card title="Thông tin văn bằng" extra={<Button type="primary" onClick={() => setVisible(true)}>Thêm</Button>}>
      <Table
        rowKey="id"
        loading={loading}
        dataSource={list}
        onRow={(record: any) => ({
          onClick: () => {
            setSelectedRecord(record);
            setDrawerVisible(true);
          },
        })}
        columns={[
          { title: 'Số vào sổ', dataIndex: 'soVaoSo' },
          { title: 'Số hiệu', dataIndex: 'soHieuVanBang' },
          { title: 'MSV', dataIndex: 'maSinhVien' },
          { title: 'Họ tên', dataIndex: 'hoTen' },
        ]}
      />

      <ThongTinVanBangForm
        visible={visible}
        quyetDinhList={quyetDinhList}
        bieuMauList={bieuMauList}
        onCancel={() => setVisible(false)}
        onSubmit={async (values: ThongTinVanBangFormValues) => {
          try {
            const soId = getSoFromQD(values.quyetDinhId);
            if (!soId) {
              message.error('Quyết định chưa gắn sổ văn bằng');
              return;
            }
            await create(values, soId);
            message.success('Thêm thành công');
            setVisible(false);
          } catch (e: any) {
            message.error(e.message);
          }
        }}
      />

      <VanBangDetailDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        data={selectedRecord}
        bieuMauList={bieuMauList}
      />
    </Card>
  );
};

export default Page;