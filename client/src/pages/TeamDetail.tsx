import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { ArrowLeft, Edit, Users, Flag, TrendingUp, UserPlus, Mail } from "lucide-react";
import { users, kpis } from "@shared/mockData";

export default function TeamDetail() {
  const [, params] = useRoute("/teams/:id");
  const [, setLocation] = useLocation();

  // Mock team data
  const team = {
    id: params?.id,
    name: "Marketing Growth Team",
    department: "Phòng Marketing",
    leader: "Nguyễn Văn F",
    leaderId: "7",
    members: 8,
    kpiCount: 12,
    completionRate: 85,
    status: "active",
    description: "Tập trung vào tăng trưởng người dùng và brand awareness",
    createdDate: "01/10/2024",
  };

  const teamMembers = users.slice(0, 5);
  const teamKPIs = kpis.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-team-detail"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/teams")}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">{team.name}</h1>
          <p className="text-muted-foreground mt-1">{team.description}</p>
        </div>
        <Button variant="outline" data-testid="button-edit-team">
          <Edit className="w-4 h-4 mr-2" />
          Chỉnh sửa
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Thành viên</p>
                <p className="text-3xl font-bold mt-2">{team.members}</p>
              </div>
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">KPI</p>
                <p className="text-3xl font-bold mt-2">{team.kpiCount}</p>
              </div>
              <Flag className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hoàn thành</p>
                <p className="text-3xl font-bold mt-2">{team.completionRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Phòng ban</p>
              <Badge className="text-sm">{team.department}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="members" className="space-y-6">
        <TabsList>
          <TabsTrigger value="members">
            <Users className="w-4 h-4 mr-2" />
            Thành viên
          </TabsTrigger>
          <TabsTrigger value="kpis">
            <Flag className="w-4 h-4 mr-2" />
            KPI
          </TabsTrigger>
          <TabsTrigger value="overview">
            <TrendingUp className="w-4 h-4 mr-2" />
            Tổng quan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Tổng số {teamMembers.length} thành viên</p>
            <Button size="sm">
              <UserPlus className="w-4 h-4 mr-2" />
              Thêm thành viên
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teamMembers.map((member) => (
              <Card key={member.id} className="hover-elevate cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{member.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Mail className="w-3 h-3" />
                        {member.email}
                      </div>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {member.role}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">KPI</p>
                      <p className="text-xl font-bold">{member.kpiCount}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="kpis" className="space-y-4">
          {teamKPIs.map((kpi) => (
            <Card key={kpi.id} className="hover-elevate cursor-pointer" onClick={() => setLocation(`/kpis/${kpi.id}`)}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{kpi.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{kpi.description}</p>
                    <div className="flex items-center gap-4">
                      <Badge>{kpi.status}</Badge>
                      <span className="text-sm text-muted-foreground">Deadline: {kpi.deadline}</span>
                    </div>
                  </div>
                  <div className="text-right min-w-[120px]">
                    <p className="text-sm text-muted-foreground mb-2">Tiến độ</p>
                    <Progress value={kpi.currentProgress} className="h-2 mb-2" />
                    <p className="text-sm font-semibold">{kpi.currentProgress}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin team</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Ngày tạo</p>
                  <p className="font-medium mt-1">{team.createdDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Trạng thái</p>
                  <Badge className="mt-1">Đang hoạt động</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Team Leader</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${team.leader}`} />
                      <AvatarFallback className="text-xs">{team.leader[0]}</AvatarFallback>
                    </Avatar>
                    <p className="font-medium">{team.leader}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phòng ban</p>
                  <p className="font-medium mt-1">{team.department}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
