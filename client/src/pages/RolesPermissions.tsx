import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Shield, User, Eye, Edit, Trash, Settings, Users, CheckCircle, XCircle } from "lucide-react";

export default function RolesPermissions() {
  const roles = [
    {
      id: "1",
      name: "Quản trị viên",
      description: "Toàn quyền quản lý hệ thống",
      userCount: 3,
      permissions: ["full_access", "manage_users", "manage_kpi", "manage_departments", "view_reports"],
      color: "text-red-600 bg-red-50",
    },
    {
      id: "2",
      name: "Trưởng phòng",
      description: "Quản lý KPI và nhân viên trong phòng ban",
      userCount: 8,
      permissions: ["manage_kpi", "assign_kpi", "view_reports", "manage_team"],
      color: "text-blue-600 bg-blue-50",
    },
    {
      id: "3",
      name: "Nhân viên",
      description: "Xem và cập nhật KPI được giao",
      userCount: 42,
      permissions: ["view_kpi", "update_progress", "view_own_reports"],
      color: "text-green-600 bg-green-50",
    },
    {
      id: "4",
      name: "Viewer",
      description: "Chỉ xem thông tin, không được chỉnh sửa",
      userCount: 5,
      permissions: ["view_kpi", "view_reports"],
      color: "text-gray-600 bg-gray-50",
    },
  ];

  const permissions = [
    { id: "full_access", name: "Toàn quyền hệ thống", category: "System" },
    { id: "manage_users", name: "Quản lý người dùng", category: "Users" },
    { id: "manage_departments", name: "Quản lý phòng ban", category: "Departments" },
    { id: "manage_kpi", name: "Quản lý KPI", category: "KPI" },
    { id: "assign_kpi", name: "Phân công KPI", category: "KPI" },
    { id: "view_kpi", name: "Xem KPI", category: "KPI" },
    { id: "update_progress", name: "Cập nhật tiến độ", category: "KPI" },
    { id: "view_reports", name: "Xem báo cáo", category: "Reports" },
    { id: "view_own_reports", name: "Xem báo cáo cá nhân", category: "Reports" },
    { id: "manage_team", name: "Quản lý team", category: "Team" },
  ];

  const users = [
    {
      id: "1",
      name: "Nguyễn Thị Mai",
      email: "mai.nguyen@company.com",
      role: "Quản trị viên",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mai",
      status: "active",
    },
    {
      id: "2",
      name: "Trần Văn A",
      email: "a.tran@company.com",
      role: "Trưởng phòng",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TranA",
      status: "active",
    },
    {
      id: "3",
      name: "Lê Thị B",
      email: "b.le@company.com",
      role: "Nhân viên",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LeB",
      status: "active",
    },
  ];

  const hasPermission = (rolePermissions: string[], permissionId: string) => {
    return rolePermissions.includes(permissionId) || rolePermissions.includes("full_access");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-roles-permissions"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Vai trò & Quyền hạn</h1>
          <p className="text-muted-foreground mt-1">Quản lý phân quyền người dùng</p>
        </div>
        <Button data-testid="button-create-role">
          <Shield className="w-4 h-4 mr-2" />
          Tạo vai trò mới
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {roles.map((role, index) => {
          const Icon = index === 0 ? Shield : index === 1 ? Settings : User;
          return (
            <Card key={role.id}>
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${role.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold mb-1">{role.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Người dùng</span>
                  <Badge variant="outline">{role.userCount}</Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="roles" className="space-y-6">
        <TabsList>
          <TabsTrigger value="roles">
            <Shield className="w-4 h-4 mr-2" />
            Vai trò
          </TabsTrigger>
          <TabsTrigger value="permissions">
            <Eye className="w-4 h-4 mr-2" />
            Quyền hạn
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="w-4 h-4 mr-2" />
            Người dùng
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-4">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded flex items-center justify-center ${role.color}`}>
                          <Shield className="w-4 h-4" />
                        </div>
                        {role.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-2">{role.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm" disabled={index === 0}>
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Người dùng</span>
                      <Badge>{role.userCount}</Badge>
                    </div>
                    <div>
                      <span className="text-sm font-medium mb-2 block">Quyền hạn:</span>
                      <div className="flex flex-wrap gap-2">
                        {role.permissions.map((permId) => {
                          const perm = permissions.find((p) => p.id === permId);
                          return (
                            <Badge key={permId} variant="secondary" className="text-xs">
                              {perm?.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="permissions">
          <Card>
            <CardHeader>
              <CardTitle>Ma trận phân quyền</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">Quyền hạn</th>
                      {roles.map((role) => (
                        <th key={role.id} className="text-center p-3">
                          {role.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {permissions.map((permission) => (
                      <tr key={permission.id} className="border-b hover:bg-muted/50">
                        <td className="p-3">
                          <div>
                            <p className="font-medium text-sm">{permission.name}</p>
                            <p className="text-xs text-muted-foreground">{permission.category}</p>
                          </div>
                        </td>
                        {roles.map((role) => (
                          <td key={role.id} className="text-center p-3">
                            {hasPermission(role.permissions, permission.id) ? (
                              <CheckCircle className="w-5 h-5 text-green-600 mx-auto" />
                            ) : (
                              <XCircle className="w-5 h-5 text-muted-foreground mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          {users.map((user, index) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{user.name}</h3>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge>{user.role}</Badge>
                      <Button variant="outline" size="sm">
                        Thay đổi vai trò
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
