import './chart.css';

export default function PieChart({ data }: any) {
  const total =
    data?.reduce(
      (sum: number, i: any) =>
        sum + i.pendingCount + i.approvedCount + i.rejectedCount,
      0
    ) || 1;

  const pending =
    data?.reduce((s: number, i: any) => s + i.pendingCount, 0) || 0;
  const approved =
    data?.reduce((s: number, i: any) => s + i.approvedCount, 0) || 0;
  const rejected =
    data?.reduce((s: number, i: any) => s + i.rejectedCount, 0) || 0;

  const p1 = (pending / total) * 100;
  const p2 = (approved / total) * 100;

  return (
    <div className="pie-container">
      <div
        className="pie-chart tooltip"
        data-title={`Total: ${total}`}
        style={{
          background: `conic-gradient(
            #faad14 0% ${p1}%,
            #52c41a ${p1}% ${p1 + p2}%,
            #ff4d4f ${p1 + p2}% 100%
          )`,
        }}
      />

      <div className="legend">
        <span>🟡 Pending: {pending}</span>
        <span>🟢 Approved: {approved}</span>
        <span>🔴 Rejected: {rejected}</span>
      </div>
    </div>
  );
}