import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Shield,
  CheckCircle,
  AlertTriangle,
  XCircle,
  FileText,
  Users,
  Lock,
  Eye,
  Clock,
  TrendingUp,
  AlertCircle,
  Download,
} from "lucide-react";

export default function ComplianceDashboard() {
  const complianceScore = 87;

  const complianceCategories = [
    {
      id: "1",
      name: "Bảo mật dữ liệu",
      score: 92,
      status: "passed",
      icon: Lock,
      issues: 2,
      lastCheck: "2 giờ trước",
    },
    {
      id: "2",
      name: "Quyền truy cập",
      score: 88,
      status: "passed",
      icon: Users,
      issues: 3,
      lastCheck: "5 giờ trước",
    },
    {
      id: "3",
      name: "Kiểm toán",
      score: 95,
      status: "passed",
      icon: Eye,
      issues: 1,
      lastCheck: "1 ngày trước",
    },
    {
      id: "4",
      name: "Lưu trữ dữ liệu",
      score: 75,
      status: "warning",
      icon: FileText,
      issues: 8,
      lastCheck: "3 giờ trước",
    },
  ];

  const complianceIssues = [
    {
      id: "1",
      title: "Quyền truy cập không được xác thực",
      description: "5 người dùng có quyền truy cập vượt quá mức cần thiết",
      severity: "high",
      category: "Quyền truy cập",
      status: "open",
      createdAt: "2 giờ trước",
    },
    {
      id: "2",
      title: "Dữ liệu chưa được mã hóa",
      description: "23 file dữ liệu nhạy cảm chưa được mã hóa",
      severity: "critical",
      category: "Bảo mật dữ liệu",
      status: "open",
      createdAt: "5 giờ trước",
    },
    {
      id: "3",
      title: "Log audit thiếu sót",
      description: "Không có log cho 3 hành động quan trọng",
      severity: "medium",
      category: "Kiểm toán",
      status: "in_progress",
      createdAt: "1 ngày trước",
    },
    {
      id: "4",
      title: "Thời gian lưu trữ quá hạn",
      description: "156 bản ghi đã vượt quá thời gian lưu trữ quy định",
      severity: "high",
      category: "Lưu trữ dữ liệu",
      status: "open",
      createdAt: "2 ngày trước",
    },
    {
      id: "5",
      title: "Thiếu xác thực hai yếu tố",
      description: "12 tài khoản admin chưa bật 2FA",
      severity: "critical",
      category: "Bảo mật dữ liệu",
      status: "open",
      createdAt: "3 ngày trước",
    },
  ];

  const regulations = [
    {
      id: "1",
      name: "GDPR",
      description: "General Data Protection Regulation",
      compliance: 89,
      status: "compliant",
    },
    {
      id: "2",
      name: "ISO 27001",
      description: "Information Security Management",
      compliance: 92,
      status: "compliant",
    },
    {
      id: "3",
      name: "SOC 2",
      description: "Service Organization Control",
      compliance: 78,
      status: "partial",
    },
    {
      id: "4",
      name: "PDPA",
      description: "Personal Data Protection Act",
      compliance: 85,
      status: "compliant",
    },
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return (
          <Badge variant="destructive" className="bg-red-600">
            Nghiêm trọng
          </Badge>
        );
      case "high":
        return <Badge variant="destructive">Cao</Badge>;
      case "medium":
        return <Badge variant="secondary">Trung bình</Badge>;
      case "low":
        return <Badge variant="outline">Thấp</Badge>;
      default:
        return <Badge variant="outline">{severity}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return (
          <Badge variant="outline" className="border-red-600 text-red-600">
            Chưa xử lý
          </Badge>
        );
      case "in_progress":
        return (
          <Badge variant="outline" className="border-blue-600 text-blue-600">
            Đang xử lý
          </Badge>
        );
      case "resolved":
        return (
          <Badge variant="outline" className="border-green-600 text-green-600">
            Đã giải quyết
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      case "failed":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-compliance"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Tuân thủ quy định</h1>
          <p className="text-muted-foreground mt-1">
            Giám sát và quản lý tuân thủ các tiêu chuẩn
          </p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Xuất báo cáo
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Điểm tuân thủ</p>
                <h2 className="text-4xl font-bold">{complianceScore}%</h2>
              </div>
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <Progress value={complianceScore} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">
              Tốt hơn 12% so với tháng trước
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <TrendingUp className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-2xl font-bold">23</p>
            <p className="text-sm text-muted-foreground">Yêu cầu đạt chuẩn</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
              <Clock className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold">14</p>
            <p className="text-sm text-muted-foreground">Vấn đề cần xử lý</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Tuân thủ theo danh mục</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {complianceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  className="flex items-center gap-4 p-4 border rounded-lg"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold">{category.name}</h3>
                      {getComplianceIcon(category.status)}
                    </div>
                    <Progress value={category.score} className="h-1.5 mb-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{category.score}% hoàn thành</span>
                      <span>{category.issues} vấn đề</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tuân thủ các quy định</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {regulations.map((regulation) => (
              <div
                key={regulation.id}
                className="p-4 border rounded-lg space-y-2"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{regulation.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {regulation.description}
                    </p>
                  </div>
                  <Badge
                    variant={
                      regulation.status === "compliant"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {regulation.status === "compliant"
                      ? "Đạt chuẩn"
                      : "Một phần"}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={regulation.compliance} className="flex-1 h-1.5" />
                  <span className="text-sm font-semibold">
                    {regulation.compliance}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vấn đề tuân thủ</CardTitle>
          <CardDescription>Các vấn đề cần được xử lý</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">Tất cả (14)</TabsTrigger>
              <TabsTrigger value="critical">Nghiêm trọng (2)</TabsTrigger>
              <TabsTrigger value="high">Cao (3)</TabsTrigger>
              <TabsTrigger value="open">Chưa xử lý (9)</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3 mt-4">
              {complianceIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{issue.title}</h3>
                        {getSeverityBadge(issue.severity)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {issue.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          {issue.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {issue.createdAt}
                        </span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      {getStatusBadge(issue.status)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Xem chi tiết
                    </Button>
                    <Button size="sm">Xử lý ngay</Button>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lịch sử kiểm tra</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                date: "10/12/2024 14:30",
                type: "Kiểm tra tự động",
                result: "Passed",
                issues: 2,
              },
              {
                date: "09/12/2024 14:30",
                type: "Kiểm tra thủ công",
                result: "Passed",
                issues: 0,
              },
              {
                date: "08/12/2024 14:30",
                type: "Kiểm tra tự động",
                result: "Warning",
                issues: 5,
              },
              {
                date: "07/12/2024 14:30",
                type: "Kiểm tra tự động",
                result: "Passed",
                issues: 1,
              },
            ].map((check, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  {check.result === "Passed" ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  )}
                  <div>
                    <p className="font-semibold text-sm">{check.type}</p>
                    <p className="text-xs text-muted-foreground">{check.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={check.result === "Passed" ? "default" : "secondary"}>
                    {check.result === "Passed" ? "Đạt" : "Cảnh báo"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {check.issues} vấn đề
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
