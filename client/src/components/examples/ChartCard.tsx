import { ChartCard } from "../ChartCard";

export default function ChartCardExample() {
  const lineData = [
    { month: "T7", value: 45 },
    { month: "T8", value: 52 },
    { month: "T9", value: 58 },
    { month: "T10", value: 65 },
    { month: "T11", value: 72 },
    { month: "T12", value: 75 },
  ];

  const barData = [
    { department: "Kinh Doanh", completed: 12, inProgress: 8, delayed: 2 },
    { department: "Nhân sự", completed: 8, inProgress: 5, delayed: 1 },
    { department: "Kỹ Thuật", completed: 15, inProgress: 12, delayed: 3 },
  ];

  const pieData = [
    { name: "Đạt mục tiêu", value: 35 },
    { name: "Đang tiến hành", value: 45 },
    { name: "Chậm tiến độ", value: 15 },
    { name: "Mới bắt đầu", value: 5 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      <ChartCard title="Tiến độ theo tháng" type="line" data={lineData} dataKey="value" xKey="month" />
      <ChartCard title="KPI theo phòng ban" type="bar" data={barData} xKey="department" />
      <div className="lg:col-span-2">
        <ChartCard title="Phân bổ trạng thái KPI" type="pie" data={pieData} />
      </div>
    </div>
  );
}
