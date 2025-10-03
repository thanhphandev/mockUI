import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Rocket,
  CheckCircle,
  XCircle,
  AlertCircle,
  Zap,
  Bug,
  Sparkles,
  Calendar,
  Tag,
  Code,
  Users,
  TrendingUp,
  Clock,
  Star,
} from "lucide-react";

export default function ReleaseNotes() {
  const releases = [
    {
      version: "v2.5.0",
      date: "15/12/2024",
      status: "latest",
      type: "major",
      highlights: [
        "AI-powered KPI Analytics & Forecasting",
        "Advanced Version Control System",
        "Enhanced Executive Dashboard",
      ],
      newFeatures: [
        {
          title: "AI Analytics & Forecasting",
          description: "Phân tích xu hướng KPI với công nghệ AI, dự đoán hiệu suất tương lai với độ chính xác cao.",
          icon: Sparkles,
          labels: ["AI", "Analytics"],
        },
        {
          title: "KPI Version Control",
          description: "Theo dõi lịch sử thay đổi KPI với timeline chi tiết, so sánh versions và rollback dễ dàng.",
          icon: Code,
          labels: ["Version Control", "History"],
        },
        {
          title: "Executive Dashboard",
          description: "Dashboard tổng quan dành cho lãnh đạo với metrics cấp cao và export PDF/Excel.",
          icon: TrendingUp,
          labels: ["Dashboard", "Analytics"],
        },
        {
          title: "Knowledge Base",
          description: "Cơ sở kiến thức tích hợp với articles, tutorials và FAQ có khả năng tìm kiếm mạnh mẽ.",
          icon: Users,
          labels: ["Documentation", "Learning"],
        },
      ],
      improvements: [
        "Tối ưu hiệu suất rendering cho dashboard với hơn 1000 KPIs",
        "Cải thiện UX cho mobile view với responsive design mới",
        "Nâng cấp search engine với fuzzy matching",
        "Tăng tốc độ load API lên 40%",
        "Cải thiện accessibility (WCAG 2.1 AA compliant)",
      ],
      bugFixes: [
        "Sửa lỗi export Excel với dữ liệu có ký tự đặc biệt",
        "Fix lỗi calendar view không hiển thị đúng timezone",
        "Khắc phục vấn đề permission không sync khi update role",
        "Sửa lỗi notification không real-time trong một số trường hợp",
        "Fix memory leak trong chart components",
      ],
      breaking: [],
    },
    {
      version: "v2.4.2",
      date: "01/12/2024",
      status: "stable",
      type: "patch",
      highlights: [
        "Security patches",
        "Bug fixes",
        "Performance improvements",
      ],
      newFeatures: [],
      improvements: [
        "Tăng cường bảo mật với rate limiting cho API",
        "Cải thiện caching strategy cho static assets",
        "Optimize database queries cho báo cáo phức tạp",
      ],
      bugFixes: [
        "Sửa lỗi SQL injection vulnerability trong search",
        "Fix XSS issue trong user input fields",
        "Khắc phục lỗi race condition trong concurrent updates",
      ],
      breaking: [],
    },
    {
      version: "v2.4.0",
      date: "15/11/2024",
      status: "stable",
      type: "minor",
      highlights: [
        "Collaboration features",
        "License management",
        "Email templates",
      ],
      newFeatures: [
        {
          title: "KPI Discussions & Comments",
          description: "Hệ thống thảo luận tích hợp với @mentions, reactions và file attachments.",
          icon: Users,
          labels: ["Collaboration", "Comments"],
        },
        {
          title: "Company Announcements",
          description: "Công cụ gửi thông báo toàn công ty với pinned messages và read receipts.",
          icon: Rocket,
          labels: ["Communication", "Announcements"],
        },
        {
          title: "License Management",
          description: "Quản lý giấy phép, user limits và feature access theo từng plan.",
          icon: Zap,
          labels: ["License", "Management"],
        },
      ],
      improvements: [
        "Cải thiện notification system với real-time updates",
        "Nâng cấp UI/UX cho settings pages",
        "Tối ưu bulk operations cho hàng nghìn KPIs",
      ],
      bugFixes: [
        "Sửa lỗi duplicate notifications",
        "Fix performance issue trong bulk update",
        "Khắc phục lỗi timezone trong reports",
      ],
      breaking: [],
    },
    {
      version: "v2.3.0",
      date: "01/11/2024",
      status: "stable",
      type: "minor",
      highlights: [
        "Advanced analytics",
        "Team management",
        "Goals tracking",
      ],
      newFeatures: [
        {
          title: "Advanced Analytics",
          description: "Công cụ phân tích nâng cao với custom charts và trend analysis.",
          icon: TrendingUp,
          labels: ["Analytics", "Charts"],
        },
        {
          title: "Team Management",
          description: "Quản lý teams với hierarchy, roles và collaborative KPIs.",
          icon: Users,
          labels: ["Teams", "Management"],
        },
      ],
      improvements: [
        "Cải thiện chart rendering performance",
        "Nâng cấp filtering và sorting",
        "Tối ưu mobile experience",
      ],
      bugFixes: [
        "Sửa lỗi chart export",
        "Fix team permission sync",
      ],
      breaking: [
        "API endpoint /api/v1/teams đổi structure (xem migration guide)",
      ],
    },
  ];

  const upcomingFeatures = [
    {
      title: "AI Assistant",
      description: "Trợ lý AI giúp tạo và tối ưu KPIs, đề xuất actions dựa trên performance data.",
      quarter: "Q1 2025",
      status: "in-progress",
      progress: 60,
      icon: Sparkles,
    },
    {
      title: "Mobile App (iOS/Android)",
      description: "Ứng dụng mobile native với offline support và push notifications.",
      quarter: "Q1 2025",
      status: "planned",
      progress: 30,
      icon: Rocket,
    },
    {
      title: "Advanced Workflow Automation",
      description: "Tự động hóa quy trình phê duyệt, escalation và notifications.",
      quarter: "Q2 2025",
      status: "planned",
      progress: 15,
      icon: Zap,
    },
    {
      title: "Custom Reports Builder",
      description: "Drag-and-drop report builder với export tùy chỉnh và scheduled reports.",
      quarter: "Q2 2025",
      status: "research",
      progress: 5,
      icon: TrendingUp,
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "latest":
        return <Badge className="bg-green-600 text-white">Latest</Badge>;
      case "stable":
        return <Badge variant="outline">Stable</Badge>;
      case "beta":
        return <Badge className="bg-orange-600 text-white">Beta</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "major":
        return <Badge className="bg-purple-600 text-white">Major</Badge>;
      case "minor":
        return <Badge className="bg-blue-600 text-white">Minor</Badge>;
      case "patch":
        return <Badge className="bg-gray-600 text-white">Patch</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };

  const getProgressStatusBadge = (status: string) => {
    switch (status) {
      case "in-progress":
        return <Badge className="bg-blue-600 text-white">Đang phát triển</Badge>;
      case "planned":
        return <Badge className="bg-purple-600 text-white">Đã lên kế hoạch</Badge>;
      case "research":
        return <Badge variant="outline">Nghiên cứu</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-release-notes"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Release Notes</h1>
          <p className="text-muted-foreground mt-1">
            Lịch sử phát hành và tính năng sắp tới
          </p>
        </div>
        <Button>
          <Star className="w-4 h-4 mr-2" />
          Theo dõi updates
        </Button>
      </div>

      <Tabs defaultValue="releases" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="releases">
            <Rocket className="w-4 h-4 mr-2" />
            Phiên bản
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            <Sparkles className="w-4 h-4 mr-2" />
            Tính năng sắp tới
          </TabsTrigger>
        </TabsList>

        <TabsContent value="releases" className="space-y-6">
          {releases.map((release) => (
            <Card key={release.version} className={release.status === "latest" ? "border-primary shadow-lg" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-2xl">{release.version}</CardTitle>
                      {getStatusBadge(release.status)}
                      {getTypeBadge(release.type)}
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {release.date}
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    Xem chi tiết
                  </Button>
                </div>
                {release.highlights.length > 0 && (
                  <div className="mt-4 p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Star className="w-4 h-4 text-primary" />
                      Điểm nổi bật
                    </h4>
                    <ul className="space-y-1">
                      {release.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                {/* New Features */}
                {release.newFeatures.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      Tính năng mới
                    </h3>
                    <div className="space-y-3">
                      {release.newFeatures.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                          <div key={index} className="flex items-start gap-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Icon className="w-5 h-5 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{feature.title}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{feature.description}</p>
                              <div className="flex flex-wrap gap-1">
                                {feature.labels.map((label, labelIndex) => (
                                  <Badge key={labelIndex} variant="outline" className="text-xs">
                                    <Tag className="w-3 h-3 mr-1" />
                                    {label}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Improvements */}
                {release.improvements.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      Cải tiến
                    </h3>
                    <ul className="space-y-2">
                      {release.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bug Fixes */}
                {release.bugFixes.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Bug className="w-5 h-5 text-green-600" />
                      Bug Fixes
                    </h3>
                    <ul className="space-y-2">
                      {release.bugFixes.map((fix, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{fix}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Breaking Changes */}
                {release.breaking.length > 0 && (
                  <div className="p-4 border-2 border-red-200 bg-red-50 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-red-900">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      Breaking Changes
                    </h3>
                    <ul className="space-y-2">
                      {release.breaking.map((change, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-red-900">
                          <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <Card className="border-purple-200 bg-purple-50/50">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Roadmap 2025</h3>
                  <p className="text-sm text-muted-foreground">
                    Các tính năng đang được phát triển và lên kế hoạch cho năm 2025. 
                    Timeline có thể thay đổi tùy thuộc vào feedback từ người dùng.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      {getProgressStatusBadge(feature.status)}
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Clock className="w-4 h-4" />
                      {feature.quarter}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Tiến độ</span>
                        <span className="font-semibold">{feature.progress}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${feature.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
