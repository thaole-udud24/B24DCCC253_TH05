import { useState } from 'react';

export default function useReportModel() {
  const [summary, setSummary] = useState<any>({});
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    setLoading(true);

    try {
      // 🔥 fake summary
      setSummary({
        total: 120,
        pending: 30,
        approved: 70,
        rejected: 20,
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchChart = async () => {
    setLoading(true);

    try {
      // 🔥 fake chart data
      setChartData([
        {
          clubId: '1',
          clubName: 'CLB IT',
          pendingCount: 10,
          approvedCount: 25,
          rejectedCount: 5,
        },
        {
          clubId: '2',
          clubName: 'CLB Media',
          pendingCount: 8,
          approvedCount: 20,
          rejectedCount: 4,
        },
        {
          clubId: '3',
          clubName: 'CLB Âm nhạc',
          pendingCount: 12,
          approvedCount: 15,
          rejectedCount: 6,
        },
        {
          clubId: '4',
          clubName: 'CLB Thể thao',
          pendingCount: 5,
          approvedCount: 10,
          rejectedCount: 2,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    summary,
    chartData,
    loading,
    fetchSummary,
    fetchChart,
  };
}