import { Column } from '@ant-design/plots';

export default function BarChart({ data }: any) {
  if (!data || data.length === 0) {
    return <div>Không có dữ liệu</div>;
  }

  const transformed = data.flatMap((item: any) => [
    {
      clb: item.clubName,
      type: 'Pending',
      value: item.pendingCount,
    },
    {
      clb: item.clubName,
      type: 'Approved',
      value: item.approvedCount,
    },
    {
      clb: item.clubName,
      type: 'Rejected',
      value: item.rejectedCount,
    },
  ]);

  console.log('transformed:', transformed);

  const config = {
    data: transformed,
    xField: 'clb',
    yField: 'value',
    seriesField: 'type',
    isGroup: true,
    columnWidthRatio: 0.6,
  };

  return <Column {...config} />;
}