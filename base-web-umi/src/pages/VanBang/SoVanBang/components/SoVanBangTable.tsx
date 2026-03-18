import React from 'react';
import { Button, Popconfirm, Space, Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { SoVanBang } from '@/types/vanbang';

type Props = {
  loading?: boolean;
  dataSource: SoVanBang[];
  onEdit: (record: SoVanBang) => void;
  onDelete: (record: SoVanBang) => void;
};

const SoVanBangTable: React.FC<Props> = ({
  loading = false,
  dataSource,
  onEdit,
  onDelete,
}) => {
  const columns: ColumnsType<SoVanBang> = [
    {
      title: 'TT',
      key: 'index',
      width: 80,
      align: 'center',
      render: (_value, _record, index) => index + 1,
    },
    {
      title: 'Năm',
      dataIndex: 'nam',
      key: 'nam',
      width: 140,
      align: 'center',
      sorter: (a, b) => a.nam - b.nam,
    },
    {
      title: 'Tên sổ',
      dataIndex: 'tenSo',
      key: 'tenSo',
    },
    {
      title: 'Số vào sổ hiện tại',
      dataIndex: 'soVaoSoHienTai',
      key: 'soVaoSoHienTai',
      width: 180,
      align: 'center',
      sorter: (a, b) => a.soVaoSoHienTai - b.soVaoSoHienTai,
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      key: 'moTa',
      ellipsis: true,
      render: (value: string) => value || '-',
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 140,
      align: 'center',
      render: (_value, record) => (
        <Space>
          <Tooltip title="Chỉnh sửa">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            />
          </Tooltip>

          <Popconfirm
            title={
              <>
                <div style={{ fontWeight: 500 }}>
                  <ExclamationCircleOutlined style={{ color: 'red', marginRight: 8 }} />
                  Xóa sổ văn bằng
                </div>
                <div>Bạn có chắc muốn xóa "{record.tenSo}"?</div>
              </>
            }
            okText="Xóa"
            cancelText="Hủy"
            onConfirm={() => onDelete(record)}
          >
            <Tooltip title="Xóa">
              <Button danger type="text" icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table<SoVanBang>
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={dataSource}
      pagination={{
        pageSize: 10,
        showSizeChanger: false,
      }}
      scroll={{ x: 900 }}
    />
  );
};

export default SoVanBangTable;