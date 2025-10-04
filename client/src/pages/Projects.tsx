import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { FolderKanban, Plus, Search, Filter, MoreVertical, Users, Calendar, Target, TrendingUp, Clock, CheckCircle2, AlertCircle, Pause } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { TwoFactorDialog } from "@/components/TwoFactorDialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "completed" | "at-risk";
  progress: number;
  startDate: string;
  endDate: string;
  team: { name: string; avatar: string }[];
  kpiCount: number;
  tasksCompleted: number;
  tasksTotal: number;
  department: string;
  priority: "high" | "medium" | "low";
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Tối ưu hiệu suất bán hàng Q1",
    description: "Cải thiện quy trình bán hàng và tăng conversion rate",
    status: "active",
    progress: 65,
    startDate: "01/01/2024",
    endDate: "31/03/2024",
    team: [
      { name: "Nguyễn Văn A", avatar: "A" },
      { name: "Trần Thị B", avatar: "B" },
      { name: "Lê Văn C", avatar: "C" }
    ],
    kpiCount: 8,
    tasksCompleted: 15,
    tasksTotal: 23,
    department: "Sales",
    priority: "high"
  },
  {
    id: "2",
    name: "Chuyển đổi số văn phòng",
    description: "Áp dụng các công cụ số hóa trong quy trình làm việc",
    status: "active",
    progress: 42,
    startDate: "15/01/2024",
    endDate: "30/06/2024",
    team: [
      { name: "Phạm Thị D", avatar: "D" },
      { name: "Hoàng Văn E", avatar: "E" }
    ],
    kpiCount: 12,
    tasksCompleted: 8,
    tasksTotal: 19,
    department: "IT",
    priority: "medium"
  },
  {
    id: "3",
    name: "Chiến dịch Marketing Online",
    description: "Tăng độ nhận diện thương hiệu trên các kênh digital",
    status: "at-risk",
    progress: 28,
    startDate: "01/02/2024",
    endDate: "31/05/2024",
    team: [
      { name: "Vũ Thị F", avatar: "F" },
      { name: "Đặng Văn G", avatar: "G" },
      { name: "Ngô Thị H", avatar: "H" }
    ],
    kpiCount: 6,
    tasksCompleted: 5,
    tasksTotal: 18,
    department: "Marketing",
    priority: "high"
  },
  {
    id: "4",
    name: "Cải thiện quy trình HR",
    description: "Tối ưu hóa quy trình tuyển dụng và onboarding",
    status: "completed",
    progress: 100,
    startDate: "01/12/2023",
    endDate: "31/01/2024",
    team: [
      { name: "Bùi Văn I", avatar: "I" },
      { name: "Lý Thị K", avatar: "K" }
    ],
    kpiCount: 5,
    tasksCompleted: 12,
    tasksTotal: 12,
    department: "HR",
    priority: "low"
  },
  {
    id: "5",
    name: "Mở rộng thị trường miền Nam",
    description: "Thiết lập network và đối tác kinh doanh khu vực phía Nam",
    status: "paused",
    progress: 35,
    startDate: "01/11/2023",
    endDate: "30/04/2024",
    team: [
      { name: "Mai Văn L", avatar: "L" }
    ],
    kpiCount: 10,
    tasksCompleted: 7,
    tasksTotal: 20,
    department: "Business Development",
    priority: "medium"
  }
];

const statusConfig = {
  active: { label: "Đang thực hiện", color: "bg-blue-500/10 text-blue-700 border-blue-200", icon: Clock },
  paused: { label: "Tạm dừng", color: "bg-yellow-500/10 text-yellow-700 border-yellow-200", icon: Pause },
  completed: { label: "Hoàn thành", color: "bg-green-500/10 text-green-700 border-green-200", icon: CheckCircle2 },
  "at-risk": { label: "Có rủi ro", color: "bg-red-500/10 text-red-700 border-red-200", icon: AlertCircle }
};

const priorityConfig = {
  high: { label: "Cao", color: "bg-red-500 text-white" },
  medium: { label: "Trung bình", color: "bg-yellow-500 text-white" },
  low: { label: "Thấp", color: "bg-gray-500 text-white" }
};

