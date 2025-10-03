import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  Smartphone,
  Tablet,
  Monitor,
  Wifi,
  WifiOff,
  Battery,
  BatteryCharging,
  Download,
  RefreshCw,
} from "lucide-react";
import { kpis } from "@shared/mockData";

export default function MobileView() {
  const recentKpis = kpis.slice(0, 5);
  const isOnline = true;
  const batteryLevel = 75;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-mobile-view"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Giao diện di động</h1>
        <p className="text-muted-foreground mt-1">
          Xem trước giao diện trên các thiết bị
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Smartphone className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-semibold mb-1">Mobile</h3>
            <p className="text-sm text-muted-foreground">375 x 667</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Tablet className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-semibold mb-1">Tablet</h3>
            <p className="text-sm text-muted-foreground">768 x 1024</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Monitor className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-semibold mb-1">Desktop</h3>
            <p className="text-sm text-muted-foreground">1920 x 1080</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2">
        <CardHeader className="border-b bg-muted/50">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Preview - Mobile (iPhone 12)</CardTitle>
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-green-600" />
              ) : (
                <WifiOff className="w-4 h-4 text-red-600" />
              )}
              {batteryLevel > 20 ? (
                <Battery className="w-4 h-4" />
              ) : (
                <BatteryCharging className="w-4 h-4 text-yellow-600" />
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-w-[375px] mx-auto border-x border-b bg-background">
            {/* Mobile App Header */}
            <div className="bg-primary text-primary-foreground p-4 sticky top-0 z-10">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-bold">KPIPilot</h1>
                <Button variant="ghost" size="icon" className="text-primary-foreground">
                  <RefreshCw className="w-5 h-5" />
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div>
                  <p className="text-primary-foreground/80">Tổng KPI</p>
                  <p className="font-bold text-lg">{kpis.length}</p>
                </div>
                <div>
                  <p className="text-primary-foreground/80">Hoàn thành</p>
                  <p className="font-bold text-lg">
                    {kpis.filter((k) => k.status === "completed").length}
                  </p>
                </div>
                <div>
                  <p className="text-primary-foreground/80">Đang làm</p>
                  <p className="font-bold text-lg">
                    {kpis.filter((k) => k.status === "in_progress").length}
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile Content */}
            <div className="p-4 space-y-4 pb-20">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">KPI gần đây</h2>
                <Button variant="ghost" size="sm">
                  Xem tất cả
                </Button>
              </div>

              {recentKpis.map((kpi, index) => (
                <motion.div
                  key={kpi.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-sm line-clamp-2">
                          {kpi.name}
                        </h3>
                        <Badge
                          variant={
                            kpi.status === "completed"
                              ? "default"
                              : kpi.status === "in_progress"
                              ? "secondary"
                              : "outline"
                          }
                          className="ml-2 flex-shrink-0 text-xs"
                        >
                          {kpi.status === "completed"
                            ? "✓"
                            : kpi.status === "in_progress"
                            ? "→"
                            : "○"}
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{kpi.department}</span>
                          <span>{kpi.currentProgress}%</span>
                        </div>
                        <Progress value={kpi.currentProgress} className="h-1.5" />
                      </div>

                      <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                        <span>{kpi.owner}</span>
                        <span>{kpi.deadline}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              <Card className="border-dashed bg-muted/30">
                <CardContent className="p-6 text-center">
                  <Download className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-semibold mb-1">
                    Làm việc offline
                  </p>
                  <p className="text-xs text-muted-foreground mb-3">
                    Tải dữ liệu để xem khi không có mạng
                  </p>
                  <Button size="sm" variant="outline" className="w-full">
                    Tải xuống
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 max-w-[375px] mx-auto bg-background border-t">
              <div className="grid grid-cols-4 gap-1 p-2">
                <Button variant="ghost" size="sm" className="flex-col h-auto py-2 gap-1">
                  <Monitor className="w-4 h-4" />
                  <span className="text-xs">Tổng quan</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex-col h-auto py-2 gap-1">
                  <Tablet className="w-4 h-4" />
                  <span className="text-xs">KPI</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex-col h-auto py-2 gap-1">
                  <Smartphone className="w-4 h-4" />
                  <span className="text-xs">Báo cáo</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex-col h-auto py-2 gap-1">
                  <RefreshCw className="w-4 h-4" />
                  <span className="text-xs">Cài đặt</span>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tính năng Mobile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="p-2 bg-blue-50 rounded">
                <Download className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Làm việc offline</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Truy cập dữ liệu khi không có kết nối
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="p-2 bg-green-50 rounded">
                <RefreshCw className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Đồng bộ tự động</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Cập nhật dữ liệu khi có mạng
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="p-2 bg-purple-50 rounded">
                <Smartphone className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Responsive Design</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Tối ưu cho mọi kích thước màn hình
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="p-2 bg-orange-50 rounded">
                <Battery className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">Tiết kiệm pin</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Tối ưu hiệu năng và tiêu thụ pin
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
