import { Card, Col, Progress, Row, Table, Tag } from 'antd';
import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import styles from './index.less';

type YearCountItem = {
  year: string;
  count: number;
};

type DonutItem = {
  name: string;
  value: number;
};

const CHART_COLORS = [
  '#E58A5A',
  '#F3B38A',
  '#D96C54',
  '#E9C46A',
  '#C97B63',
  '#F6D7C3',
];

const soVanBangList = [
  { id: 1, tenSo: 'Sổ A' },
  { id: 2, tenSo: 'Sổ B' },
  { id: 3, tenSo: 'Sổ C' },
  { id: 4, tenSo: 'Sổ D' },
];

const quyetDinhList = [
  {
    id: 1,
    soQuyetDinh: 'QD-01',
    tongLuotTraCuu: 120,
    ngayBanHanh: '2022-05-01',
    trangThai: 'Đang áp dụng',
  },
  {
    id: 2,
    soQuyetDinh: 'QD-02',
    tongLuotTraCuu: 80,
    ngayBanHanh: '2023-03-12',
    trangThai: 'Đang áp dụng',
  },
  {
    id: 3,
    soQuyetDinh: 'QD-03',
    tongLuotTraCuu: 50,
    ngayBanHanh: '2024-01-20',
    trangThai: 'Hết hiệu lực',
  },
  {
    id: 4,
    soQuyetDinh: 'QD-04',
    tongLuotTraCuu: 135,
    ngayBanHanh: '2024-06-15',
    trangThai: 'Đang áp dụng',
  },
];

const vanBangList = [
  { id: 1, soVanBangId: 1, quyetDinhId: 1, createdAt: '2022-06-01' },
  { id: 2, soVanBangId: 1, quyetDinhId: 1, createdAt: '2022-07-01' },
  { id: 3, soVanBangId: 2, quyetDinhId: 2, createdAt: '2023-05-01' },
  { id: 4, soVanBangId: 3, quyetDinhId: 3, createdAt: '2024-02-01' },
  { id: 5, soVanBangId: 2, quyetDinhId: 2, createdAt: '2023-06-01' },
  { id: 6, soVanBangId: 4, quyetDinhId: 4, createdAt: '2024-07-01' },
  { id: 7, soVanBangId: 4, quyetDinhId: 4, createdAt: '2024-08-01' },
];

const recentActivities = [
  {
    time: '08:30',
    title: 'Thêm mới văn bằng vào Sổ D',
    desc: 'Hệ thống đã ghi nhận 2 văn bằng mới.',
  },
  {
    time: '10:15',
    title: 'Cập nhật quyết định QD-04',
    desc: 'Bổ sung thông tin ngày ban hành và phạm vi áp dụng.',
  },
  {
    time: '13:45',
    title: 'Tra cứu tăng mạnh',
    desc: 'Số lượt tra cứu trong ngày tăng 18% so với hôm qua.',
  },
  {
    time: '16:10',
    title: 'Đồng bộ dữ liệu hoàn tất',
    desc: 'Dữ liệu sổ văn bằng đã được đồng bộ thành công.',
  },
];

