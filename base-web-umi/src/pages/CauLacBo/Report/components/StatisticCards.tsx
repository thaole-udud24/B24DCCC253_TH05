import { Row, Col } from 'antd';
import '../report.css';

export default function StatisticCards({ summary }: any) {
  const items = [
    { title: 'Tổng đơn', value: summary?.total, class: 'blue' },
    { title: 'Pending', value: summary?.pending, class: 'orange' },
    { title: 'Approved', value: summary?.approved, class: 'green' },
    { title: 'Rejected', value: summary?.rejected, class: 'red' },
  ];

  return (
    <Row gutter={16} style={{ marginBottom: 20 }}>
      {items.map((item) => (
        <Col span={6} key={item.title}>
          <div className={`stat-card ${item.class}`}>
            <div>{item.title}</div>
            <h2 style={{ margin: 0 }}>{item.value || 0}</h2>
          </div>
        </Col>
      ))}
    </Row>
  );
}