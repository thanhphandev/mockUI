import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Activity,
  User,
  Lock,
  LogIn,
  LogOut,
  Shield,
  AlertTriangle,
  Clock,
} from "lucide-react";

export default function AuditLogs() {
  const auditLogs = [
    {
      id: "1",
      timestamp: "2024-12-10 14:30:25",
      user: "Nguyễn Thị Mai",
      action: "Đăng nhập",
      type: "auth",
      ipAddress: "192.168.1.100",
      status: "success",
      details: "Đăng nhập thành công từ Chrome/Windows",
    },
    {
      id: "2",
      timestamp: "2024-12-10 14:28:15",
      user: "Trần Văn A",
      action: "Cập nhật KPI",
      type: "kpi",
      ipAddress: "192.168.1.105",
      status: "success",
      details: "Cập nhật tiến độ KPI 'Doanh thu Q4' lên 78%",
    },
    {
      id: "3",
      timestamp: "2024-12-10 14:25:10",
      user: "Admin",
      action: "Thay đổi phân quyền",
      type: "security",
      ipAddress: "192.168.1.1",
      status: "success",
      details: "Cấp quyền 'Trưởng phòng' cho Lê Thị B",
    },
    {
      id: "4",
      timestamp: "2024-12-10 14:20:45",
      user: "Unknown",
      action: "Đăng nhập thất bại",
      type: "auth",
      ipAddress: "103.45.67.89",
      status: "failed",
      details: "Sai mật khẩu 3 lần liên tiếp",
    },
    {
      id: "5",
      timestamp: "2024-12-10 14:15:30",
      user: "Phạm Văn C",
      action: "Xóa KPI",
      type: "kpi",
      ipAddress: "192.168.1.110",
      status: "success",
      details: "Xóa KPI 'Test KPI Q3 2024'",
    },
    {
      id: "6",
      timestamp: "2024-12-10 14:10:20",
      user: "Nguyễn Thị Mai",
      action: "Tạo người dùng mới",
      type: "user",
      ipAddress: "192.168.1.100",
      status: "success",
      details: "Thêm người dùng 'Hoàng Văn E'",
    },
    {
      id: "7",
      timestamp: "2024-12-10 14:05:15",
      user: "System",
      action: "Backup tự động",
      type: "system",
      ipAddress: "127.0.0.1",
      status: "success",
      details: "Backup database thành công (250MB)",
    },
    {
      id: "8",
      timestamp: "2024-12-10 14:00:00",
      user: "Lê Thị B",
      action: "Đăng xuất",
      type: "auth",
      ipAddress: "192.168.1.108",
      status: "success",
      details: "Đăng xuất bình thường",
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "auth":
        return <Lock className="w-4 h-4" />;
      case "user":
        return <User className="w-4 h-4" />;
      case "kpi":
        return <Activity className="w-4 h-4" />;
      case "security":
        return <Shield className="w-4 h-4" />;
      case "system":
        return <Clock className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "auth":
        return "text-blue-600 bg-blue-50";
      case "user":
        return "text-purple-600 bg-purple-50";
      case "kpi":
        return "text-green-600 bg-green-50";
      case "security":
        return "text-red-600 bg-red-50";
      case "system":
        return "text-gray-600 bg-gray-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const stats = [
    {
      label: "Tổng hoạt động hôm nay",
      value: auditLogs.length,
      icon: Activity,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Đăng nhập thành công",
      value: auditLogs.filter((l) => l.type === "auth" && l.status === "success").length,
      icon: LogIn,
      color: "text-green-600 bg-green-50",
    },
    {
      label: "Cảnh báo bảo mật",
      value: auditLogs.filter((l) => l.status === "failed").length,
      icon: AlertTriangle,
      color: "text-red-600 bg-red-50",
    },
    {
      label: "Thay đổi hệ thống",
      value: auditLogs.filter((l) => l.type === "security" || l.type === "system").length,
      icon: Shield,
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-audit-logs"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Audit Logs</h1>
        <p className="text-muted-foreground mt-1">
          Theo dõi tất cả hoạt động và thay đổi trong hệ thống
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">Tất cả</TabsTrigger>
          <TabsTrigger value="auth">Xác thực</TabsTrigger>
          <TabsTrigger value="kpi">KPI</TabsTrigger>
          <TabsTrigger value="security">Bảo mật</TabsTrigger>
          <TabsTrigger value="failed">Thất bại</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử hoạt động</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLogs.map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(log.type)}`}>
                      {getTypeIcon(log.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{log.action}</p>
                          <p className="text-sm text-muted-foreground">
                            {log.user} • {log.timestamp}
                          </p>
                        </div>
                        <Badge
                          variant={log.status === "success" ? "default" : "destructive"}
                          className="flex-shrink-0"
                        >
                          {log.status === "success" ? "Thành công" : "Thất bại"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{log.details}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>IP: {log.ipAddress}</span>
                        <span>•</span>
                        <Badge variant="outline" className="text-xs capitalize">
                          {log.type}
                        </Badge>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auth">
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động xác thực</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLogs
                  .filter((log) => log.type === "auth")
                  .map((log) => (
                    <div key={log.id} className="flex items-start gap-4 p-4 border rounded-lg">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(log.type)}`}>
                        {log.action.includes("Đăng nhập") ? <LogIn className="w-4 h-4" /> : <LogOut className="w-4 h-4" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{log.action}</p>
                        <p className="text-sm text-muted-foreground">{log.user} • {log.timestamp}</p>
                        <p className="text-sm text-muted-foreground mt-1">{log.details}</p>
                      </div>
                      <Badge variant={log.status === "success" ? "default" : "destructive"}>
                        {log.status === "success" ? "Thành công" : "Thất bại"}
                      </Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kpi">
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động KPI</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {auditLogs.filter((l) => l.type === "kpi").length} hoạt động liên quan đến KPI
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động bảo mật</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {auditLogs.filter((l) => l.type === "security").length} hoạt động bảo mật
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="failed">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="w-5 h-5" />
                Hoạt động thất bại
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {auditLogs
                  .filter((log) => log.status === "failed")
                  .map((log) => (
                    <div key={log.id} className="flex items-start gap-4 p-4 border border-red-200 bg-red-50 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-red-900">{log.action}</p>
                        <p className="text-sm text-red-700">{log.user} • {log.timestamp}</p>
                        <p className="text-sm text-red-700 mt-1">{log.details}</p>
                        <p className="text-xs text-red-600 mt-1">IP: {log.ipAddress}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
