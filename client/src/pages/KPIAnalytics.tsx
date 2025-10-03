import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  LineChart,
  PieChart,
  Activity,
  Calendar,
  Target,
  AlertCircle,
  CheckCircle,
  Sparkles,
  Download,
  Filter,
} from "lucide-react";
import { useParams } from "wouter";

export default function KPIAnalytics() {
  const { id } = useParams();
  const [timeRange, setTimeRange] = useState("3months");
  const [scenarioValue, setScenarioValue] = useState("65");

  const kpiInfo = {
    id: "kpi_001",
    name: "Tăng doanh thu Q4 2024",
    currentProgress: 65,
    targetValue: 50000000000,
    currentValue: 32500000000,
    startDate: "2024-10-01",
    deadline: "2024-12-31",
  };

  const trendData = [
    { date: "01/10", value: 10, forecast: null },
    { date: "15/10", value: 25, forecast: null },
    { date: "01/11", value: 40, forecast: null },
    { date: "15/11", value: 55, forecast: null },
    { date: "01/12", value: 60, forecast: null },
    { date: "10/12", value: 65, forecast: null },
    { date: "15/12", value: null, forecast: 72 },
    { date: "20/12", value: null, forecast: 78 },
    { date: "25/12", value: null, forecast: 85 },
    { date: "31/12", value: null, forecast: 92 },
  ];

  const comparisonData = [
    { name: "Q1 2024", value: 72, status: "completed" },
    { name: "Q2 2024", value: 85, status: "completed" },
    { name: "Q3 2024", value: 68, status: "completed" },
    { name: "Q4 2024", value: 65, status: "in_progress" },
  ];

  const milestones = [
    {
      id: "1",
      name: "Giai đoạn 1: Khởi động",
      target: 25,
      actual: 25,
      date: "15/10/2024",
      status: "completed",
    },
    {
      id: "2",
      name: "Giai đoạn 2: Tăng tốc",
      target: 50,
      actual: 55,
      date: "15/11/2024",
      status: "completed",
    },
    {
      id: "3",
      name: "Giai đoạn 3: Sprint cuối",
      target: 75,
      actual: 65,
      date: "20/12/2024",
      status: "in_progress",
    },
    {
      id: "4",
      name: "Hoàn thành mục tiêu",
      target: 100,
      actual: 0,
      date: "31/12/2024",
      status: "not_started",
    },
  ];

  const insights = [
    {
      type: "success",
      icon: CheckCircle,
      title: "Tiến độ vượt kế hoạch",
      description: "Bạn đang vượt 10% so với kế hoạch tại giai đoạn 2",
      impact: "positive",
    },
    {
      type: "warning",
      icon: AlertCircle,
      title: "Rủi ro chậm tiến độ",
      description: "Dự đoán chỉ đạt 92% vào deadline nếu tốc độ hiện tại",
      impact: "negative",
    },
    {
      type: "info",
      icon: Sparkles,
      title: "Cơ hội tăng tốc",
      description: "Tăng 5% effort có thể đạt 100% mục tiêu",
      impact: "neutral",
    },
    {
      type: "trend",
      icon: TrendingUp,
      title: "Xu hướng tích cực",
      description: "Tốc độ tăng trưởng ổn định trong 30 ngày qua",
      impact: "positive",
    },
  ];

  const calculateForecast = (current: number, days: number) => {
    const dailyGrowth = 0.5;
    return Math.min(100, current + dailyGrowth * days);
  };

  const getSuccessProbability = (currentProgress: number, daysLeft: number) => {
    const requiredDaily = (100 - currentProgress) / daysLeft;
    const currentDaily = 0.5;
    const probability = Math.min(100, (currentDaily / requiredDaily) * 100);
    return Math.round(probability);
  };

  const successProbability = getSuccessProbability(65, 21);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-analytics"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Phân tích KPI</h1>
          <p className="text-muted-foreground mt-1">{kpiInfo.name}</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 tháng</SelectItem>
              <SelectItem value="3months">3 tháng</SelectItem>
              <SelectItem value="6months">6 tháng</SelectItem>
              <SelectItem value="1year">1 năm</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-blue-600" />
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-2xl font-bold">{kpiInfo.currentProgress}%</p>
            <p className="text-sm text-muted-foreground">Tiến độ hiện tại</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-2xl font-bold">{successProbability}%</p>
            <p className="text-sm text-muted-foreground">Xác suất thành công</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
            <p className="text-2xl font-bold">+0.5%</p>
            <p className="text-sm text-muted-foreground">Tăng trưởng/ngày</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-2xl font-bold">21</p>
            <p className="text-sm text-muted-foreground">Ngày còn lại</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trend" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trend">
            <LineChart className="w-4 h-4 mr-2" />
            Xu hướng
          </TabsTrigger>
          <TabsTrigger value="comparison">
            <BarChart3 className="w-4 h-4 mr-2" />
            So sánh
          </TabsTrigger>
          <TabsTrigger value="forecast">
            <Sparkles className="w-4 h-4 mr-2" />
            Dự đoán
          </TabsTrigger>
          <TabsTrigger value="whatif">
            <Activity className="w-4 h-4 mr-2" />
            What-If
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trend" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Phân tích xu hướng</CardTitle>
              <CardDescription>
                Theo dõi tiến độ thực tế và dự báo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Simulated Chart Area */}
                <div className="h-80 border rounded-lg p-6 bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="flex items-end justify-between h-full gap-2">
                    {trendData.map((point, index) => {
                      const height = point.value || point.forecast || 0;
                      const isForecast = point.value === null;
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div className="flex-1 flex items-end w-full">
                            <div
                              className={`w-full rounded-t transition-all ${
                                isForecast
                                  ? "bg-purple-400 opacity-60 border-2 border-dashed border-purple-600"
                                  : "bg-blue-600"
                              }`}
                              style={{ height: `${height}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {point.date}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-600 rounded" />
                    <span>Thực tế</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-400 border-2 border-dashed border-purple-600 rounded" />
                    <span>Dự báo</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Tốc độ trung bình
                    </p>
                    <p className="text-2xl font-bold">+0.5%/ngày</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Dự kiến hoàn thành
                    </p>
                    <p className="text-2xl font-bold">92%</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Cần tăng tốc
                    </p>
                    <p className="text-2xl font-bold text-orange-600">+0.2%/ngày</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mốc quan trọng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="p-4 border rounded-lg hover:bg-muted/50"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold mb-1">{milestone.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {milestone.date}
                      </p>
                    </div>
                    <Badge
                      variant={
                        milestone.status === "completed"
                          ? "default"
                          : milestone.status === "in_progress"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {milestone.status === "completed"
                        ? "Hoàn thành"
                        : milestone.status === "in_progress"
                        ? "Đang thực hiện"
                        : "Chưa bắt đầu"}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground mb-1">Mục tiêu:</p>
                      <p className="font-semibold">{milestone.target}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground mb-1">Thực tế:</p>
                      <p
                        className={`font-semibold ${
                          milestone.actual >= milestone.target
                            ? "text-green-600"
                            : milestone.actual > 0
                            ? "text-orange-600"
                            : ""
                        }`}
                      >
                        {milestone.actual > 0 ? `${milestone.actual}%` : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>So sánh với các kỳ trước</CardTitle>
              <CardDescription>
                Phân tích hiệu suất qua các quý
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="h-80 border rounded-lg p-6 bg-gradient-to-br from-green-50 to-blue-50">
                  <div className="flex items-end justify-between h-full gap-4">
                    {comparisonData.map((quarter, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div className="flex-1 flex items-end w-full">
                          <div
                            className={`w-full rounded-t ${
                              quarter.status === "completed"
                                ? "bg-green-600"
                                : "bg-blue-600"
                            }`}
                            style={{ height: `${quarter.value}%` }}
                          />
                        </div>
                        <div className="text-center">
                          <p className="font-semibold">{quarter.value}%</p>
                          <p className="text-xs text-muted-foreground">
                            {quarter.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Trung bình các quý
                    </p>
                    <p className="text-2xl font-bold">72.5%</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Quý tốt nhất
                    </p>
                    <p className="text-2xl font-bold text-green-600">Q2: 85%</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      So với Q4
                    </p>
                    <p className="text-2xl font-bold text-orange-600">-7.5%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecast" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dự báo AI</CardTitle>
              <CardDescription>
                Phân tích dự đoán dựa trên dữ liệu lịch sử
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2">Kết quả dự đoán</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Dựa trên xu hướng 3 tháng gần đây và tốc độ hiện tại
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="text-sm text-muted-foreground mb-1">
                          Tiến độ dự kiến vào deadline
                        </p>
                        <p className="text-3xl font-bold text-purple-600">92%</p>
                      </div>
                      <div className="p-4 bg-white rounded-lg border">
                        <p className="text-sm text-muted-foreground mb-1">
                          Độ tin cậy dự đoán
                        </p>
                        <p className="text-3xl font-bold text-green-600">87%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Insights từ AI</h3>
                {insights.map((insight, index) => {
                  const Icon = insight.icon;
                  return (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg ${
                        insight.impact === "positive"
                          ? "bg-green-50 border-green-200"
                          : insight.impact === "negative"
                          ? "bg-red-50 border-red-200"
                          : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Icon
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            insight.impact === "positive"
                              ? "text-green-600"
                              : insight.impact === "negative"
                              ? "text-red-600"
                              : "text-blue-600"
                          }`}
                        />
                        <div>
                          <p className="font-semibold text-sm mb-1">
                            {insight.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {insight.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whatif" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Phân tích What-If</CardTitle>
              <CardDescription>
                Mô phỏng các kịch bản khác nhau để tối ưu kế hoạch
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Giả sử tiến độ hiện tại là:</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="number"
                      value={scenarioValue}
                      onChange={(e) => setScenarioValue(e.target.value)}
                      className="w-32"
                    />
                    <span className="text-sm text-muted-foreground">%</span>
                  </div>
                </div>

                <Button>
                  <Activity className="w-4 h-4 mr-2" />
                  Chạy mô phỏng
                </Button>
              </div>

              <div className="p-6 bg-muted rounded-lg space-y-4">
                <h3 className="font-semibold">Kết quả mô phỏng</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">
                      Kịch bản lạc quan
                    </p>
                    <p className="text-2xl font-bold text-green-600">98%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      +0.7%/ngày
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">
                      Kịch bản hiện tại
                    </p>
                    <p className="text-2xl font-bold text-blue-600">92%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      +0.5%/ngày
                    </p>
                  </div>
                  <div className="p-4 bg-background rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-1">
                      Kịch bản bi quan
                    </p>
                    <p className="text-2xl font-bold text-red-600">85%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      +0.3%/ngày
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <h4 className="font-semibold text-sm">Khuyến nghị hành động</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>
                        Tăng effort 20% để đạt 98% mục tiêu
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>
                        Thêm 2 thành viên vào team để tăng tốc
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                      <span>
                        Nếu giữ nguyên tốc độ, cần điều chỉnh target xuống 92%
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
