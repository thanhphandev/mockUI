import { KPICard } from "../KPICard";

export default function KPICardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <KPICard title="Tổng số KPI" value="45" trend="up" trendValue="12%" />
      <KPICard title="Đã hoàn thành" value="28" trend="up" trendValue="8%" progress={62} />
      <KPICard title="Đang tiến hành" value="15" trend="neutral" progress={75} />
      <KPICard title="Chậm tiến độ" value="2" trend="down" trendValue="3%" />
    </div>
  );
}
