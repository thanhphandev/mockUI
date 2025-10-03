import { KPICard } from "@/components/KPICard";
import { ChartCard } from "@/components/ChartCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { chartData, activities } from "@shared/mockData";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-dashboard"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Tổng quan hệ thống KPI</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Tổng số KPI" value="45" trend="up" trendValue="12%" />
        <KPICard title="Đã hoàn thành" value="28" trend="up" trendValue="8%" progress={62} />
        <KPICard title="Đang tiến hành" value="15" trend="neutral" progress={75} />
        <KPICard title="Chậm tiến độ" value="2" trend="down" trendValue="3%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Tiến độ theo tháng"
          type="line"
          data={chartData.monthlyProgress}
          dataKey="value"
          xKey="month"
        />
        <ChartCard
          title="KPI theo phòng ban"
          type="bar"
          data={chartData.departmentKPIs}
          xKey="department"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard
            title="Phân bổ trạng thái KPI"
            type="pie"
            data={chartData.statusDistribution}
          />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3" data-testid={`activity-${activity.id}`}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.user}`} />
                  <AvatarFallback>{activity.user[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">{activity.action}</span>{" "}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
                <Badge variant="outline">{activity.type === "complete" ? "Hoàn thành" : activity.type === "update" ? "Cập nhật" : "Tạo mới"}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
