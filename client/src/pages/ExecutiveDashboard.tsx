import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Award,
  Download,
  FileText,
  BarChart3,
  PieChart,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  Zap,
  CheckCircle,
} from "lucide-react";

export default function ExecutiveDashboard() {
  const companyMetrics = [
    {
      label: "Doanh thu",
      value: "458.5 tỷ",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Tổng KPI đạt",
      value: "87%",
      change: "+5.2%",
      trend: "up",
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Nhân sự",
      value: "1,247",
      change: "+48",
      trend: "up",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Hiệu suất",
      value: "92.3%",
      change: "-2.1%",
      trend: "down",
      icon: Zap,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const departmentPerformance = [
    { name: "Kinh doanh", kpiAchievement: 95, revenue: "125.5 tỷ", growth: "+18.5%", status: "excellent" },
    { name: "Marketing", kpiAchievement: 88, revenue: "45.2 tỷ", growth: "+12.3%", status: "good" },
    { name: "Sản xuất", kpiAchievement: 92, revenue: "185.8 tỷ", growth: "+8.7%", status: "excellent" },
    { name: "R&D", kpiAchievement: 78, revenue: "32.5 tỷ", growth: "+5.2%", status: "average" },
    { name: "Nhân sự", kpiAchievement: 85, revenue: "12.8 tỷ", growth: "+3.1%", status: "good" },
  ];

  const topKPIs = [
    { name: "Tăng doanh thu Q4", progress: 95, target: "50 tỷ", actual: "47.5 tỷ", status: "on-track" },
    { name: "Giảm chi phí vận hành", progress: 88, target: "15%", actual: "13.2%", status: "on-track" },
    { name: "Tăng thị phần", progress: 72, target: "25%", actual: "18%", status: "at-risk" },
    { name: "Độ hài lòng khách hàng", progress: 91, target: "90%", actual: "81.9%", status: "on-track" },
    { name: "Năng suất nhân viên", progress: 65, target: "100%", actual: "65%", status: "at-risk" },
  ];

  const quarterlyTrends = [
    { quarter: "Q1 2024", revenue: 98.5, kpi: 82, growth: 8.2 },
    { quarter: "Q2 2024", revenue: 112.3, kpi: 85, growth: 14.0 },
    { quarter: "Q3 2024", revenue: 125.8, kpi: 88, growth: 12.0 },
    { quarter: "Q4 2024", revenue: 121.9, kpi: 87, growth: -3.1 },
  ];

  const alerts = [
    { type: "warning", message: "3 KPI quan trọng sắp đến deadline", department: "Tất cả phòng ban" },
    { type: "success", message: "Phòng Kinh doanh vượt KPI 95%", department: "Kinh doanh" },
    { type: "info", message: "Báo cáo tháng 12 đã sẵn sàng", department: "Tất cả" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-600 text-white">Xuất sắc</Badge>;
      case "good":
        return <Badge className="bg-blue-600 text-white">Tốt</Badge>;
      case "average":
        return <Badge className="bg-orange-600 text-white">Trung bình</Badge>;
      case "on-track":
        return <Badge className="bg-green-600 text-white">Đúng kế hoạch</Badge>;
      case "at-risk":
        return <Badge className="bg-red-600 text-white">Rủi ro</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-executive-dashboard"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard Lãnh Đạo</h1>
          <p className="text-muted-foreground mt-1">
            Tổng quan hiệu suất toàn công ty
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Excel
          </Button>
        </div>
      </div>

      {/* Company-wide Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {companyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${metric.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className="flex items-center gap-1">
                    {metric.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm font-semibold ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
                <p className="text-2xl font-bold mt-1">{metric.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Alerts */}
      <Card className="border-orange-200 bg-orange-50/50">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div className="flex-1 space-y-1">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span>
                    <span className="font-semibold">{alert.message}</span>
                    <span className="text-muted-foreground ml-2">• {alert.department}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="departments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="departments">
            <Building2 className="w-4 h-4 mr-2" />
            Phòng ban
          </TabsTrigger>
          <TabsTrigger value="kpis">
            <Target className="w-4 h-4 mr-2" />
            KPI quan trọng
          </TabsTrigger>
          <TabsTrigger value="trends">
            <BarChart3 className="w-4 h-4 mr-2" />
            Xu hướng
          </TabsTrigger>
          <TabsTrigger value="overview">
            <PieChart className="w-4 h-4 mr-2" />
            Tổng quan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="departments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hiệu suất theo phòng ban</CardTitle>
              <CardDescription>So sánh KPI achievement và revenue growth</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentPerformance.map((dept, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{dept.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Doanh thu: {dept.revenue}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Tăng trưởng</p>
                          <p className="font-semibold text-green-600">{dept.growth}</p>
                        </div>
                        {getStatusBadge(dept.status)}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">KPI Achievement</span>
                        <span className="font-semibold">{dept.kpiAchievement}%</span>
                      </div>
                      <Progress value={dept.kpiAchievement} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kpis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top 5 KPI quan trọng</CardTitle>
              <CardDescription>Các mục tiêu chiến lược cấp công ty</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topKPIs.map((kpi, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{kpi.name}</h3>
                          {getStatusBadge(kpi.status)}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Mục tiêu: {kpi.target}</span>
                          <span>•</span>
                          <span>Thực tế: {kpi.actual}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">{kpi.progress}%</p>
                      </div>
                    </div>
                    <Progress value={kpi.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng theo quý</CardTitle>
              <CardDescription>Doanh thu, KPI và tăng trưởng theo từng quý</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quarterlyTrends.map((quarter, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold">{quarter.quarter}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        {quarter.growth >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        )}
                        <span className={`font-semibold ${quarter.growth >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {quarter.growth >= 0 ? "+" : ""}{quarter.growth}%
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Doanh thu</p>
                        <p className="text-lg font-bold">{quarter.revenue} tỷ</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">KPI đạt</p>
                        <p className="text-lg font-bold">{quarter.kpi}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Tăng trưởng</p>
                        <p className="text-lg font-bold">{quarter.growth}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Phân bổ KPI theo trạng thái</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Hoàn thành</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">156</span>
                      <span className="text-sm text-muted-foreground">(65%)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      <span>Đang thực hiện</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">68</span>
                      <span className="text-sm text-muted-foreground">(28%)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="w-5 h-5 text-red-600" />
                      <span>Rủi ro</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">16</span>
                      <span className="text-sm text-muted-foreground">(7%)</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân bổ nhân sự</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentPerformance.map((dept, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">{dept.name}</span>
                        <span className="text-sm font-semibold">
                          {Math.round((dept.kpiAchievement / 500) * 1247)} người
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${(dept.kpiAchievement / 500) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
