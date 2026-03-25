import { useEffect, useState } from 'react';
import { Card, Button } from 'antd';
import useClubModel from '@/models/caulacbo/club';
import ClubTable from './components/ClubTable';
import ClubFormModal from './components/ClubFormModal';
import ClubFilter from './components/ClubFilter';
import type { IClub } from '@/types/caulacbo/club';

export default function ClubPage() {
  const clubModel = useClubModel();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<IClub | undefined>();

  // 🔥 LOAD DATA
  useEffect(() => {
    clubModel.fetchList();
  }, []);

  return (
    <Card
      title="Danh sách CLB"
      extra={
        <Button
          type="primary"
          danger
          onClick={() => {
            setEditing(undefined);
            setOpen(true);
          }}
        >
          + Thêm mới
        </Button>
      }
    >
      {/* FILTER */}
      <ClubFilter
        onSearch={(values: any) => {
          clubModel.fetchList(values);
        }}
      />

      {/* TABLE */}
      <ClubTable
        dataSource={clubModel.list}
        loading={clubModel.loading}
        pagination={false}
        onEdit={(record: IClub) => {
          setEditing(record);
          setOpen(true);
        }}
        onDelete={(record: IClub) => {
          clubModel.deleteClub(record.id);
        }}
      />

      {/* MODAL */}
      <ClubFormModal
        visible={open}
        initialValues={editing}
        onCancel={() => setOpen(false)}
        onSubmit={async (values) => {
          if (editing) {
            await clubModel.updateClub(editing.id, values);
          } else {
            await clubModel.createClub(values);
          }
          setOpen(false);
        }}
      />
    </Card>
  );
}