import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { 
  FolderKanban, ArrowLeft, Edit, Trash2, MoreVertical, Users, 
  Target, CheckCircle2, Calendar, Clock, TrendingUp, AlertCircle,
  MessageSquare, Paperclip, Plus, Play, Pause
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

export default function ProjectDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const projectId = params.id;

  // Mock data
  const project = {
    id: projectId || "1",
    name: "Tối ưu hiệu suất bán hàng Q1",
    description: "Cải thiện quy trình bán hàng và tăng conversion rate thông qua việc áp dụng các công cụ CRM hiện đại và đào tạo kỹ năng cho đội ngũ sales.",
    status: "active" as const,
    progress: 65,
    startDate: "01/01/2024",
    endDate: "31/03/2024",
    department: "Sales",
    priority: "high" as const,
    budget: "500,000,000 VNĐ",
    owner: { name: "Trần Văn Manager", avatar: "TM" },
    team: [
      { name: "Nguyễn Văn A", avatar: "A", role: "Developer" },
      { name: "Trần Thị B", avatar: "B", role: "Designer" },
      { name: "Lê Văn C", avatar: "C", role: "QA" }
    ],
    kpis: [
      { id: "1", name: "Tăng conversion rate", target: 25, current: 18, unit: "%" },
      { id: "2", name: "Số leads mới", target: 500, current: 320, unit: "leads" },
      { id: "3", name: "Giá trị deal trung bình", target: 50000000, current: 42000000, unit: "VNĐ" }
    ],
    tasks: [
      { id: "1", name: "Nghiên cứu thị trường", status: "completed", assignee: "Nguyễn Văn A" },
      { id: "2", name: "Triển khai CRM", status: "in-progress", assignee: "Trần Thị B" },
      { id: "3", name: "Đào tạo sales team", status: "in-progress", assignee: "Lê Văn C" },
      { id: "4", name: "Tối ưu quy trình", status: "pending", assignee: "Nguyễn Văn A" }
    ],
    milestones: [
      { name: "Kickoff meeting", date: "01/01/2024", completed: true },
      { name: "Research complete", date: "15/01/2024", completed: true },
      { name: "CRM deployment", date: "01/02/2024", completed: false },
      { name: "Training complete", date: "15/02/2024", completed: false },
      { name: "Final review", date: "31/03/2024", completed: false }
    ],
    updates: [
      { date: "10/02/2024", author: "Trần Văn Manager", content: "CRM đã được triển khai 70%, dự kiến hoàn thành tuần sau." },
      { date: "05/02/2024", author: "Nguyễn Văn A", content: "Hoàn thành nghiên cứu thị trường, đã có báo cáo chi tiết." }
    ]
  };

  const statusConfig = {
    active: { label: "Đang thực hiện", color: "bg-blue-500/10 text-blue-700 border-blue-200" },
    paused: { label: "Tạm dừng", color: "bg-yellow-500/10 text-yellow-700 border-yellow-200" },
    completed: { label: "Hoàn thành", color: "bg-green-500/10 text-green-700 border-green-200" },
    "at-risk": { label: "Có rủi ro", color: "bg-red-500/10 text-red-700 border-red-200" }
  };

  const priorityConfig = {
    high: { label: "Cao", color: "bg-red-500" },
    medium: { label: "Trung bình", color: "bg-yellow-500" },
    low: { label: "Thấp", color: "bg-gray-500" }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-project-detail"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-3">
          <Button 
            variant="ghost" 
            className="gap-2 -ml-2" 
            onClick={() => setLocation("/projects")}
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </Button>
          
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
              <FolderKanban className="w-8 h-8 text-primary" />
              {project.name}
            </h1>
            <p className="text-muted-foreground mt-2">{project.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className={statusConfig[project.status].color}>
              {statusConfig[project.status].label}
            </Badge>
            <Badge className={`${priorityConfig[project.priority].color} text-white`}>
              Priority: {priorityConfig[project.priority].label}
            </Badge>
            <Badge variant="outline">{project.department}</Badge>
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
                <Play className="w-4 h-4 mr-2" />
                Pause dự án
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Paperclip className="w-4 h-4 mr-2" />
                Đính kèm file
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Xóa dự án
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
              Tiến độ tổng thể
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{project.progress}%</div>
            <Progress value={project.progress} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              KPIs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.kpis.length}</div>
            <p className="text-xs text-muted-foreground">Chỉ tiêu theo dõi</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {project.tasks.filter(t => t.status === "completed").length}/{project.tasks.length}
            </div>
            <p className="text-xs text-muted-foreground">Hoàn thành</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Team
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.team.length}</div>
            <p className="text-xs text-muted-foreground">Thành viên</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="kpis">KPIs</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Project Info */}
            <Card>
              <CardHeader>
                <CardTitle>Thông tin dự án</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Ngày bắt đầu</div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{project.startDate}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Ngày kết thúc</div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="font-medium">{project.endDate}</span>
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Ngân sách</div>
                  <div className="text-lg font-semibold">{project.budget}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Project Owner</div>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {project.owner.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{project.owner.name}</div>
                      <div className="text-sm text-muted-foreground">Manager</div>
                    </div>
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
                    Thêm cập nhật
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.updates.map((update, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{update.author}</span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground">{update.date}</span>
                    </div>
                    <p className="text-sm pl-6">{update.content}</p>
                    {idx < project.updates.length - 1 && <Separator className="mt-4" />}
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
                {project.milestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      milestone.completed ? "bg-green-500" : "bg-gray-300"
                    }`}>
                      {milestone.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{milestone.name}</div>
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
          {project.kpis.map((kpi) => (
            <Card key={kpi.id}>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold">{kpi.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Hiện tại: {kpi.current.toLocaleString()} / Mục tiêu: {kpi.target.toLocaleString()} {kpi.unit}
                      </p>
                    </div>
                    <Badge variant="outline">
                      {Math.round((kpi.current / kpi.target) * 100)}%
                    </Badge>
                  </div>
                  <Progress value={(kpi.current / kpi.target) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {project.tasks.map((task) => (
                  <div key={task.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        task.status === "completed" ? "bg-green-500" : 
                        task.status === "in-progress" ? "bg-blue-500" : "bg-gray-300"
                      }`}>
                        {task.status === "completed" && (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{task.name}</div>
                        <div className="text-sm text-muted-foreground">Assignee: {task.assignee}</div>
                      </div>
                    </div>
                    <Badge variant={
                      task.status === "completed" ? "default" :
                      task.status === "in-progress" ? "secondary" : "outline"
                    }>
                      {task.status === "completed" ? "Hoàn thành" :
                       task.status === "in-progress" ? "Đang thực hiện" : "Chưa bắt đầu"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Thành viên dự án
                <Button size="sm" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Thêm thành viên
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.team.map((member, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border-2 border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{member.name}</div>
                      <div className="text-sm text-muted-foreground">{member.role}</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Xem profile</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử hoạt động</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Timeline feature coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
