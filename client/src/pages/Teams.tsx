import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Plus, Search, Users, Flag, TrendingUp } from "lucide-react";

export default function Teams() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const teams = [
    {
      id: "1",
      name: "Marketing Growth Team",
      department: "Phòng Marketing",
      leader: "Nguyễn Văn F",
      members: 8,
      kpiCount: 12,
      completionRate: 85,
      status: "active",
      description: "Tập trung vào tăng trưởng người dùng và brand awareness",
    },
    {
      id: "2",
      name: "Sales Team Alpha",
      department: "Phòng Kinh Doanh",
      leader: "Trần Văn A",
      members: 12,
      kpiCount: 18,
      completionRate: 78,
      status: "active",
      description: "Đội bán hàng chính, phụ trách khu vực miền Bắc",
    },
    {
      id: "3",
      name: "Product Development",
      department: "Phòng Kỹ Thuật",
      leader: "Phạm Văn C",
      members: 15,
      kpiCount: 24,
      completionRate: 92,
      status: "active",
      description: "Phát triển và maintain sản phẩm core",
    },
    {
      id: "4",
      name: "HR Operations",
      department: "Phòng Nhân sự",
      leader: "Lê Thị B",
      members: 6,
      kpiCount: 8,
      completionRate: 88,
      status: "active",
      description: "Tuyển dụng, đào tạo và phát triển nhân sự",
    },
  ];

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-teams"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Quản lý Teams</h1>
          <p className="text-muted-foreground mt-1">Danh sách các nhóm làm việc</p>
        </div>
        <Button data-testid="button-create-team">
          <Plus className="w-4 h-4 mr-2" />
          Tạo team mới
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="search"
          placeholder="Tìm kiếm team..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          data-testid="input-search-team"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeams.map((team, index) => (
          <motion.div
            key={team.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover-elevate cursor-pointer" onClick={() => setLocation(`/teams/${team.id}`)}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{team.name}</CardTitle>
                    <Badge variant="outline">{team.department}</Badge>
                  </div>
                  <Users className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{team.description}</p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Team Leader:</span>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${team.leader}`} />
                        <AvatarFallback className="text-xs">{team.leader[0]}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{team.leader}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-2xl font-bold">{team.members}</p>
                      <p className="text-xs text-muted-foreground">Thành viên</p>
                    </div>
                    <div className="text-center p-3 bg-muted rounded-lg">
                      <p className="text-2xl font-bold">{team.kpiCount}</p>
                      <p className="text-xs text-muted-foreground">KPI</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Completion Rate</span>
                      <span className="text-sm font-semibold">{team.completionRate}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full transition-all"
                        style={{ width: `${team.completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
