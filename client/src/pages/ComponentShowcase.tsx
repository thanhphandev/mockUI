import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "@/components/StatCard";
import { Timeline } from "@/components/Timeline";
import { MetricsGrid } from "@/components/MetricsGrid";
import { motion } from "framer-motion";
import {
  Flag,
  Users,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  MessageCircle,
} from "lucide-react";

export default function ComponentShowcase() {
  const timelineEvents = [
    {
      id: "1",
      title: "KPI đã hoàn thành",
      description: "KPI 'Tăng trưởng doanh thu Q4' đã đạt 100%",
      time: "2 giờ trước",
      type: "success" as const,
      icon: CheckCircle,
    },
    {
      id: "2",
      title: "Cảnh báo deadline",
      description: "KPI 'Tuyển dụng nhân sự' sắp đến hạn trong 3 ngày",
      time: "5 giờ trước",
      type: "warning" as const,
      icon: AlertCircle,
    },
    {
      id: "3",
      title: "Cập nhật tiến độ",
      description: "Nguyễn Thị Mai đã cập nhật tiến độ lên 75%",
      time: "1 ngày trước",
      type: "info" as const,
      icon: TrendingUp,
    },
  ];

  const metrics = [
    { label: "Tổng KPI", value: 45, change: "+12%", changeType: "positive" as const },
    { label: "Đã hoàn thành", value: 28, change: "+8%", changeType: "positive" as const },
    { label: "Đang thực hiện", value: 15, change: "-3%", changeType: "negative" as const },
    { label: "Trung bình tiến độ", value: "68%", change: "+5%", changeType: "positive" as const },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-showcase"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Component Showcase</h1>
        <p className="text-muted-foreground mt-1">
          Thư viện các component UI được sử dụng trong hệ thống
        </p>
      </div>

      <Tabs defaultValue="stats">
        <TabsList>
          <TabsTrigger value="stats">Stat Cards</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="metrics">Metrics Grid</TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>StatCard Component</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Tổng số KPI"
                  value="45"
                  icon={Flag}
                  trend="up"
                  trendValue="12%"
                  description="so với tháng trước"
                  color="primary"
                  index={0}
                />
                <StatCard
                  title="Người dùng hoạt động"
                  value="24"
                  icon={Users}
                  trend="up"
                  trendValue="8%"
                  color="success"
                  index={1}
                />
                <StatCard
                  title="Chậm tiến độ"
                  value="5"
                  icon={Clock}
                  trend="down"
                  trendValue="2"
                  color="warning"
                  index={2}
                />
                <StatCard
                  title="Hoàn thành"
                  value="28"
                  icon={CheckCircle}
                  trend="up"
                  trendValue="15%"
                  color="success"
                  index={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-6">
          <Timeline events={timelineEvents} title="Timeline Component" />
        </TabsContent>

        <TabsContent value="metrics" className="space-y-6">
          <MetricsGrid title="MetricsGrid Component - 3 Columns" metrics={metrics} columns={3} />
          <MetricsGrid title="MetricsGrid Component - 4 Columns" metrics={metrics} columns={4} />
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
