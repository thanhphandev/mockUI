import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  History,
  Clock,
  User,
  FileText,
  RotateCcw,
  Eye,
  GitCompare,
  Download,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { useParams } from "wouter";

export default function KPIHistory() {
  const { id } = useParams();
  const [expandedVersion, setExpandedVersion] = useState<string | null>(null);
  const [selectedVersions, setSelectedVersions] = useState<string[]>([]);

  const kpiInfo = {
    id: "kpi_001",
    name: "Tăng doanh thu Q4 2024",
    currentVersion: "v8",
    status: "in_progress",
  };

  const versionHistory = [
    {
      id: "v8",
      version: "8.0",
      date: "2024-12-10 14:30",
      author: "Nguyễn Văn A",
      authorId: "user_001",
      action: "Cập nhật tiến độ",
      changes: [
        {
          field: "currentProgress",
          oldValue: "60",
          newValue: "65",
          type: "number",
        },
        {
          field: "notes",
          oldValue: "Đang triển khai chiến dịch marketing",
          newValue: "Hoàn thành giai đoạn 1 chiến dịch, bắt đầu giai đoạn 2",
          type: "text",
        },
      ],
      isCurrent: true,
    },
    {
      id: "v7",
      version: "7.0",
      date: "2024-12-08 10:15",
      author: "Trần Thị B",
      authorId: "user_002",
      action: "Điều chỉnh mục tiêu",
      changes: [
        {
          field: "targetValue",
          oldValue: "45000000000",
          newValue: "50000000000",
          type: "number",
        },
        {
          field: "priority",
          oldValue: "medium",
          newValue: "high",
          type: "status",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v6",
      version: "6.0",
      date: "2024-12-05 16:45",
      author: "Nguyễn Văn A",
      authorId: "user_001",
      action: "Cập nhật tiến độ",
      changes: [
        {
          field: "currentProgress",
          oldValue: "55",
          newValue: "60",
          type: "number",
        },
        {
          field: "status",
          oldValue: "not_started",
          newValue: "in_progress",
          type: "status",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v5",
      version: "5.0",
      date: "2024-12-01 09:00",
      author: "Lê Văn C",
      authorId: "user_003",
      action: "Thay đổi người phụ trách",
      changes: [
        {
          field: "owner",
          oldValue: "Lê Văn C",
          newValue: "Nguyễn Văn A",
          type: "text",
        },
        {
          field: "department",
          oldValue: "Marketing",
          newValue: "Kinh doanh",
          type: "text",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v4",
      version: "4.0",
      date: "2024-11-28 14:20",
      author: "Nguyễn Văn A",
      authorId: "user_001",
      action: "Gia hạn deadline",
      changes: [
        {
          field: "deadline",
          oldValue: "2024-12-15",
          newValue: "2024-12-31",
          type: "date",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v3",
      version: "3.0",
      date: "2024-11-20 11:30",
      author: "Trần Thị B",
      authorId: "user_002",
      action: "Cập nhật mô tả",
      changes: [
        {
          field: "description",
          oldValue: "Tăng doanh thu trong quý 4",
          newValue: "Tăng doanh thu lên 50 tỷ trong quý 4 năm 2024",
          type: "text",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v2",
      version: "2.0",
      date: "2024-11-15 15:00",
      author: "Nguyễn Văn A",
      authorId: "user_001",
      action: "Cập nhật ban đầu",
      changes: [
        {
          field: "targetValue",
          oldValue: "40000000000",
          newValue: "45000000000",
          type: "number",
        },
      ],
      isCurrent: false,
    },
    {
      id: "v1",
      version: "1.0",
      date: "2024-11-01 10:00",
      author: "Lê Văn C",
      authorId: "user_003",
      action: "Tạo KPI mới",
      changes: [],
      isCurrent: false,
    },
  ];

  const toggleVersion = (versionId: string) => {
    setExpandedVersion(expandedVersion === versionId ? null : versionId);
  };

  const toggleVersionSelection = (versionId: string) => {
    if (selectedVersions.includes(versionId)) {
      setSelectedVersions(selectedVersions.filter((id) => id !== versionId));
    } else if (selectedVersions.length < 2) {
      setSelectedVersions([...selectedVersions, versionId]);
    }
  };

  const getChangeIcon = (field: string) => {
    switch (field) {
      case "currentProgress":
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case "status":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "deadline":
        return <Calendar className="w-4 h-4 text-orange-600" />;
      case "owner":
        return <User className="w-4 h-4 text-purple-600" />;
      default:
        return <FileText className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatValue = (value: string, type: string) => {
    if (type === "number" && !isNaN(Number(value))) {
      return Number(value).toLocaleString("vi-VN");
    }
    if (type === "status") {
      const statusLabels: Record<string, string> = {
        not_started: "Chưa bắt đầu",
        in_progress: "Đang thực hiện",
        completed: "Hoàn thành",
        high: "Cao",
        medium: "Trung bình",
        low: "Thấp",
      };
      return statusLabels[value] || value;
    }
    return value;
  };

  const getFieldLabel = (field: string) => {
    const labels: Record<string, string> = {
      currentProgress: "Tiến độ",
      targetValue: "Mục tiêu",
      status: "Trạng thái",
      priority: "Độ ưu tiên",
      deadline: "Deadline",
      owner: "Người phụ trách",
      department: "Phòng ban",
      description: "Mô tả",
      notes: "Ghi chú",
    };
    return labels[field] || field;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-history"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Lịch sử thay đổi KPI</h1>
          <p className="text-muted-foreground mt-1">{kpiInfo.name}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Xuất lịch sử
          </Button>
          <Button variant="outline">
            <Eye className="w-4 h-4 mr-2" />
            Xem KPI
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <History className="w-8 h-8 text-primary" />
            </div>
            <p className="text-2xl font-bold">{versionHistory.length}</p>
            <p className="text-sm text-muted-foreground">Phiên bản</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-2xl font-bold">
              {new Set(versionHistory.map((v) => v.authorId)).size}
            </p>
            <p className="text-sm text-muted-foreground">Người chỉnh sửa</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-2xl font-bold">
              {versionHistory.reduce((acc, v) => acc + v.changes.length, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Thay đổi</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-2xl font-bold">v{kpiInfo.currentVersion}</p>
            <p className="text-sm text-muted-foreground">Phiên bản hiện tại</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="timeline" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="timeline">
            <History className="w-4 h-4 mr-2" />
            Timeline
          </TabsTrigger>
          <TabsTrigger value="compare">
            <GitCompare className="w-4 h-4 mr-2" />
            So sánh
          </TabsTrigger>
          <TabsTrigger value="stats">
            <TrendingUp className="w-4 h-4 mr-2" />
            Thống kê
          </TabsTrigger>
        </TabsList>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử thay đổi</CardTitle>
              <CardDescription>
                Theo dõi tất cả các thay đổi theo thời gian
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {versionHistory.map((version, index) => (
                <div key={version.id} className="relative">
                  {/* Timeline line */}
                  {index !== versionHistory.length - 1 && (
                    <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-border" />
                  )}

                  <div
                    className={`border rounded-lg p-4 ${
                      version.isCurrent ? "border-primary bg-primary/5" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          version.isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <History className="w-6 h-6" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">
                                Version {version.version}
                              </h3>
                              {version.isCurrent && (
                                <Badge>Hiện tại</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {version.action}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleVersion(version.id)}
                          >
                            {expandedVersion === version.id ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </Button>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarImage
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${version.author}`}
                              />
                              <AvatarFallback>
                                {version.author.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span>{version.author}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{version.date}</span>
                          </div>
                        </div>

                        {expandedVersion === version.id && version.changes.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-2 pt-3 border-t"
                          >
                            {version.changes.map((change, changeIndex) => (
                              <div
                                key={changeIndex}
                                className="p-3 bg-muted rounded-lg"
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  {getChangeIcon(change.field)}
                                  <span className="font-semibold text-sm">
                                    {getFieldLabel(change.field)}
                                  </span>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-muted-foreground mb-1">
                                      Giá trị cũ:
                                    </p>
                                    <p className="font-mono bg-background p-2 rounded border">
                                      {formatValue(change.oldValue, change.type)}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground mb-1">
                                      Giá trị mới:
                                    </p>
                                    <p className="font-mono bg-background p-2 rounded border border-primary">
                                      {formatValue(change.newValue, change.type)}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {!version.isCurrent && (
                          <div className="flex gap-2 mt-3 pt-3 border-t">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-2" />
                              Xem chi tiết
                            </Button>
                            <Button size="sm" variant="outline">
                              <RotateCcw className="w-4 h-4 mr-2" />
                              Khôi phục
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compare" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>So sánh phiên bản</CardTitle>
              <CardDescription>
                Chọn 2 phiên bản để so sánh sự khác biệt
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900 text-sm mb-1">
                      Hướng dẫn
                    </p>
                    <p className="text-sm text-blue-800">
                      Click vào 2 phiên bản bất kỳ trong danh sách bên dưới để xem
                      so sánh chi tiết
                    </p>
                  </div>
                </div>
              </div>

              {selectedVersions.length === 2 && (
                <div className="p-4 bg-muted rounded-lg">
                  <h3 className="font-semibold mb-4">Kết quả so sánh</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {selectedVersions.map((vId) => {
                      const version = versionHistory.find((v) => v.id === vId);
                      return (
                        <div key={vId} className="p-3 border rounded-lg bg-background">
                          <h4 className="font-semibold mb-2">
                            Version {version?.version}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {version?.date}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {versionHistory.map((version) => (
                  <div
                    key={version.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedVersions.includes(version.id)
                        ? "border-primary bg-primary/10"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => toggleVersionSelection(version.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedVersions.includes(version.id)}
                          onChange={() => toggleVersionSelection(version.id)}
                          className="w-4 h-4"
                        />
                        <div>
                          <p className="font-semibold">Version {version.version}</p>
                          <p className="text-sm text-muted-foreground">
                            {version.action} - {version.date}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {version.changes.length} thay đổi
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Thống kê thay đổi theo loại</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Cập nhật tiến độ", count: 3, color: "bg-blue-600" },
                  { label: "Điều chỉnh mục tiêu", count: 2, color: "bg-green-600" },
                  { label: "Thay đổi người phụ trách", count: 1, color: "bg-purple-600" },
                  { label: "Gia hạn deadline", count: 1, color: "bg-orange-600" },
                  { label: "Khác", count: 1, color: "bg-gray-600" },
                ].map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                      <span className="text-sm">{stat.label}</span>
                    </div>
                    <Badge variant="outline">{stat.count}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Người chỉnh sửa nhiều nhất</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Nguyễn Văn A", count: 4, avatar: "Nguyễn Văn A" },
                  { name: "Trần Thị B", count: 2, avatar: "Trần Thị B" },
                  { name: "Lê Văn C", count: 2, avatar: "Lê Văn C" },
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`}
                        />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{user.name}</span>
                    </div>
                    <Badge variant="outline">{user.count} lần</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
