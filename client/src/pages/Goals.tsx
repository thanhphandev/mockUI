import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Target, Plus, Calendar, TrendingUp, CheckCircle, AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function Goals() {
  const [, setLocation] = useLocation();

  const goals = [
    {
      id: "1",
      title: "Q4 2024 Revenue Target",
      description: "Đạt doanh thu 50 tỷ đồng trong quý 4/2024",
      target: "50 tỷ",
      current: "38 tỷ",
      progress: 76,
      startDate: "01/10/2024",
      endDate: "31/12/2024",
      status: "in_progress",
      priority: "high",
      kpiCount: 8,
    },
    {
      id: "2",
      title: "Team Expansion 2024",
      description: "Tuyển dụng 50 nhân viên mới trong năm 2024",
      target: "50 người",
      current: "42 người",
      progress: 84,
      startDate: "01/01/2024",
      endDate: "31/12/2024",
      status: "in_progress",
      priority: "medium",
      kpiCount: 5,
    },
    {
      id: "3",
      title: "Customer Satisfaction",
      description: "Đạt mức độ hài lòng khách hàng 95%",
      target: "95%",
      current: "92%",
      progress: 97,
      startDate: "01/07/2024",
      endDate: "31/12/2024",
      status: "on_track",
      priority: "high",
      kpiCount: 6,
    },
    {
      id: "4",
      title: "Market Expansion",
      description: "Mở rộng thị trường sang 3 thành phố lớn",
      target: "3 thành phố",
      current: "1 thành phố",
      progress: 33,
      startDate: "01/09/2024",
      endDate: "31/03/2025",
      status: "at_risk",
      priority: "high",
      kpiCount: 12,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-600">Hoàn thành</Badge>;
      case "on_track":
        return <Badge className="bg-blue-600">Đúng tiến độ</Badge>;
      case "in_progress":
        return <Badge className="bg-amber-600">Đang thực hiện</Badge>;
      case "at_risk":
        return <Badge variant="destructive">Có rủi ro</Badge>;
      default:
        return <Badge variant="outline">Chưa bắt đầu</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">Cao</Badge>;
      case "medium":
        return <Badge variant="default">Trung bình</Badge>;
      case "low":
        return <Badge variant="outline">Thấp</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-goals"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Mục tiêu chiến lược</h1>
          <p className="text-muted-foreground mt-1">Quản lý các mục tiêu dài hạn của tổ chức</p>
        </div>
        <Button data-testid="button-create-goal">
          <Plus className="w-4 h-4 mr-2" />
          Tạo mục tiêu mới
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng mục tiêu</p>
                <p className="text-3xl font-bold mt-2">{goals.length}</p>
              </div>
              <Target className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Đúng tiến độ</p>
                <p className="text-3xl font-bold mt-2 text-green-600">
                  {goals.filter((g) => g.status === "on_track").length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Có rủi ro</p>
                <p className="text-3xl font-bold mt-2 text-red-600">
                  {goals.filter((g) => g.status === "at_risk").length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Trung bình</p>
                <p className="text-3xl font-bold mt-2">
                  {Math.round(goals.reduce((acc, g) => acc + g.progress, 0) / goals.length)}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">Tất cả</TabsTrigger>
          <TabsTrigger value="active">Đang thực hiện</TabsTrigger>
          <TabsTrigger value="completed">Hoàn thành</TabsTrigger>
          <TabsTrigger value="at_risk">Có rủi ro</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover-elevate cursor-pointer" onClick={() => setLocation(`/goals/${goal.id}`)}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Target className="w-5 h-5 text-primary" />
                          <h3 className="font-semibold text-lg">{goal.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{goal.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {getStatusBadge(goal.status)}
                          {getPriorityBadge(goal.priority)}
                          <Badge variant="outline">
                            <Calendar className="w-3 h-3 mr-1" />
                            {goal.startDate} - {goal.endDate}
                          </Badge>
                          <Badge variant="outline">{goal.kpiCount} KPI</Badge>
                        </div>
                      </div>
                      <div className="text-right min-w-[140px]">
                        <p className="text-sm text-muted-foreground mb-1">Tiến độ</p>
                        <p className="text-2xl font-bold mb-2">{goal.progress}%</p>
                        <p className="text-xs text-muted-foreground">
                          {goal.current} / {goal.target}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Progress value={goal.progress} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Bắt đầu: {goal.startDate}</span>
                        <span>Kết thúc: {goal.endDate}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="active">
          <Card>
            <CardContent className="p-12 text-center">
              <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Lọc mục tiêu đang thực hiện</h3>
              <p className="text-muted-foreground">
                {goals.filter((g) => g.status === "in_progress").length} mục tiêu đang được thực hiện
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Chưa có mục tiêu hoàn thành</h3>
              <p className="text-muted-foreground">
                Các mục tiêu đã hoàn thành sẽ hiển thị ở đây
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="at_risk">
          <div className="space-y-4">
            {goals
              .filter((g) => g.status === "at_risk")
              .map((goal) => (
                <Card key={goal.id} className="border-red-200 bg-red-50/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{goal.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{goal.description}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive">Cần chú ý</Badge>
                          <span className="text-sm text-muted-foreground">
                            Tiến độ: {goal.progress}% - Mục tiêu: {goal.target}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
