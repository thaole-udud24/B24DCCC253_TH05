export interface IReportSummary {
  totalClub: number;
  totalPending: number;
  totalApproved: number;
  totalRejected: number;
  totalMember: number;
}

export interface IApplicationStatisticByClub {
  clubId: string;
  clubName: string;
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
}