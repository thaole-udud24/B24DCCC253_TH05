import { Table } from 'antd';

type Props = {
  dataSource: any[];
  rowSelection?: any;
};

export default function MemberTable({ dataSource, rowSelection }: Props) {
  const columns = [
    {
      title: 'Tên',
      dataIndex: 'name',
    },
    {
      title: 'CLB',
      dataIndex: 'clubName',
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={dataSource}
      rowSelection={rowSelection}
    />
  );
}