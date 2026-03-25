
import React from 'react';
import { Button, Popconfirm, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { IApplication } from '@/types/caulacbo/application';
import { ApplicationStatus, Gender } from '@/types/caulacbo/enum';
import StatusTag from '../../components/StatusTag';
import GenderTag from '../../components/GenderTag';

interface Props {
  dataSource: IApplication[];
  loading?: boolean;
  rowSelection?: any;
  pagination?: any;
  onEdit: (record: IApplication) => void;
  onDelete: (record: IApplication) => void;
  onApprove: (record: IApplication) => void;
  onReject: (record: IApplication) => void;
  onViewHistory: (record: IApplication) => void;
}

const ApplicationTable: React.FC<Props> = (props) => {
  const columns: ColumnsType<IApplication> = [
    {
      title: 'Họ tên',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'SĐT',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Giới tính',
      dataIndex: 'gender',
      key: 'gender',
      render: (value: Gender) => <GenderTag gender={value} />,
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Sở trường',
      dataIndex: 'talent',
      key: 'talent',
    },
    {
      title: 'CLB',
      dataIndex: 'clubName',
      key: 'clubName',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (value: ApplicationStatus) => <StatusTag status={value} />,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: IApplication) => (
        <Space>
          <Button type="link" onClick={() => props.onEdit(record)}>
            Sửa
          </Button>

          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => props.onDelete(record)}>
            <Button type="link" danger>
              Xóa
            </Button>
          </Popconfirm>

          {record.status === ApplicationStatus.PENDING && (
            <>
              <Button type="link" onClick={() => props.onApprove(record)}>
                Duyệt
              </Button>
              <Button type="link" danger onClick={() => props.onReject(record)}>
                Từ chối
              </Button>
            </>
          )}

          <Button type="link" onClick={() => props.onViewHistory(record)}>
            Lịch sử
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Table<IApplication>
      rowKey="id"
      columns={columns}
      dataSource={props.dataSource}
      loading={props.loading}
      rowSelection={props.rowSelection}
      pagination={props.pagination}
      scroll={{ x: 1200 }}
    />
  );
};

export default ApplicationTable;