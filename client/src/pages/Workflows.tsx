import { useState } from "react";
import { motion } from "framer-motion";
import { Workflow, Plus, Search, Play, Pause, Edit, Trash2, Copy, Clock, CheckCircle2, GitBranch, Zap, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

interface WorkflowType {
  id: string;
  name: string;
  description: string;
  trigger: string;
  status: "active" | "paused" | "draft";
  lastRun?: string;
  successRate: number;
  runsCount: number;
  actions: number;
  category: "approval" | "automation" | "notification" | "integration";
}

const mockWorkflows: WorkflowType[] = [
  {
    id: "1",
    name: "Phê duyệt KPI tự động",
    description: "Tự động gửi yêu cầu phê duyệt KPI mới đến người quản lý",
    trigger: "Khi tạo KPI mới",
    status: "active",
    lastRun: "2 giờ trước",
    successRate: 98,
    runsCount: 145,
    actions: 4,
    category: "approval"
  },
  {
    id: "2",
    name: "Nhắc nhở cập nhật tiến độ",
    description: "Gửi email nhắc nhở nhân viên cập nhật tiến độ KPI hàng tuần",
    trigger: "Thứ 2 hàng tuần, 9:00 AM",
    status: "active",
    lastRun: "1 ngày trước",
    successRate: 100,
    runsCount: 52,
    actions: 3,
    category: "notification"
  },
  {
    id: "3",
    name: "Đồng bộ dữ liệu CRM",
    description: "Tự động đồng bộ dữ liệu KPI bán hàng với hệ thống CRM",
    trigger: "Hàng ngày, 11:59 PM",
    status: "paused",
    lastRun: "3 ngày trước",
    successRate: 85,
    runsCount: 89,
    actions: 5,
    category: "integration"
  },
  {
    id: "4",
    name: "Báo cáo tiến độ tự động",
    description: "Tạo và gửi báo cáo tiến độ KPI cho ban lãnh đạo",
    trigger: "Cuối tháng, 5:00 PM",
    status: "active",
    lastRun: "15 ngày trước",
    successRate: 95,
    runsCount: 12,
    actions: 6,
    category: "automation"
  },
  {
    id: "5",
    name: "Cảnh báo KPI quá hạn",
    description: "Gửi thông báo khi KPI sắp đến deadline hoặc đã quá hạn",
    trigger: "Hàng ngày, 8:00 AM",
    status: "active",
    lastRun: "5 giờ trước",
    successRate: 92,
    runsCount: 203,
    actions: 4,
    category: "notification"
  },
  {
    id: "6",
    name: "Onboarding nhân viên mới",
    description: "Tự động gán KPI cơ bản cho nhân viên mới gia nhập",
    trigger: "Khi thêm user mới",
    status: "draft",
    successRate: 0,
    runsCount: 0,
    actions: 7,
    category: "automation"
  }
];

const statusConfig = {
  active: { label: "Đang chạy", color: "bg-green-500/10 text-green-700 border-green-200", icon: Play },
  paused: { label: "Tạm dừng", color: "bg-yellow-500/10 text-yellow-700 border-yellow-200", icon: Pause },
  draft: { label: "Bản nháp", color: "bg-gray-500/10 text-gray-700 border-gray-200", icon: Edit }
};

const categoryConfig = {
  approval: { label: "Phê duyệt", color: "bg-purple-500/10 text-purple-700 border-purple-200" },
  automation: { label: "Tự động hóa", color: "bg-blue-500/10 text-blue-700 border-blue-200" },
  notification: { label: "Thông báo", color: "bg-orange-500/10 text-orange-700 border-orange-200" },
  integration: { label: "Tích hợp", color: "bg-pink-500/10 text-pink-700 border-pink-200" }
};

export default function Workflows() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredWorkflows = mockWorkflows.filter(workflow => {
    const matchesSearch = workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         workflow.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || workflow.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || workflow.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = {
    total: mockWorkflows.length,
    active: mockWorkflows.filter(w => w.status === "active").length,
    paused: mockWorkflows.filter(w => w.status === "paused").length,
    draft: mockWorkflows.filter(w => w.status === "draft").length
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-workflows"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Workflow className="w-8 h-8 text-primary" />
            Quy trình Tự động
          </h1>
          <p className="text-muted-foreground mt-1">
            Tạo và quản lý các workflow tự động hóa cho KPI
          </p>
        </div>
        <Button className="gap-2" data-testid="button-create-workflow">
          <Plus className="w-4 h-4" />
          Tạo Workflow Mới
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng workflows
            </CardTitle>
            <Workflow className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Đang chạy
            </CardTitle>
            <Play className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tạm dừng
            </CardTitle>
            <Pause className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.paused}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Bản nháp
            </CardTitle>
            <Edit className="w-4 h-4 text-gray-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-600">{stats.draft}</div>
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
                placeholder="Tìm kiếm workflow..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-workflow"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                <SelectItem value="approval">Phê duyệt</SelectItem>
                <SelectItem value="automation">Tự động hóa</SelectItem>
                <SelectItem value="notification">Thông báo</SelectItem>
                <SelectItem value="integration">Tích hợp</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="active">Đang chạy</SelectItem>
                <SelectItem value="paused">Tạm dừng</SelectItem>
                <SelectItem value="draft">Bản nháp</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Workflows List */}
      <div className="space-y-4">
        {filteredWorkflows.map((workflow) => {
          const StatusIcon = statusConfig[workflow.status].icon;
          return (
            <motion.div
              key={workflow.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Zap className="w-6 h-6 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-1">{workflow.name}</h3>
                          <p className="text-sm text-muted-foreground">{workflow.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch checked={workflow.status === "active"} />
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Edit className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                Chỉnh sửa
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Copy className="w-4 h-4 mr-2" />
                                Nhân bản
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <GitBranch className="w-4 h-4 mr-2" />
                                Xem lịch sử
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="w-4 h-4 mr-2" />
                                Xóa workflow
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className={statusConfig[workflow.status].color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusConfig[workflow.status].label}
                        </Badge>
                        <Badge className={categoryConfig[workflow.category].color}>
                          {categoryConfig[workflow.category].label}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <GitBranch className="w-4 h-4" />
                          <span>{workflow.actions} actions</span>
                        </div>
                      </div>

                      {/* Trigger Info */}
                      <div className="flex items-center gap-2 text-sm">
                        <Zap className="w-4 h-4 text-orange-500" />
                        <span className="text-muted-foreground">Trigger:</span>
                        <span className="font-medium">{workflow.trigger}</span>
                      </div>

                      {/* Stats */}
                      {workflow.status !== "draft" && (
                        <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Lần chạy cuối</div>
                            <div className="flex items-center gap-1 text-sm">
                              <Clock className="w-3 h-3 text-muted-foreground" />
                              <span className="font-medium">{workflow.lastRun}</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Tỷ lệ thành công</div>
                            <div className="flex items-center gap-1 text-sm">
                              <CheckCircle2 className="w-3 h-3 text-green-500" />
                              <span className="font-semibold text-green-600">{workflow.successRate}%</span>
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-muted-foreground mb-1">Số lần chạy</div>
                            <div className="text-sm font-semibold">{workflow.runsCount} lần</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredWorkflows.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Workflow className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Không tìm thấy workflow</h3>
            <p className="text-muted-foreground mb-4">
              Thử thay đổi bộ lọc hoặc tạo workflow mới
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Tạo Workflow Mới
            </Button>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
