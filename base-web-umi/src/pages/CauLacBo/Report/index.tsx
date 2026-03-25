import { Card, Col, Row } from 'antd';
import ReactECharts from 'echarts-for-react';
import styles from './index.less';
import { useMemo } from 'react';

// 🔥 fake data CLB
const clubList = [
  { id: 1, name: 'CLB IT' },
  { id: 2, name: 'CLB Media' },
  { id: 3, name: 'CLB Âm nhạc' },
  { id: 4, name: 'CLB Thể thao' },
];

const applicationList = [
  { clubId: 1, status: 'pending' },
  { clubId: 1, status: 'approved' },
  { clubId: 1, status: 'approved' },

  { clubId: 2, status: 'pending' },
  { clubId: 2, status: 'approved' },
  { clubId: 2, status: 'rejected' },

  { clubId: 3, status: 'pending' },
  { clubId: 3, status: 'pending' },
  { clubId: 3, status: 'approved' },

  { clubId: 4, status: 'approved' },
  { clubId: 4, status: 'rejected' },
];

export default function DashboardPage() {
  // 🔥 tổng
  const totalCLB = clubList.length;

  const pending = applicationList.filter(i => i.status === 'pending').length;
  const approved = applicationList.filter(i => i.status === 'approved').length;
  const rejected = applicationList.filter(i => i.status === 'rejected').length;

  // 🔥 chart data
  const chartData = useMemo(() => {
    return clubList.map(clb => {
      const list = applicationList.filter(i => i.clubId === clb.id);

      return {
        name: clb.name,
        pending: list.filter(i => i.status === 'pending').length,
        approved: list.filter(i => i.status === 'approved').length,
        rejected: list.filter(i => i.status === 'rejected').length,
      };
    });
  }, []);

  const columnOption = {
    tooltip: { trigger: 'axis' },
    legend: { top: 0 },
    grid: { left: 24, right: 24, bottom: 24, top: 40 },

    xAxis: {
      type: 'category',
      data: chartData.map(i => i.name),
    },

    yAxis: {
      type: 'value',
    },

    series: [
      {
        name: 'Pending',
        type: 'bar',
        data: chartData.map(i => i.pending),
      },
      {
        name: 'Approved',
        type: 'bar',
        data: chartData.map(i => i.approved),
      },
      {
        name: 'Rejected',
        type: 'bar',
        data: chartData.map(i => i.rejected),
      },
    ],
  };

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.pageTitle}>📊 Báo cáo & Thống kê CLB</div>

      {/* STAT */}
      <Row gutter={[24, 24]}>
        <Col span={6}>
          <Card className={styles.statCard}>
            <div className={styles.statLabel}>Số CLB</div>
            <div className={styles.statValue}>{totalCLB}</div>
          </Card>
        </Col>

        <Col span={6}>
          <Card className={styles.statCard}>
            <div className={styles.statLabel}>Pending</div>
            <div className={styles.statValue}>{pending}</div>
          </Card>
        </Col>

        <Col span={6}>
          <Card className={styles.statCard}>
            <div className={styles.statLabel}>Approved</div>
            <div className={styles.statValue}>{approved}</div>
          </Card>
        </Col>

        <Col span={6}>
          <Card className={`${styles.statCard} ${styles.statCardAccent}`}>
            <div className={styles.statLabel}>Rejected</div>
            <div className={styles.statValue}>{rejected}</div>
          </Card>
        </Col>
      </Row>

      {/* CHART */}
      <div className={styles.section}>
        <Card title="Số đơn đăng ký theo CLB" className={styles.chartCard}>
          <ReactECharts option={columnOption} style={{ height: 350 }} />
        </Card>
      </div>
    </div>
  );
}