const DashboardPage = () => {
  const totalLookup = useMemo(
    () => quyetDinhList.reduce((sum, item) => sum + (item.tongLuotTraCuu || 0), 0),
    [],
  );

  const activeDecisionCount = useMemo(
    () => quyetDinhList.filter((item) => item.trangThai === 'Đang áp dụng').length,
    [],
  );

  const yearStats = useMemo<YearCountItem[]>(() => {
    const map = new Map<string, number>();

    vanBangList.forEach((item) => {
      const qd = quyetDinhList.find((q) => q.id === item.quyetDinhId);
      const year =
        qd?.ngayBanHanh?.slice(0, 4) || item?.createdAt?.slice(0, 4) || 'Khác';

      map.set(year, (map.get(year) || 0) + 1);
    });

    return Array.from(map.entries()).map(([year, count]) => ({
      year,
      count,
    }));
  }, []);

  const lookupDonutData: DonutItem[] = quyetDinhList.map((item) => ({
    name: item.soQuyetDinh,
    value: item.tongLuotTraCuu,
  }));

  const soVanBangDonutData: DonutItem[] = soVanBangList.map((so) => {
    const count = vanBangList.filter((vb) => vb.soVanBangId === so.id).length;

    return {
      name: so.tenSo,
      value: count,
    };
  });

  const monthlyTrendOption = {
    color: ['#E58A5A', '#F3B38A'],
    tooltip: { trigger: 'axis' },
    grid: {
      left: 24,
      right: 24,
      top: 36,
      bottom: 24,
      containLabel: true,
    },
    legend: {
      top: 0,
      textStyle: {
        color: '#7B6A58',
      },
    },
    xAxis: {
      type: 'category',
      data: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'],
      axisLine: {
        lineStyle: { color: '#E8DCCF' },
      },
      axisLabel: {
        color: '#7B6A58',
      },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: {
          color: '#F1E7DE',
          type: 'dashed',
        },
      },
      axisLabel: {
        color: '#9B8A78',
      },
    },
    series: [
      {
        name: 'Văn bằng',
        type: 'bar',
        barWidth: 22,
        data: [5, 8, 6, 10, 12, 9, 14, 11],
        itemStyle: {
          borderRadius: [8, 8, 0, 0],
        },
      },
      {
        name: 'Tra cứu',
        type: 'line',
        smooth: true,
        data: [20, 32, 28, 40, 36, 48, 52, 45],
        symbolSize: 8,
      },
    ],
  };

  const columnOption = {
    color: ['#E58A5A'],
    tooltip: { trigger: 'axis' },
    grid: {
      left: 24,
      right: 16,
      top: 30,
      bottom: 24,
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: yearStats.map((i) => i.year),
      axisLine: {
        lineStyle: {
          color: '#E8DCCF',
        },
      },
      axisLabel: {
        color: '#7B6A58',
      },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: {
        lineStyle: {
          color: '#F1E7DE',
          type: 'dashed',
        },
      },
      axisLabel: {
        color: '#9B8A78',
      },
    },
    series: [
      {
        type: 'bar',
        barWidth: 36,
        data: yearStats.map((i) => i.count),
        label: {
          show: true,
          position: 'top',
          color: '#8C5A3C',
          fontWeight: 600,
        },
        itemStyle: {
          borderRadius: [10, 10, 0, 0],
        },
      },
    ],
  };

  const buildDonutOption = (data: DonutItem[], title: string) => ({
    color: CHART_COLORS,
    tooltip: { trigger: 'item' },
    legend: {
      bottom: 0,
      textStyle: {
        color: '#7B6A58',
        fontSize: 12,
      },
    },
    series: [
      {
        name: title,
        type: 'pie',
        radius: ['52%', '72%'],
        center: ['50%', '42%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: '#FFF9F5',
          borderWidth: 4,
        },
        label: {
          show: true,
          color: '#6B5B4D',
          formatter: '{b}\n{c}',
        },
        labelLine: {
          lineStyle: {
            color: '#CBB7A5',
          },
        },
        data,
      },
    ],
  });

  const decisionColumns = [
    {
      title: 'Số quyết định',
      dataIndex: 'soQuyetDinh',
      key: 'soQuyetDinh',
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh',
      key: 'ngayBanHanh',
    },
    {
      title: 'Lượt tra cứu',
      dataIndex: 'tongLuotTraCuu',
      key: 'tongLuotTraCuu',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      render: (value: string) =>
        value === 'Đang áp dụng' ? (
          <Tag className={styles.successTag}>Đang áp dụng</Tag>
        ) : (
          <Tag className={styles.expiredTag}>Hết hiệu lực</Tag>
        ),
    },
  ];

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.pageHeader}>
        <div className={styles.pageHeaderMain}>
          <div className={styles.pageTitle}>Tổng quan dashboard</div>
          <div className={styles.pageDesc}>
            Giao diện phối màu nhẹ, hiện đại theo phong cách kem – cam pastel
          </div>
        </div>

        <div className={styles.headerHighlight}>
          <div className={styles.headerHighlightLabel}>Hiệu suất hôm nay</div>
          <div className={styles.headerHighlightValue}>+18%</div>
          <div className={styles.headerHighlightSub}>so với ngày hôm qua</div>
        </div>
      </div>

      <Row gutter={[24, 24]} className={styles.statsRow}>
        <Col xs={24} sm={12} xl={6}>
          <Card className={styles.statCard} bordered={false}>
            <div className={styles.statLabel}>Sổ văn bằng</div>
            <div className={styles.statValue}>{soVanBangList.length}</div>
            <div className={styles.statSub}>Đã tạo và đang sử dụng</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className={styles.statCard} bordered={false}>
            <div className={styles.statLabel}>Quyết định</div>
            <div className={styles.statValue}>{quyetDinhList.length}</div>
            <div className={styles.statSub}>{activeDecisionCount} quyết định còn hiệu lực</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className={styles.statCard} bordered={false}>
            <div className={styles.statLabel}>Văn bằng</div>
            <div className={styles.statValue}>{vanBangList.length}</div>
            <div className={styles.statSub}>Tăng 2 hồ sơ trong tháng này</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} xl={6}>
          <Card className={`${styles.statCard} ${styles.statCardAccent}`} bordered={false}>
            <div className={styles.statLabel}>Lượt tra cứu</div>
            <div className={styles.statValue}>{totalLookup}</div>
            <div className={styles.statSub}>Mức truy cập ổn định và tăng nhẹ</div>
          </Card>
        </Col>
      </Row>

      <div className={styles.section}>
        <Row gutter={[24, 24]} align="stretch">
          <Col xs={24} xl={15}>
            <Card title="Xu hướng theo tháng" className={styles.chartCard} bordered={false}>
              <ReactECharts option={monthlyTrendOption} style={{ height: 330 }} />
            </Card>
          </Col>

          <Col xs={24} xl={9}>
            <Card title="Cơ cấu theo sổ" className={styles.chartCard} bordered={false}>
              <ReactECharts
                option={buildDonutOption(soVanBangDonutData, 'Sổ')}
                style={{ height: 330 }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className={styles.section}>
        <Row gutter={[24, 24]} align="stretch">
          <Col xs={24} lg={14}>
            <Card title="Thống kê theo năm" className={styles.chartCard} bordered={false}>
              <ReactECharts option={columnOption} style={{ height: 320 }} />
            </Card>
          </Col>

          <Col xs={24} lg={10}>
            <Card title="Lượt tra cứu theo quyết định" className={styles.chartCard} bordered={false}>
              <ReactECharts
                option={buildDonutOption(lookupDonutData, 'Tra cứu')}
                style={{ height: 320 }}
              />
            </Card>
          </Col>
        </Row>
      </div>

      <div className={styles.section}>
        <Row gutter={[24, 24]} align="stretch">
          <Col xs={24} xl={16}>
            <Card title="Danh sách quyết định nổi bật" className={styles.chartCard} bordered={false}>
              <Table
                rowKey="id"
                columns={decisionColumns}
                dataSource={quyetDinhList}
                pagination={false}
                className={styles.customTable}
              />
            </Card>
          </Col>

          <Col xs={24} xl={8}>
            <Card title="Hoạt động gần đây" className={styles.chartCard} bordered={false}>
              <div className={styles.activityList}>
                {recentActivities.map((item, index) => (
                  <div key={index} className={styles.activityItem}>
                    <div className={styles.activityTime}>{item.time}</div>
                    <div className={styles.activityContent}>
                      <div className={styles.activityTitle}>{item.title}</div>
                      <div className={styles.activityDesc}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.progressBlock}>
                <div className={styles.progressHeader}>
                  <span>Tỷ lệ hoàn tất dữ liệu</span>
                  <span>78%</span>
                </div>
                <Progress
                  percent={78}
                  showInfo={false}
                  strokeColor="#E58A5A"
                  trailColor="#F4E7DC"
                />
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default DashboardPage;