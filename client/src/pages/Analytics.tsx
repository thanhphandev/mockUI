import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChartCard } from "@/components/ChartCard";
import { KPICard } from "@/components/KPICard";
import { motion } from "framer-motion";
import { chartData, departments, kpis } from "@shared/mockData";
import { Download, TrendingUp, TrendingDown, Activity, Calendar } from "lucide-react";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("month");
  const [selectedDept, setSelectedDept] = useState("all");

  const performanceData = [
    { metric: "Tỷ lệ hoàn thành đúng hạn", value: 85, change: 5, trend: "up" },
    { metric: "Trung bình tiến độ", value: 68, change: -2, trend: "down" },
    { metric: "KPI ưu tiên cao hoàn thành", value: 92, change: 8, trend: "up" },
    { metric: "Thời gian trung bình hoàn thành", value: 24, change: -3, trend: "up", unit: "ngày" },
  ];

  const topPerformers = [
    { name: "Nguyễn Thị Mai", department: "Phòng Kinh Doanh", completed: 12, progress: 95 },
    { name: "Phạm Văn C", department: "Phòng Kỹ Thuật", completed: 10, progress: 92 },
    { name: "Trần Văn A", department: "Phòng Kinh Doanh", completed: 9, progress: 88 },
    { name: "Lê Thị B", department: "Phòng Nhân sự", completed: 8, progress: 85 },
  ];

  const riskKPIs = kpis.filter(kpi => kpi.status === "Chậm tiến độ" || kpi.currentProgress < 50);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-analytics"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Phân Tích Hiệu Suất</h1>
          <p className="text-muted-foreground mt-1">Thống kê chi tiết và xu hướng KPI</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]" data-testid="select-time-range">
              <SelectValue placeholder="Chọn thời gian" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">7 ngày qua</SelectItem>
              <SelectItem value="month">30 ngày qua</SelectItem>
              <SelectItem value="quarter">Quý này</SelectItem>
              <SelectItem value="year">Năm nay</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceData.map((item, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{item.metric}</p>
                  <p className="text-3xl font-bold mt-2">
                    {item.value}
                    {item.unit !== "ngày" && "%"}
                  </p>
                  {item.unit === "ngày" && (
                    <span className="text-sm text-muted-foreground ml-1">ngày</span>
                  )}
                </div>
                {item.trend === "up" ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="flex items-center gap-1 mt-2">
                <span className={`text-sm font-medium ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {item.trend === "up" ? "+" : ""}{item.change}%
                </span>
                <span className="text-sm text-muted-foreground">so với kỳ trước</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Xu hướng hoàn thành KPI"
          type="line"
          data={chartData.monthlyProgress}
          dataKey="value"
          xKey="month"
        />
        <ChartCard
          title="Phân bổ KPI theo phòng ban"
          type="bar"
          data={chartData.departmentKPIs}
          xKey="department"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Top Performers
            </CardTitle>
            <Select value={selectedDept} onValueChange={setSelectedDept}>
              <SelectTrigger className="w-[180px]" data-testid="select-department">
                <SelectValue placeholder="Tất cả phòng ban" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả phòng ban</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>
                    {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="space-y-4">
            {topPerformers.map((performer, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover-elevate">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{performer.name}</p>
                  <p className="text-sm text-muted-foreground">{performer.department}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{performer.completed}</p>
                  <p className="text-xs text-muted-foreground">KPI hoàn thành</p>
                </div>
                <Badge variant="outline" className="font-semibold">
                  {performer.progress}%
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-600" />
              KPI Cần Chú Ý
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskKPIs.map((kpi) => (
              <div key={kpi.id} className="p-3 border rounded-lg space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{kpi.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{kpi.owner}</p>
                  </div>
                  <Badge variant="destructive">{kpi.currentProgress}%</Badge>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>Deadline: {kpi.deadline}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {kpi.priority}
                  </Badge>
                </div>
              </div>
            ))}
            {riskKPIs.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Tất cả KPI đang trong tình trạng tốt</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Phân tích chi tiết theo phòng ban</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <div key={dept.id} className="p-4 border rounded-lg space-y-3">
                <h3 className="font-semibold">{dept.name}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tổng KPI:</span>
                    <span className="font-medium">{dept.kpiCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Thành viên:</span>
                    <span className="font-medium">{dept.members}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trung bình:</span>
                    <span className="font-medium text-green-600">
                      {Math.floor(Math.random() * 30 + 65)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
