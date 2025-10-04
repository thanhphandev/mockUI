import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Camera, Mail, Building2, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { TwoFactorSetup } from "@/components/TwoFactorSetup";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Nguyễn Thị Mai",
    email: "mai.nguyen@company.com",
    phone: "+84 123 456 789",
    department: "Phòng Kinh Doanh",
    role: "Quản trị viên",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mai",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Update profile:", profile);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Change password");
    setPassword({ current: "", new: "", confirm: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-profile"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Thông tin cá nhân</h1>
        <p className="text-muted-foreground mt-1">Quản lý thông tin tài khoản của bạn</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={profile.avatar} />
                  <AvatarFallback className="text-4xl">{profile.name[0]}</AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute bottom-0 right-0 rounded-full h-10 w-10"
                  data-testid="button-change-avatar"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              </div>
              <h2 className="text-xl font-bold mt-4">{profile.name}</h2>
              <Badge className="mt-2">{profile.role}</Badge>
              
              <div className="w-full space-y-3 mt-6 pt-6 border-t text-left">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{profile.department}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{profile.role}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Tabs defaultValue="profile">
            <TabsList className="w-full grid grid-cols-3" data-testid="tabs-profile">
              <TabsTrigger value="profile" data-testid="tab-profile">
                Thông tin cá nhân
              </TabsTrigger>
              <TabsTrigger value="password" data-testid="tab-password">
                Đổi mật khẩu
              </TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">
                Bảo mật
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cập nhật thông tin</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Họ và tên *</Label>
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                          required
                          data-testid="input-name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                          required
                          data-testid="input-email"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Số điện thoại</Label>
                        <Input
                          id="phone"
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          data-testid="input-phone"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="department">Phòng ban</Label>
                        <Input
                          id="department"
                          value={profile.department}
                          disabled
                          data-testid="input-department"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" data-testid="button-save-profile">
                        Lưu thay đổi
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="password" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Đổi mật khẩu</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordChange} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Mật khẩu hiện tại *</Label>
                      <Input
                        id="current-password"
                        type="password"
                        value={password.current}
                        onChange={(e) => setPassword({ ...password, current: e.target.value })}
                        required
                        data-testid="input-current-password"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="new-password">Mật khẩu mới *</Label>
                      <Input
                        id="new-password"
                        type="password"
                        value={password.new}
                        onChange={(e) => setPassword({ ...password, new: e.target.value })}
                        required
                        data-testid="input-new-password"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Xác nhận mật khẩu mới *</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={password.confirm}
                        onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                        required
                        data-testid="input-confirm-password"
                      />
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <p className="text-sm text-muted-foreground">
                        🔒 Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" data-testid="button-change-password">
                        Đổi mật khẩu
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security" className="mt-6 space-y-4">
              <TwoFactorSetup />
              
              <Card>
                <CardHeader>
                  <CardTitle>Lịch sử hoạt động bảo mật</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Đăng nhập từ Chrome</div>
                        <div className="text-muted-foreground">IP: 192.168.1.100 • Hà Nội, Việt Nam</div>
                      </div>
                      <div className="text-muted-foreground">2 giờ trước</div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Đổi mật khẩu</div>
                        <div className="text-muted-foreground">Thành công</div>
                      </div>
                      <div className="text-muted-foreground">3 ngày trước</div>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Đăng nhập từ Firefox</div>
                        <div className="text-muted-foreground">IP: 192.168.1.101 • Hà Nội, Việt Nam</div>
                      </div>
                      <div className="text-muted-foreground">5 ngày trước</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </motion.div>
  );
}
