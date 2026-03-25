import { Card } from 'antd';
import type { IApplicationStatisticByClub } from '@/types/caulacbo/report';

const fakeData: IApplicationStatisticByClub[] = [
  {
    clubId: '1', // ✅ string
    clubName: 'CLB Bóng đá',
    pendingCount: 5,
    approvedCount: 10,
    rejectedCount: 2,
  },
  {
    clubId: '2',
    clubName: 'CLB Âm nhạc',
    pendingCount: 3,
    approvedCount: 7,
    rejectedCount: 1,
  },
  {
    clubId: '3',
    clubName: 'CLB IT',
    pendingCount: 8,
    approvedCount: 15,
    rejectedCount: 4,
  },
];

export default function ApplicationChart({
  data,
}: {
  data?: IApplicationStatisticByClub[];
}) {
  // 👉 chống crash luôn
  const safeData = Array.isArray(data) ? data : fakeData;

  return (
    <div>
      {safeData.map((item) => (
        <Card key={item.clubId} style={{ marginBottom: 12 }}>
          <b>{item.clubName}</b>
          <div>Pending: {item.pendingCount}</div>
          <div>Approved: {item.approvedCount}</div>
          <div>Rejected: {item.rejectedCount}</div>
        </Card>
      ))}
    </div>
  );
}