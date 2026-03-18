import type { DashboardSummary } from '@/types/vanbang/dashboard';

export async function getDashboardSummary(): Promise<DashboardSummary> {
  return {
    tongSoSoVanBang: 0,
    tongSoQuyetDinh: 0,
    tongSoVanBang: 0,
    tongLuotTraCuu: 0,
  };
}