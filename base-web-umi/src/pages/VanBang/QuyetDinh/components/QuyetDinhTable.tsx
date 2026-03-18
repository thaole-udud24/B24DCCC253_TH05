import React from 'react';
import { Table, Button, Space, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { QuyetDinh, SoVanBang } from '@/types/vanbang';

type Props = {
  data: QuyetDinh[];
  loading?: boolean;
  soVanBangList: SoVanBang[];
  onEdit: (item: QuyetDinh) => void;
  onDelete: (item: QuyetDinh) => void;
};

const QuyetDinhTable: React.FC<Props> = ({
  data,
  loading = false,
  soVanBangList,
  onEdit,
  onDelete,
}) => {
  const getSoName = (id: string) =>
    soVanBangList.find((s) => s.id === id)?.tenSo || '-';

  return (
    <Table
      rowKey="id"
      loading={loading}
      dataSource={data}
      columns={[
        { title: 'Số QĐ', dataIndex: 'soQuyetDinh' },
        { title: 'Ngày ban hành', dataIndex: 'ngayBanHanh' },
        {
          title: 'Sổ văn bằng',
          render: (_, r) => getSoName(r.soVanBangId),
        },
        { title: 'Trích yếu', dataIndex: 'trichYeu' },
        {
          title: 'Thao tác',
          render: (_, r) => (
            <Space>
              <Button icon={<EditOutlined />} onClick={() => onEdit(r)} />
              <Popconfirm title="Xóa quyết định?" onConfirm={() => onDelete(r)}>
                <Button danger icon={<DeleteOutlined />} />
              </Popconfirm>
            </Space>
          ),
        },
      ]}
    />
  );
};

export default QuyetDinhTable;