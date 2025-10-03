import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Users as UsersIcon, Flag, Edit, Mail } from "lucide-react";
import { departments, users, kpis } from "@shared/mockData";
import { motion } from "framer-motion";

export default function DepartmentDetail() {
  const [, params] = useRoute("/departments/:id");
  const [, setLocation] = useLocation();
  const department = departments.find((d) => d.id === params?.id);

  if (!department) {
    return <div className="p-8">Phòng ban không tồn tại</div>;
  }

  const deptMembers = users.filter((u) => u.departmentId === department.id);
  const deptKPIs = kpis.filter((k) => k.departmentId === department.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-department-detail"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/departments")} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">{department.name}</h1>
          <p className="text-muted-foreground mt-1">{department.description}</p>
        </div>
        <Button variant="outline" onClick={() => setLocation(`/departments/edit/${department.id}`)} data-testid="button-edit">
          <Edit className="w-4 h-4 mr-2" />
          Chỉnh sửa
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Thống kê</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UsersIcon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Thành viên</span>
              </div>
              <span className="text-2xl font-bold">{department.members}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flag className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">KPI</span>
              </div>
              <span className="text-2xl font-bold">{department.kpiCount}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Trưởng phòng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${department.manager}`} />
                <AvatarFallback className="text-xl">{department.manager[0]}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{department.manager}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <Mail className="w-3 h-3" />
                  {users.find(u => u.id === department.managerId)?.email}
                </div>
              </div>
              <Button variant="outline" onClick={() => setLocation(`/users/${department.managerId}`)} data-testid="button-view-manager">
                Xem chi tiết
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Thành viên ({deptMembers.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {deptMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-3 rounded-lg hover-elevate cursor-pointer"
                onClick={() => setLocation(`/users/${member.id}`)}
                data-testid={`member-${member.id}`}
              >
                <Avatar>
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{member.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
                <Badge variant="secondary">{member.kpiCount} KPI</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>KPI của phòng ban ({deptKPIs.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {deptKPIs.map((kpi) => (
              <div
                key={kpi.id}
                className="p-3 border rounded-lg hover-elevate cursor-pointer"
                onClick={() => setLocation(`/kpis/${kpi.id}`)}
                data-testid={`kpi-${kpi.id}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="font-medium">{kpi.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{kpi.owner}</p>
                  </div>
                  <Badge>{kpi.status}</Badge>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Progress value={kpi.currentProgress} className="flex-1 h-2" />
                  <span className="text-sm font-medium">{kpi.currentProgress}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