export default function Projects() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [show2FADialog, setShow2FADialog] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockProjects.length,
    active: mockProjects.filter(p => p.status === "active").length,
    completed: mockProjects.filter(p => p.status === "completed").length,
    atRisk: mockProjects.filter(p => p.status === "at-risk").length
  };

  const handleDeleteClick = (project: Project) => {
    setProjectToDelete(project);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    setShowDeleteConfirm(false);
    setShow2FADialog(true);
  };

  const handle2FAVerified = () => {
    if (projectToDelete) {
      console.log("Deleting project:", projectToDelete.id);
      // In production: call API to delete project
      setProjectToDelete(null);
    }
  };

  const handleViewDetail = (projectId: string) => {
    setLocation(`/projects/${projectId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-projects"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <FolderKanban className="w-8 h-8 text-primary" />
            Quản lý Dự án
          </h1>
          <p className="text-muted-foreground mt-1">
            Theo dõi và quản lý các dự án liên kết với KPI
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-project">
          <Plus className="w-4 h-4" />
          Tạo Dự án Mới
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng dự án
            </CardTitle>
            <FolderKanban className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Đang thực hiện
            </CardTitle>
            <Clock className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Hoàn thành
            </CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Có rủi ro
            </CardTitle>
            <AlertCircle className="w-4 h-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.atRisk}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm dự án..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-project"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="active">Đang thực hiện</SelectItem>
                <SelectItem value="paused">Tạm dừng</SelectItem>
                <SelectItem value="completed">Hoàn thành</SelectItem>
                <SelectItem value="at-risk">Có rủi ro</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Lọc nâng cao
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Projects View Tabs */}
      <Tabs defaultValue="grid" className="space-y-4">
        <TabsList>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="table">Table View</TabsTrigger>
        </TabsList>

        <TabsContent value="grid" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const StatusIcon = statusConfig[project.status].icon;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div 
                          className="flex-1 cursor-pointer"
                          onClick={() => handleViewDetail(project.id)}
                        >
                          <CardTitle className="text-lg mb-2">{project.name}</CardTitle>
                          <CardDescription className="line-clamp-2">
                            {project.description}
                          </CardDescription>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="shrink-0">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewDetail(project.id)}>
                              Xem chi tiết
                            </DropdownMenuItem>
                            <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => handleDeleteClick(project)}
                            >
                              Xóa dự án
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Status & Priority */}
                      <div className="flex items-center gap-2">
                        <Badge className={statusConfig[project.status].color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig[project.status].label}
                        </Badge>
                        <Badge className={priorityConfig[project.priority].color}>
                          {priorityConfig[project.priority].label}
                        </Badge>
                      </div>

                      {/* Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Tiến độ</span>
                          <span className="font-semibold">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <Target className="w-4 h-4 text-primary" />
                          <span className="font-medium">{project.kpiCount}</span>
                          <span className="text-muted-foreground text-xs">KPI</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                          <span className="font-medium">{project.tasksCompleted}/{project.tasksTotal}</span>
                          <span className="text-muted-foreground text-xs">Tasks</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-blue-500" />
                          <span className="font-medium">{project.team.length}</span>
                          <span className="text-muted-foreground text-xs">People</span>
                        </div>
                      </div>

                      {/* Timeline */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{project.startDate} - {project.endDate}</span>
                      </div>

                      {/* Team Avatars */}
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {project.team.slice(0, 3).map((member, idx) => (
                            <Avatar key={idx} className="w-8 h-8 border-2 border-background">
                              <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
                                {member.avatar}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {project.team.length > 3 && (
                            <Avatar className="w-8 h-8 border-2 border-background bg-muted">
                              <AvatarFallback className="text-xs font-medium">
                                +{project.team.length - 3}
                              </AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground ml-2">
                          {project.department}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="table" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50 border-b">
                    <tr>
                      <th className="text-left p-4 font-semibold">Dự án</th>
                      <th className="text-left p-4 font-semibold">Trạng thái</th>
                      <th className="text-left p-4 font-semibold">Tiến độ</th>
                      <th className="text-left p-4 font-semibold">KPI</th>
                      <th className="text-left p-4 font-semibold">Tasks</th>
                      <th className="text-left p-4 font-semibold">Team</th>
                      <th className="text-left p-4 font-semibold">Deadline</th>
                      <th className="text-right p-4 font-semibold">Hành động</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProjects.map((project) => {
                      const StatusIcon = statusConfig[project.status].icon;
                      return (
                        <tr key={project.id} className="border-b hover:bg-muted/30 transition-colors">
                          <td className="p-4">
                            <div>
                              <div className="font-medium">{project.name}</div>
                              <div className="text-sm text-muted-foreground">{project.department}</div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge className={statusConfig[project.status].color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig[project.status].label}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <Progress value={project.progress} className="h-2 w-20" />
                              <span className="text-sm font-medium">{project.progress}%</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge variant="outline">{project.kpiCount} KPIs</Badge>
                          </td>
                          <td className="p-4">
                            <span className="text-sm">
                              {project.tasksCompleted}/{project.tasksTotal}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex -space-x-2">
                              {project.team.slice(0, 3).map((member, idx) => (
                                <Avatar key={idx} className="w-7 h-7 border-2 border-background">
                                  <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
                                    {member.avatar}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 text-sm text-muted-foreground">
                            {project.endDate}
                          </td>
                          <td className="p-4 text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewDetail(project.id)}>
                                  Xem chi tiết
                                </DropdownMenuItem>
                                <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem 
                                  className="text-destructive"
                                  onClick={() => handleDeleteClick(project)}
                                >
                                  Xóa dự án
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa dự án</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa dự án <strong>"{projectToDelete?.name}"</strong>?
              <br /><br />
              Hành động này sẽ:
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Xóa vĩnh viễn dự án và tất cả dữ liệu liên quan</li>
                <li>Hủy liên kết với {projectToDelete?.kpiCount} KPI</li>
                <li>Xóa {projectToDelete?.tasksTotal} task đang theo dõi</li>
              </ul>
              <br />
              <strong className="text-destructive">⚠️ Không thể hoàn tác hành động này!</strong>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Tiếp tục xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 2FA Dialog */}
      <TwoFactorDialog
        open={show2FADialog}
        onOpenChange={setShow2FADialog}
        onVerified={handle2FAVerified}
        title="Xác thực xóa dự án"
        description={`Để xóa dự án "${projectToDelete?.name}", vui lòng xác thực danh tính của bạn`}
        actionType="delete"
      />
    </motion.div>
  );
}
