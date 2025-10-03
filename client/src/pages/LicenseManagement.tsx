import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Key,
  Users,
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  Crown,
  Zap,
  Shield,
  Database,
  TrendingUp,
  Download,
  RefreshCw,
  Clock,
  Lock,
  Unlock,
} from "lucide-react";

export default function LicenseManagement() {
  const licenseInfo = {
    plan: "Enterprise",
    status: "active",
    licenseKey: "KPIP-ENT-2024-XXXX-XXXX-XXXX",
    issueDate: "01/01/2024",
    expiryDate: "31/12/2024",
    daysRemaining: 21,
    autoRenew: true,
    organization: "Công ty TNHH ABC",
    contactEmail: "admin@abc.com",
  };

  const usage = {
    users: {
      current: 45,
      limit: 100,
      percentage: 45,
    },
    departments: {
      current: 4,
      limit: 20,
      percentage: 20,
    },
    kpis: {
      current: 350,
      limit: 1000,
      percentage: 35,
    },
    storage: {
      current: 12.5,
      limit: 50,
      percentage: 25,
      unit: "GB",
    },
  };

  const features = [
    {
      category: "Core Features",
      items: [
        { name: "Quản lý KPI", enabled: true, plan: "all" },
        { name: "Dashboard & Analytics", enabled: true, plan: "all" },
        { name: "Báo cáo cơ bản", enabled: true, plan: "all" },
        { name: "Người dùng không giới hạn", enabled: true, plan: "enterprise" },
        { name: "Phòng ban không giới hạn", enabled: true, plan: "enterprise" },
      ],
    },
    {
      category: "Advanced Features",
      items: [
        { name: "AI Analytics & Forecasting", enabled: true, plan: "enterprise" },
        { name: "Advanced Security", enabled: true, plan: "enterprise" },
        { name: "API Access", enabled: true, plan: "professional" },
        { name: "Custom Integrations", enabled: true, plan: "enterprise" },
        { name: "White Label", enabled: true, plan: "enterprise" },
      ],
    },
    {
      category: "Support & Services",
      items: [
        { name: "Email Support", enabled: true, plan: "all" },
        { name: "Priority Support", enabled: true, plan: "professional" },
        { name: "24/7 Support", enabled: true, plan: "enterprise" },
        { name: "Dedicated Account Manager", enabled: true, plan: "enterprise" },
        { name: "Onboarding Training", enabled: true, plan: "enterprise" },
      ],
    },
    {
      category: "Compliance & Security",
      items: [
        { name: "Data Backup", enabled: true, plan: "professional" },
        { name: "Compliance Dashboard", enabled: true, plan: "enterprise" },
        { name: "Audit Logs", enabled: true, plan: "professional" },
        { name: "SSO Integration", enabled: true, plan: "enterprise" },
        { name: "Data Retention Policies", enabled: true, plan: "enterprise" },
      ],
    },
  ];

  const plans = [
    {
      id: "starter",
      name: "Starter",
      price: "Miễn phí",
      description: "Dành cho team nhỏ bắt đầu",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      limits: {
        users: 10,
        departments: 3,
        kpis: 50,
        storage: "5 GB",
      },
      features: [
        "Quản lý KPI cơ bản",
        "Dashboard & Analytics",
        "Báo cáo cơ bản",
        "Email Support",
      ],
      isCurrent: false,
    },
    {
      id: "professional",
      name: "Professional",
      price: "2,500,000đ/tháng",
      description: "Dành cho doanh nghiệp vừa",
      icon: Zap,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      limits: {
        users: 50,
        departments: 10,
        kpis: 500,
        storage: "25 GB",
      },
      features: [
        "Tất cả tính năng Starter",
        "API Access",
        "Priority Support",
        "Data Backup",
        "Audit Logs",
      ],
      isCurrent: false,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "5,000,000đ/tháng",
      description: "Giải pháp toàn diện cho tập đoàn",
      icon: Crown,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      limits: {
        users: "Không giới hạn",
        departments: "Không giới hạn",
        kpis: "Không giới hạn",
        storage: "100 GB",
      },
      features: [
        "Tất cả tính năng Professional",
        "AI Analytics & Forecasting",
        "Advanced Security",
        "24/7 Support",
        "Dedicated Account Manager",
        "White Label",
        "Custom Integrations",
      ],
      isCurrent: true,
      highlight: true,
    },
  ];

  const billingHistory = [
    {
      id: "1",
      date: "01/12/2024",
      amount: "5,000,000đ",
      status: "paid",
      invoice: "INV-2024-12-001",
      plan: "Enterprise",
    },
    {
      id: "2",
      date: "01/11/2024",
      amount: "5,000,000đ",
      status: "paid",
      invoice: "INV-2024-11-001",
      plan: "Enterprise",
    },
    {
      id: "3",
      date: "01/10/2024",
      amount: "5,000,000đ",
      status: "paid",
      invoice: "INV-2024-10-001",
      plan: "Enterprise",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-600 text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Đang hoạt động
          </Badge>
        );
      case "expiring":
        return (
          <Badge className="bg-orange-600 text-white">
            <AlertCircle className="w-3 h-3 mr-1" />
            Sắp hết hạn
          </Badge>
        );
      case "expired":
        return (
          <Badge className="bg-red-600 text-white">
            <XCircle className="w-3 h-3 mr-1" />
            Đã hết hạn
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-license-management"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Quản lý Giấy phép</h1>
          <p className="text-muted-foreground mt-1">
            Thông tin license và sử dụng tài nguyên
          </p>
        </div>
        <Button>
          <RefreshCw className="w-4 h-4 mr-2" />
          Làm mới
        </Button>
      </div>

      {/* License Overview */}
      <Card className="border-primary">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-2xl font-bold">{licenseInfo.plan}</h2>
                  {getStatusBadge(licenseInfo.status)}
                </div>
                <p className="text-sm text-muted-foreground">
                  {licenseInfo.organization}
                </p>
              </div>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Tải License
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Key className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">License Key</p>
              </div>
              <p className="font-mono text-sm font-semibold">
                {licenseInfo.licenseKey}
              </p>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Ngày hết hạn</p>
              </div>
              <p className="font-semibold">{licenseInfo.expiryDate}</p>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Còn lại</p>
              </div>
              <p className="font-semibold text-orange-600">
                {licenseInfo.daysRemaining} ngày
              </p>
            </div>

            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <RefreshCw className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Tự động gia hạn</p>
              </div>
              <p className="font-semibold text-green-600">
                {licenseInfo.autoRenew ? "Bật" : "Tắt"}
              </p>
            </div>
          </div>

          {licenseInfo.daysRemaining <= 30 && (
            <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-orange-900 text-sm mb-1">
                    Giấy phép sắp hết hạn
                  </p>
                  <p className="text-sm text-orange-800 mb-3">
                    License của bạn sẽ hết hạn trong {licenseInfo.daysRemaining}{" "}
                    ngày. Vui lòng gia hạn để tiếp tục sử dụng.
                  </p>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                    Gia hạn ngay
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="usage" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="usage">
            <TrendingUp className="w-4 h-4 mr-2" />
            Sử dụng
          </TabsTrigger>
          <TabsTrigger value="features">
            <Shield className="w-4 h-4 mr-2" />
            Tính năng
          </TabsTrigger>
          <TabsTrigger value="plans">
            <Crown className="w-4 h-4 mr-2" />
            Gói dịch vụ
          </TabsTrigger>
          <TabsTrigger value="billing">
            <Database className="w-4 h-4 mr-2" />
            Thanh toán
          </TabsTrigger>
        </TabsList>

        <TabsContent value="usage" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Người dùng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Đã sử dụng
                    </span>
                    <span className="font-semibold">
                      {usage.users.current} / {usage.users.limit}
                    </span>
                  </div>
                  <Progress value={usage.users.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {usage.users.percentage}% đã sử dụng
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-600" />
                  Phòng ban
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Đã sử dụng
                    </span>
                    <span className="font-semibold">
                      {usage.departments.current} / {usage.departments.limit}
                    </span>
                  </div>
                  <Progress
                    value={usage.departments.percentage}
                    className="h-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {usage.departments.percentage}% đã sử dụng
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  KPI
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Đã sử dụng
                    </span>
                    <span className="font-semibold">
                      {usage.kpis.current} / {usage.kpis.limit}
                    </span>
                  </div>
                  <Progress value={usage.kpis.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {usage.kpis.percentage}% đã sử dụng
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-orange-600" />
                  Dung lượng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      Đã sử dụng
                    </span>
                    <span className="font-semibold">
                      {usage.storage.current} {usage.storage.unit} /{" "}
                      {usage.storage.limit} {usage.storage.unit}
                    </span>
                  </div>
                  <Progress value={usage.storage.percentage} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {usage.storage.percentage}% đã sử dụng
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{category.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {category.items.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {feature.enabled ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-gray-400" />
                        )}
                        <span className="text-sm">{feature.name}</span>
                      </div>
                      {feature.enabled ? (
                        <Unlock className="w-4 h-4 text-green-600" />
                      ) : (
                        <Lock className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <Card
                  key={plan.id}
                  className={`${
                    plan.highlight
                      ? "border-2 border-primary shadow-lg"
                      : ""
                  }`}
                >
                  <CardHeader>
                    {plan.isCurrent && (
                      <Badge className="w-fit mb-2 bg-green-600">
                        Gói hiện tại
                      </Badge>
                    )}
                    <div className={`w-12 h-12 ${plan.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${plan.color}`} />
                    </div>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <p className="text-3xl font-bold mt-4">{plan.price}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Người dùng:</span>
                        <span className="font-semibold">{plan.limits.users}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Phòng ban:</span>
                        <span className="font-semibold">
                          {plan.limits.departments}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">KPI:</span>
                        <span className="font-semibold">{plan.limits.kpis}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Dung lượng:</span>
                        <span className="font-semibold">
                          {plan.limits.storage}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t space-y-2">
                      {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="w-full"
                      variant={plan.isCurrent ? "outline" : "default"}
                      disabled={plan.isCurrent}
                    >
                      {plan.isCurrent ? "Đang sử dụng" : "Nâng cấp"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử thanh toán</CardTitle>
              <CardDescription>
                Danh sách các hóa đơn đã thanh toán
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {billingHistory.map((bill) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold">{bill.invoice}</p>
                        <p className="text-sm text-muted-foreground">
                          {bill.date} • {bill.plan}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold">{bill.amount}</p>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Đã thanh toán
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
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
