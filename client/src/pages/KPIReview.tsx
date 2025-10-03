import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { kpis } from "@shared/mockData";
import { CheckCircle, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";

export default function KPIReview() {
  const [, setLocation] = useLocation();

  const pendingReview = kpis.filter((kpi) => kpi.currentProgress >= 80);
  const inProgress = kpis.filter((kpi) => kpi.currentProgress > 0 && kpi.currentProgress < 80);
  const needsAttention = kpis.filter((kpi) => kpi.status === "Chậm tiến độ");

  const reviewStats = [
    {
      label: "Cần review",
      value: pendingReview.length,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      label: "Đã review",
      value: 12,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Cần chú ý",
      value: needsAttention.length,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      label: "Đang tiến hành",
      value: inProgress.length,
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-review"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">KPI Review</h1>
        <p className="text-muted-foreground mt-1">Đánh giá và phê duyệt KPI đã hoàn thành</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reviewStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList data-testid="tabs-review">
          <TabsTrigger value="pending" data-testid="tab-pending">
            <Clock className="w-4 h-4 mr-2" />
            Cần review ({pendingReview.length})
          </TabsTrigger>
          <TabsTrigger value="attention" data-testid="tab-attention">
            <AlertCircle className="w-4 h-4 mr-2" />
            Cần chú ý ({needsAttention.length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">
            <CheckCircle className="w-4 h-4 mr-2" />
            Đã review
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingReview.map((kpi) => (
            <Card key={kpi.id} className="hover-elevate" data-testid={`review-kpi-${kpi.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{kpi.name}</h3>
                        <p className="text-sm text-muted-foreground">{kpi.description}</p>
                      </div>
                      <Badge variant="outline" className="ml-4">
                        {kpi.priority}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${kpi.owner}`} />
                          <AvatarFallback className="text-xs">{kpi.owner[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">{kpi.owner}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Deadline: {kpi.deadline}</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Tiến độ</span>
                        <span className="font-semibold">{kpi.currentProgress}%</span>
                      </div>
                      <Progress value={kpi.currentProgress} className="h-2" />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        onClick={() => setLocation(`/kpis/${kpi.id}`)}
                        data-testid={`button-review-${kpi.id}`}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Review chi tiết
                      </Button>
                      <Button size="sm" variant="outline">
                        Phê duyệt
                      </Button>
                      <Button size="sm" variant="outline">
                        Yêu cầu điều chỉnh
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="attention" className="space-y-4">
          {needsAttention.map((kpi) => (
            <Card key={kpi.id} className="border-amber-200 hover-elevate">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{kpi.name}</h3>
                      <p className="text-sm text-muted-foreground">{kpi.description}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="destructive">{kpi.status}</Badge>
                      <span className="text-sm text-muted-foreground">{kpi.owner}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setLocation(`/kpis/${kpi.id}`)}>
                        Xem chi tiết
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed">
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Chưa có KPI đã review</h3>
              <p className="text-muted-foreground">
                Các KPI đã được phê duyệt sẽ hiển thị ở đây
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
