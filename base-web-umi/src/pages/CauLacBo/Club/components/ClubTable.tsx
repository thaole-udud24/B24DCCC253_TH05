import React from 'react';
import { Table, Button, Popconfirm, Space } from 'antd';
import type { IClub } from '@/types/caulacbo/club';

type Props = {
  dataSource: IClub[];
  loading: boolean;
  pagination: any;
  onEdit: (record: IClub) => void;
  onDelete: (record: IClub) => void;
};

const ClubTable: React.FC<Props> = ({
  dataSource,
  loading,
  pagination,
  onEdit,
  onDelete,
}) => {
  const columns = [
    {
      title: 'Tên CLB',
      dataIndex: 'name',
    },
    {
      title: 'Chủ nhiệm',
      dataIndex: 'presidentName',
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
    },
    {
      title: 'Hành động',
      render: (_: any, record: IClub) => (
        <Space>
          <Button type="link" onClick={() => onEdit(record)}>
            Sửa
          </Button>

          <Popconfirm
            title="Bạn chắc chắn muốn xóa?"
            onConfirm={() => onDelete(record)}
          >
            <Button danger type="link">
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={dataSource}
      loading={loading}
      pagination={pagination}
    />
  );
};

export default ClubTable;