import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Mail, Building2 } from "lucide-react";
import { users, kpis } from "@shared/mockData";
import { motion } from "framer-motion";

export default function UserDetail() {
  const [, params] = useRoute("/users/:id");
  const [, setLocation] = useLocation();
  const user = users.find((u) => u.id === params?.id);

  if (!user) {
    return <div className="p-8">Người dùng không tồn tại</div>;
  }

  const userKPIs = kpis.filter((kpi) => kpi.ownerId === user.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-user-detail"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/users")} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-2xl md:text-3xl font-bold">Thông tin người dùng</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold mt-4" data-testid="text-user-name">{user.name}</h2>
              <Badge className="mt-2">{user.role}</Badge>
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm" data-testid="text-email">{user.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">{user.department}</span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">Số lượng KPI</p>
              <p className="text-2xl font-bold mt-1">{user.kpiCount}</p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>KPI được giao</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {userKPIs.map((kpi) => (
                <div
                  key={kpi.id}
                  className="p-4 border rounded-lg hover-elevate cursor-pointer"
                  onClick={() => setLocation(`/kpis/${kpi.id}`)}
                  data-testid={`kpi-${kpi.id}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold">{kpi.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{kpi.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <Badge>{kpi.status}</Badge>
                        <span className="text-sm text-muted-foreground">Deadline: {kpi.deadline}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Tiến độ</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Progress value={kpi.currentProgress} className="w-20 h-2" />
                        <span className="text-sm font-medium">{kpi.currentProgress}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
