import { KPITable } from "../KPITable";

export default function KPITableExample() {
  const mockKPIs = [
    {
      id: "1",
      name: "Tăng trưởng người dùng hàng tháng",
      owner: "Nguyễn Thị Mai",
      department: "Phòng Kinh Doanh",
      status: "Đang tiến hành",
      currentProgress: 75,
      deadline: "31/12/2024",
    },
    {
      id: "2",
      name: "Doanh thu Q4 2024",
      owner: "Trần Văn A",
      department: "Phòng Kinh Doanh",
      status: "Đang tiến hành",
      currentProgress: 60,
      deadline: "31/12/2024",
    },
    {
      id: "3",
      name: "Tuyển dụng nhân sự",
      owner: "Lê Thị B",
      department: "Phòng Nhân sự",
      status: "Chậm tiến độ",
      currentProgress: 40,
      deadline: "15/12/2024",
    },
  ];

  return (
    <div className="p-6">
      <KPITable 
        kpis={mockKPIs}
        onViewDetail={(id) => console.log('View detail:', id)}
        onEdit={(id) => console.log('Edit:', id)}
        onDelete={(id) => console.log('Delete:', id)}
      />
    </div>
  );
}
