import { useState } from 'react';
import type { DashboardSummary } from '@/types/vanbang';
import { getDashboardSummary } from '@/services/VanBang/dashboard';

export default function useDashboardModel() {
  const [summary, setSummary] = useState<DashboardSummary>({
    tongSoSoVanBang: 0,
    tongSoQuyetDinh: 0,
    tongSoVanBang: 0,
    tongLuotTraCuu: 0,
  });
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const res = await getDashboardSummary();
      setSummary(res);
      return res;
    } finally {
      setLoading(false);
    }
  };

  return {
    summary,
    loading,
    fetchSummary,
  };
}