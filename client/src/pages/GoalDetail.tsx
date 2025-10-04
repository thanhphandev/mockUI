import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { 
  Target, ArrowLeft, Edit, Trash2, MoreVertical, Users, 
  TrendingUp, Calendar, Clock, CheckCircle2, AlertCircle,
  Plus, BarChart3
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

export default function GoalDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const goalId = params.id;

  // Mock data
  const goal = {
    id: goalId || "1",
    name: "Tăng trưởng doanh thu 30% trong Q1 2024",
    description: "Mục tiêu tăng trưởng doanh thu toàn công ty lên 30% so với cùng kỳ năm trước thông qua việc mở rộng thị trường và cải thiện chất lượng sản phẩm",
    category: "revenue" as const,
    status: "in-progress" as const,
    priority: "high" as const,
    startDate: "01/01/2024",
    endDate: "31/03/2024",
    progress: 65,
    targetValue: 30,
    currentValue: 19.5,
    unit: "%",
    owner: { name: "Ban Giám Đốc", avatar: "BGĐ" },
    department: "Company Wide",
    alignedKPIs: [
      { 
        id: "1", 
        name: "Tăng conversion rate", 
        owner: "Sales Team",
        progress: 72,
        status: "on-track" as const
      },
      { 
        id: "2", 
        name: "Tăng số lượng khách hàng mới", 
        owner: "Marketing Team",
        progress: 58,
        status: "on-track" as const
      },
      { 
        id: "3", 
        name: "Cải thiện chất lượng sản phẩm", 
        owner: "Product Team",
        progress: 45,
        status: "at-risk" as const
      },
      { 
        id: "4", 
        name: "Mở rộng thị trường miền Nam", 
        owner: "Business Dev",
        progress: 35,
        status: "behind" as const
      }
    ],
    milestones: [
      { name: "Kickoff & Planning", date: "05/01/2024", completed: true },
      { name: "Achieve 10% growth", date: "31/01/2024", completed: true },
      { name: "Achieve 20% growth", date: "28/02/2024", completed: false, current: true },
      { name: "Final target 30%", date: "31/03/2024", completed: false }
    ],
    teams: [
      { name: "Sales", members: 12, contribution: 40 },
      { name: "Marketing", members: 8, contribution: 30 },
      { name: "Product", members: 15, contribution: 20 },
      { name: "Business Dev", members: 6, contribution: 10 }
    ],
    updates: [
      { 
        date: "10/02/2024", 
        author: "CEO", 
        content: "Doanh thu tháng 1 đạt 12% growth, vượt kế hoạch. Tiếp tục duy trì momentum.",
        sentiment: "positive" as const
      },
      { 
        date: "05/02/2024", 
        author: "CFO", 
        content: "Cần tăng cường marketing cho sản phẩm mới để đạt target tháng 2.",
        sentiment: "warning" as const
      }
    ],
    metrics: {
      totalRevenue: "15.2B VNĐ",
      growthRate: "19.5%",
      targetGrowth: "30%",
      remainingDays: 45
    }
  };

  const categoryConfig = {
    revenue: { label: "Doanh thu", color: "bg-green-500/10 text-green-700 border-green-200", icon: TrendingUp },
    customer: { label: "Khách hàng", color: "bg-blue-500/10 text-blue-700 border-blue-200", icon: Users },
    quality: { label: "Chất lượng", color: "bg-purple-500/10 text-purple-700 border-purple-200", icon: CheckCircle2 },
    efficiency: { label: "Hiệu suất", color: "bg-orange-500/10 text-orange-700 border-orange-200", icon: BarChart3 }
  };

  const statusConfig = {
    "in-progress": { label: "Đang thực hiện", color: "bg-blue-500/10 text-blue-700 border-blue-200" },
    completed: { label: "Hoàn thành", color: "bg-green-500/10 text-green-700 border-green-200" },
    "at-risk": { label: "Có rủi ro", color: "bg-red-500/10 text-red-700 border-red-200" }
  };

  const kpiStatusConfig = {
    "on-track": { label: "On Track", color: "bg-green-500/10 text-green-700" },
    "at-risk": { label: "At Risk", color: "bg-yellow-500/10 text-yellow-700" },
    "behind": { label: "Behind", color: "bg-red-500/10 text-red-700" }
  };

  const CategoryIcon = categoryConfig[goal.category].icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-goal-detail"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-3">
          <Button 
            variant="ghost" 
            className="gap-2 -ml-2" 
            onClick={() => setLocation("/goals")}
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </Button>
          
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" />
              {goal.name}
            </h1>
            <p className="text-muted-foreground mt-2">{goal.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className={categoryConfig[goal.category].color}>
              <CategoryIcon className="w-3 h-3 mr-1" />
              {categoryConfig[goal.category].label}
            </Badge>
            <Badge className={statusConfig[goal.status].color}>
              {statusConfig[goal.status].label}
            </Badge>
            <Badge variant="outline">{goal.department}</Badge>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Edit className="w-4 h-4" />
            Chỉnh sửa
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Plus className="w-4 h-4 mr-2" />
                Thêm KPI
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BarChart3 className="w-4 h-4 mr-2" />
                Xem báo cáo
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Xóa mục tiêu
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tiến độ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{goal.progress}%</div>
            <Progress value={goal.progress} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Hiện tại / Mục tiêu
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {goal.currentValue}/{goal.targetValue}{goal.unit}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              KPIs liên kết
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goal.alignedKPIs.length}</div>
            <p className="text-xs text-muted-foreground">Chỉ tiêu đóng góp</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Thời gian còn lại
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goal.metrics.remainingDays}</div>
            <p className="text-xs text-muted-foreground">ngày</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="kpis">KPIs ({goal.alignedKPIs.length})</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Goal Info */}
            <Card>
              <CardHeader>
                <CardTitle>Thông tin mục tiêu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Ngày bắt đầu</div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{goal.startDate}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Ngày kết thúc</div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{goal.endDate}</span>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Goal Owner</div>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                        {goal.owner.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{goal.owner.name}</div>
                      <div className="text-sm text-muted-foreground">Leadership</div>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Total Revenue</div>
                    <div className="text-lg font-semibold">{goal.metrics.totalRevenue}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Growth Rate</div>
                    <div className="text-lg font-semibold text-green-600">{goal.metrics.growthRate}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Updates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Cập nhật gần đây
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Thêm
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {goal.updates.map((update, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      {update.sentiment === "positive" ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                      )}
                      <span className="font-medium">{update.author}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{update.date}</span>
                    </div>
                    <p className="text-sm pl-6">{update.content}</p>
                    {idx < goal.updates.length - 1 && <Separator className="mt-4" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Các mốc quan trọng</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {goal.milestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      milestone.completed ? "bg-green-500" : 
                      milestone.current ? "bg-blue-500" : "bg-gray-300"
                    }`}>
                      {milestone.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : milestone.current ? (
                        <Clock className="w-5 h-5 text-white" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className={`font-medium ${milestone.current ? "text-blue-600" : ""}`}>
                        {milestone.name}
                        {milestone.current && <Badge className="ml-2">Hiện tại</Badge>}
                      </div>
                      <div className="text-sm text-muted-foreground">{milestone.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* KPIs Tab */}
        <TabsContent value="kpis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                KPIs đóng góp vào mục tiêu
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Link KPI
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {goal.alignedKPIs.map((kpi) => (
                <div key={kpi.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{kpi.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Owner: {kpi.owner}</p>
                    </div>
                    <Badge className={kpiStatusConfig[kpi.status].color}>
                      {kpiStatusConfig[kpi.status].label}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Tiến độ</span>
                      <span className="font-semibold">{kpi.progress}%</span>
                    </div>
                    <Progress value={kpi.progress} className="h-2" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Teams Tab */}
        <TabsContent value="teams" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Đóng góp theo team</CardTitle>
              <CardDescription>
                Các team tham gia và mức độ đóng góp vào mục tiêu
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {goal.teams.map((team, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                          {team.name.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{team.name}</div>
                        <div className="text-sm text-muted-foreground">{team.members} thành viên</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{team.contribution}%</div>
                      <div className="text-xs text-muted-foreground">Đóng góp</div>
                    </div>
                  </div>
                  <Progress value={team.contribution} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử tiến độ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Timeline chart coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
