import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import {
  Plug,
  CheckCircle,
  ExternalLink,
  Calendar,
  Mail,
  MessageSquare,
  FileText,
  BarChart,
  Database,
} from "lucide-react";

export default function Integrations() {
  const integrations = [
    {
      id: "1",
      name: "Google Calendar",
      description: "Đồng bộ deadline KPI với Google Calendar",
      icon: Calendar,
      status: "connected",
      color: "text-blue-600 bg-blue-50",
    },
    {
      id: "2",
      name: "Gmail",
      description: "Gửi thông báo và báo cáo qua email",
      icon: Mail,
      status: "connected",
      color: "text-red-600 bg-red-50",
    },
    {
      id: "3",
      name: "Slack",
      description: "Nhận thông báo KPI trong Slack workspace",
      icon: MessageSquare,
      status: "available",
      color: "text-purple-600 bg-purple-50",
    },
    {
      id: "4",
      name: "Microsoft Teams",
      description: "Tích hợp với Microsoft Teams",
      icon: MessageSquare,
      status: "available",
      color: "text-blue-700 bg-blue-50",
    },
    {
      id: "5",
      name: "Google Sheets",
      description: "Xuất báo cáo và dữ liệu ra Google Sheets",
      icon: FileText,
      status: "connected",
      color: "text-green-600 bg-green-50",
    },
    {
      id: "6",
      name: "Power BI",
      description: "Kết nối dữ liệu với Power BI dashboard",
      icon: BarChart,
      status: "available",
      color: "text-amber-600 bg-amber-50",
    },
    {
      id: "7",
      name: "PostgreSQL",
      description: "Kết nối trực tiếp với database PostgreSQL",
      icon: Database,
      status: "connected",
      color: "text-blue-800 bg-blue-50",
    },
    {
      id: "8",
      name: "Jira",
      description: "Đồng bộ KPI với Jira tasks và projects",
      icon: FileText,
      status: "available",
      color: "text-blue-600 bg-blue-50",
    },
  ];

  const connectedIntegrations = integrations.filter((i) => i.status === "connected");
  const availableIntegrations = integrations.filter((i) => i.status === "available");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-integrations"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Tích hợp</h1>
        <p className="text-muted-foreground mt-1">
          Kết nối KPIPilot với các công cụ bạn đang sử dụng
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Đã kết nối</p>
                <p className="text-3xl font-bold mt-2">{connectedIntegrations.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Có sẵn</p>
                <p className="text-3xl font-bold mt-2">{availableIntegrations.length}</p>
              </div>
              <Plug className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng cộng</p>
                <p className="text-3xl font-bold mt-2">{integrations.length}</p>
              </div>
              <Plug className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Đã kết nối</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {connectedIntegrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <motion.div
                  key={integration.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover-elevate">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${integration.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <Badge className="bg-green-600">Đã kết nối</Badge>
                      </div>
                      <CardTitle className="text-lg mt-3">{integration.name}</CardTitle>
                      <CardDescription>{integration.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label htmlFor={`toggle-${integration.id}`}>Kích hoạt</Label>
                        <Switch id={`toggle-${integration.id}`} defaultChecked />
                      </div>
                      <Button variant="outline" className="w-full" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Cấu hình
                      </Button>
                      <Button variant="ghost" className="w-full" size="sm">
                        Ngắt kết nối
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Có sẵn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableIntegrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <motion.div
                  key={integration.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover-elevate">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${integration.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <Badge variant="outline">Chưa kết nối</Badge>
                      </div>
                      <CardTitle className="text-lg mt-3">{integration.name}</CardTitle>
                      <CardDescription>{integration.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full" size="sm">
                        <Plug className="w-4 h-4 mr-2" />
                        Kết nối
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
