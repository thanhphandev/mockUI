import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChartCard } from "@/components/ChartCard";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { kpis, chartData } from "@shared/mockData";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export default function KPIDetail() {
  const [, params] = useRoute("/kpis/:id");
  const [, setLocation] = useLocation();
  const kpi = kpis.find((k) => k.id === params?.id);

  if (!kpi) {
    return <div className="p-8">KPI không tồn tại</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-detail"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/kpis")} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">{kpi.name}</h1>
          <p className="text-muted-foreground mt-1">{kpi.description}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setLocation(`/kpis/progress/${kpi.id}`)} data-testid="button-update-progress">
            Cập nhật tiến độ
          </Button>
          <Button variant="outline" onClick={() => setLocation(`/kpis/assign/${kpi.id}`)} data-testid="button-assign">
            Phân công
          </Button>
          <Button variant="outline" onClick={() => setLocation(`/kpis/edit/${kpi.id}`)} data-testid="button-edit">
            <Edit className="w-4 h-4 mr-2" />
            Chỉnh sửa
          </Button>
          <Button variant="destructive" onClick={() => console.log("Delete")} data-testid="button-delete">
            <Trash2 className="w-4 h-4 mr-2" />
            Xóa
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin KPI</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Mục tiêu</p>
                <p className="font-medium mt-1" data-testid="text-target">{kpi.targetValue}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ưu tiên</p>
                <Badge className="mt-1">{kpi.priority}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tiến độ hiện tại</p>
                <div className="mt-2">
                  <Progress value={kpi.currentProgress} className="h-2" />
                  <p className="text-sm font-medium mt-1">{kpi.currentProgress}%</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Deadline</p>
                <p className="font-medium mt-1" data-testid="text-deadline">{kpi.deadline}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ngày bắt đầu</p>
                <p className="font-medium mt-1">{kpi.startDate}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Trạng thái</p>
                <Badge className="mt-1">{kpi.status}</Badge>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-muted-foreground">Người phụ trách</p>
                <div className="flex items-center gap-2 mt-2">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${kpi.owner}`} />
                    <AvatarFallback>{kpi.owner[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{kpi.owner}</p>
                    <p className="text-sm text-muted-foreground">{kpi.department}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <ChartCard
            title="Biểu đồ tiến độ"
            type="line"
            data={chartData.monthlyProgress}
            dataKey="value"
            xKey="month"
          />
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử cập nhật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { date: "10/12/2024", progress: 75, user: "Nguyễn Thị Mai" },
                { date: "05/12/2024", progress: 65, user: "Nguyễn Thị Mai" },
                { date: "01/12/2024", progress: 58, user: "Nguyễn Thị Mai" },
              ].map((update, index) => (
                <div key={index} className="border-l-2 border-primary pl-4" data-testid={`update-${index}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{update.progress}%</p>
                    <p className="text-xs text-muted-foreground">{update.date}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{update.user}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
