import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { 
  Workflow, ArrowLeft, Edit, Trash2, MoreVertical, Play, Pause, 
  Copy, GitBranch, Zap, Clock, CheckCircle2, AlertCircle, XCircle,
  Settings, Code, Calendar, TrendingUp
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

export default function WorkflowDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const workflowId = params.id;
  const [isActive, setIsActive] = useState(true);

  // Mock data
  const workflow = {
    id: workflowId || "1",
    name: "Phê duyệt KPI tự động",
    description: "Tự động gửi yêu cầu phê duyệt KPI mới đến người quản lý và thông báo cho các bên liên quan",
    category: "approval" as const,
    status: "active" as const,
    trigger: "Khi tạo KPI mới",
    createdAt: "01/01/2024",
    lastModified: "15/02/2024",
    createdBy: "Admin",
    successRate: 98,
    totalRuns: 145,
    lastRun: "2 giờ trước",
    avgExecutionTime: "2.3s",
    actions: [
      { 
        id: "1", 
        type: "condition", 
        name: "Kiểm tra KPI có đủ thông tin",
        description: "Validate các trường bắt buộc",
        status: "success"
      },
      { 
        id: "2", 
        type: "action", 
        name: "Tìm người quản lý",
        description: "Lấy manager từ department",
        status: "success"
      },
      { 
        id: "3", 
        type: "notification", 
        name: "Gửi email phê duyệt",
        description: "Email đến manager với link approve",
        status: "success"
      },
      { 
        id: "4", 
        type: "notification", 
        name: "Thông báo Slack",
        description: "Gửi message vào channel #approvals",
        status: "warning"
      }
    ],
    runs: [
      { id: "1", timestamp: "15/02/2024 14:30", status: "success", duration: "2.1s", trigger: "KPI: Tăng doanh số Q1" },
      { id: "2", timestamp: "15/02/2024 10:15", status: "success", duration: "2.5s", trigger: "KPI: Giảm chi phí vận hành" },
      { id: "3", timestamp: "14/02/2024 16:45", status: "failed", duration: "0.8s", trigger: "KPI: Cải thiện chất lượng" },
      { id: "4", timestamp: "14/02/2024 09:20", status: "success", duration: "2.2s", trigger: "KPI: Tăng sự hài lòng" }
    ],
    config: {
      retryAttempts: 3,
      timeout: 30,
      emailTemplate: "approval_request",
      slackChannel: "#approvals"
    }
  };

  const categoryConfig = {
    approval: { label: "Phê duyệt", color: "bg-purple-500/10 text-purple-700 border-purple-200" },
    automation: { label: "Tự động hóa", color: "bg-blue-500/10 text-blue-700 border-blue-200" },
    notification: { label: "Thông báo", color: "bg-orange-500/10 text-orange-700 border-orange-200" },
    integration: { label: "Tích hợp", color: "bg-pink-500/10 text-pink-700 border-pink-200" }
  };

  const actionTypeIcons: Record<string, any> = {
    condition: AlertCircle,
    action: Zap,
    notification: CheckCircle2
  };

  const statusColors: Record<string, string> = {
    success: "text-green-600",
    warning: "text-yellow-600",
    failed: "text-red-600"
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-workflow-detail"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-3">
          <Button 
            variant="ghost" 
            className="gap-2 -ml-2" 
            onClick={() => setLocation("/workflows")}
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại danh sách
          </Button>
          
          <div>
            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
              <Workflow className="w-8 h-8 text-primary" />
              {workflow.name}
            </h1>
            <p className="text-muted-foreground mt-2">{workflow.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className={categoryConfig[workflow.category].color}>
              {categoryConfig[workflow.category].label}
            </Badge>
            <Badge variant="outline" className="gap-2">
              <Zap className="w-3 h-3" />
              {workflow.actions.length} actions
            </Badge>
            <Badge variant="outline">
              Trigger: {workflow.trigger}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              {isActive ? "Active" : "Paused"}
            </span>
            <Switch checked={isActive} onCheckedChange={setIsActive} />
          </div>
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
                Test workflow
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="w-4 h-4 mr-2" />
                Nhân bản
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Code className="w-4 h-4 mr-2" />
                Xem code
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

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tỷ lệ thành công
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{workflow.successRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">Trong {workflow.totalRuns} lần chạy</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng số lần chạy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{workflow.totalRuns}</div>
            <p className="text-xs text-muted-foreground mt-1">Lần chạy cuối: {workflow.lastRun}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Thời gian TB
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{workflow.avgExecutionTime}</div>
            <p className="text-xs text-muted-foreground mt-1">Thời gian thực thi</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{workflow.actions.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Bước trong workflow</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="workflow" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
          <TabsTrigger value="runs">Lịch sử chạy</TabsTrigger>
          <TabsTrigger value="config">Cấu hình</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        {/* Workflow Tab */}
        <TabsContent value="workflow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                Workflow Steps
              </CardTitle>
              <CardDescription>
                Chuỗi các actions được thực thi khi workflow được trigger
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Trigger */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">Trigger Event</div>
                  <div className="text-sm text-muted-foreground">{workflow.trigger}</div>
                </div>
              </div>

              <div className="ml-6 border-l-2 border-dashed border-muted pl-6 space-y-6">
                {workflow.actions.map((action, idx) => {
                  const Icon = actionTypeIcons[action.type];
                  return (
                    <div key={action.id} className="flex items-start gap-4 relative">
                      <div className="absolute -left-[28px] w-4 h-4 rounded-full bg-background border-2 border-muted" />
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
                        <Icon className={`w-5 h-5 ${statusColors[action.status]}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="font-semibold">{action.name}</div>
                          <Badge variant="outline" className="text-xs">
                            Step {idx + 1}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">{action.description}</div>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={action.status === "success" ? "default" : "secondary"} className="text-xs">
                            {action.status === "success" ? "Working" : "Warning"}
                          </Badge>
                          <span className="text-xs text-muted-foreground">Type: {action.type}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="shrink-0">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })}
              </div>

              {/* End */}
              <div className="flex items-start gap-4 ml-6">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">Workflow Complete</div>
                  <div className="text-sm text-muted-foreground">Kết thúc và ghi log kết quả</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Runs History Tab */}
        <TabsContent value="runs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử thực thi</CardTitle>
              <CardDescription>{workflow.totalRuns} lần chạy gần đây</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {workflow.runs.map((run) => (
                  <div key={run.id} className="p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          run.status === "success" ? "bg-green-500/10" : "bg-red-500/10"
                        }`}>
                          {run.status === "success" ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{run.trigger}</div>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {run.timestamp}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {run.duration}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant={run.status === "success" ? "default" : "destructive"}>
                        {run.status === "success" ? "Success" : "Failed"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Config Tab */}
        <TabsContent value="config" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cấu hình Workflow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm font-medium mb-2">Retry Attempts</div>
                  <div className="text-2xl font-bold">{workflow.config.retryAttempts}</div>
                  <p className="text-xs text-muted-foreground mt-1">Số lần thử lại khi thất bại</p>
                </div>
                <div>
                  <div className="text-sm font-medium mb-2">Timeout</div>
                  <div className="text-2xl font-bold">{workflow.config.timeout}s</div>
                  <p className="text-xs text-muted-foreground mt-1">Thời gian chờ tối đa</p>
                </div>
                <div>
                  <div className="text-sm font-medium mb-2">Email Template</div>
                  <div className="text-lg font-semibold">{workflow.config.emailTemplate}</div>
                  <p className="text-xs text-muted-foreground mt-1">Template được sử dụng</p>
                </div>
                <div>
                  <div className="text-sm font-medium mb-2">Slack Channel</div>
                  <div className="text-lg font-semibold">{workflow.config.slackChannel}</div>
                  <p className="text-xs text-muted-foreground mt-1">Channel nhận thông báo</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="text-sm font-medium">Metadata</div>
                <div className="grid gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created At:</span>
                    <span className="font-medium">{workflow.createdAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Modified:</span>
                    <span className="font-medium">{workflow.lastModified}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created By:</span>
                    <span className="font-medium">{workflow.createdBy}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Analytics charts coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
