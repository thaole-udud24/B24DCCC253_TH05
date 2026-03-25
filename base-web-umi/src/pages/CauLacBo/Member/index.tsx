import { useEffect, useState } from 'react';
import { Card, Button } from 'antd';
import MemberTable from './components/MemberTable';
import TransferClubModal from './components/TransferClubModal';

type Member = {
  id: string;
  name: string;
  clubName: string;
};

export default function MemberPage() {
  const [list, setList] = useState<Member[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [openTransfer, setOpenTransfer] = useState(false);

  // 🔥 fake data
  useEffect(() => {
    setList([
      { id: '1', name: 'Nguyễn Văn A', clubName: 'CLB IT' },
      { id: '2', name: 'Trần Thị B', clubName: 'CLB Media' },
      { id: '3', name: 'Lê Văn C', clubName: 'CLB IT' },
    ]);
  }, []);

  // 🔥 chuyển CLB
  const handleTransfer = async (clubId: string) => {
    const clubMap: any = {
      '1': 'CLB IT',
      '2': 'CLB Media',
    };

    setList((prev) =>
      prev.map((item) =>
        selectedRowKeys.includes(item.id)
          ? { ...item, clubName: clubMap[clubId] }
          : item
      )
    );

    setSelectedRowKeys([]);
    setOpenTransfer(false);
  };

  return (
    <Card
      title="Danh sách thành viên"
      extra={
        <Button
          type="primary"
          disabled={!selectedRowKeys.length}
          onClick={() => setOpenTransfer(true)}
        >
          Chuyển CLB
        </Button>
      }
    >
      <MemberTable
        dataSource={list}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys: React.Key[]) =>
            setSelectedRowKeys(keys as string[]),
        }}
      />

      <TransferClubModal
        open={openTransfer}
        count={selectedRowKeys.length}
        onCancel={() => setOpenTransfer(false)}
        onSubmit={handleTransfer}
      />
    </Card>
  );
}