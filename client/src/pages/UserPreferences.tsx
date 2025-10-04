import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import {
  Palette,
  Globe,
  Bell,
  Mail,
  Monitor,
  Moon,
  Sun,
  Smartphone,
  Volume2,
  VolumeX,
  Eye,
  Calendar,
  Clock,
  CheckCircle,
  Settings,
  User,
  Zap,
  Shield,
} from "lucide-react";

export default function UserPreferences() {
  const [theme, setTheme] = useState<string>("light");
  const [language, setLanguage] = useState<string>("vi");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [kpiReminders, setKpiReminders] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [teamUpdates, setTeamUpdates] = useState(true);
  const [systemAlerts, setSystemAlerts] = useState(true);

  const themeOptions = [
    {
      id: "light",
      name: "Light Mode",
      description: "Giao diện sáng, dễ nhìn ban ngày",
      icon: Sun,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      id: "dark",
      name: "Dark Mode",
      description: "Giao diện tối, bảo vệ mắt ban đêm",
      icon: Moon,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      id: "auto",
      name: "Auto",
      description: "Tự động theo hệ thống",
      icon: Monitor,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const languages = [
    { value: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
    { value: "en", label: "English", flag: "🇺🇸" },
    { value: "ja", label: "日本語", flag: "🇯🇵" },
    { value: "zh", label: "中文", flag: "🇨🇳" },
  ];

  const notificationCategories = [
    {
      title: "KPI & Mục tiêu",
      items: [
        {
          id: "kpi-deadlines",
          label: "Deadline sắp đến",
          description: "Nhắc nhở khi KPI sắp đến hạn",
          enabled: kpiReminders,
          onChange: setKpiReminders,
        },
        {
          id: "kpi-completed",
          label: "KPI hoàn thành",
          description: "Thông báo khi KPI được đánh dấu hoàn thành",
          enabled: true,
          onChange: () => {},
        },
        {
          id: "kpi-assigned",
          label: "KPI được giao",
          description: "Thông báo khi được giao KPI mới",
          enabled: true,
          onChange: () => {},
        },
      ],
    },
    {
      title: "Team & Cộng tác",
      items: [
        {
          id: "team-updates",
          label: "Cập nhật team",
          description: "Thông báo về hoạt động của team",
          enabled: teamUpdates,
          onChange: setTeamUpdates,
        },
        {
          id: "mentions",
          label: "@Mentions",
          description: "Thông báo khi được mention trong bình luận",
          enabled: true,
          onChange: () => {},
        },
        {
          id: "comments",
          label: "Bình luận mới",
          description: "Thông báo bình luận trên KPI bạn theo dõi",
          enabled: true,
          onChange: () => {},
        },
      ],
    },
    {
      title: "Báo cáo & Tổng hợp",
      items: [
        {
          id: "weekly-reports",
          label: "Báo cáo tuần",
          description: "Nhận báo cáo tổng hợp hàng tuần",
          enabled: weeklyReports,
          onChange: setWeeklyReports,
        },
        {
          id: "monthly-summary",
          label: "Tổng kết tháng",
          description: "Báo cáo hiệu suất tháng",
          enabled: true,
          onChange: () => {},
        },
      ],
    },
    {
      title: "Hệ thống",
      items: [
        {
          id: "system-alerts",
          label: "Thông báo hệ thống",
          description: "Cập nhật và bảo trì hệ thống",
          enabled: systemAlerts,
          onChange: setSystemAlerts,
        },
        {
          id: "security",
          label: "Bảo mật",
          description: "Cảnh báo về hoạt động đăng nhập",
          enabled: true,
          onChange: () => {},
        },
      ],
    },
  ];

  const emailPreferences = [
    {
      id: "daily-digest",
      label: "Daily Digest",
      description: "Tổng hợp hoạt động hàng ngày",
      time: "08:00 AM",
      enabled: true,
    },
    {
      id: "instant-alerts",
      label: "Instant Alerts",
      description: "Email ngay lập tức cho sự kiện quan trọng",
      time: "Real-time",
      enabled: true,
    },
    {
      id: "weekly-summary",
      label: "Weekly Summary",
      description: "Báo cáo tổng hợp cuối tuần",
      time: "Thứ 6, 05:00 PM",
      enabled: weeklyReports,
    },
  ];

  const displaySettings = [
    {
      id: "compact-view",
      label: "Compact View",
      description: "Hiển thị nhiều thông tin hơn trên màn hình",
      enabled: false,
    },
    {
      id: "show-avatars",
      label: "Hiển thị Avatar",
      description: "Hiển thị ảnh đại diện trong danh sách",
      enabled: true,
    },
    {
      id: "animations",
      label: "Animations",
      description: "Bật hiệu ứng chuyển động",
      enabled: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-user-preferences"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Tùy chỉnh Cá nhân</h1>
          <p className="text-muted-foreground mt-1">
            Cấu hình giao diện, ngôn ngữ và thông báo
          </p>
        </div>
        <Button>
          <CheckCircle className="w-4 h-4 mr-2" />
          Lưu thay đổi
        </Button>
      </div>

      <Tabs defaultValue="appearance" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="appearance">
            <Palette className="w-4 h-4 mr-2" />
            Giao diện
          </TabsTrigger>
          <TabsTrigger value="language">
            <Globe className="w-4 h-4 mr-2" />
            Ngôn ngữ
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="w-4 h-4 mr-2" />
            Thông báo
          </TabsTrigger>
          <TabsTrigger value="email">
            <Mail className="w-4 h-4 mr-2" />
            Email
          </TabsTrigger>
        </TabsList>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Chế độ hiển thị</CardTitle>
              <CardDescription>
                Chọn theme phù hợp với sở thích của bạn
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.id}
                      onClick={() => setTheme(option.id)}
                      className={`p-6 border-2 rounded-lg transition-all ${
                        theme === option.id
                          ? "border-primary shadow-lg"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className={`w-12 h-12 ${option.bgColor} rounded-lg flex items-center justify-center mb-4 mx-auto`}>
                        <Icon className={`w-6 h-6 ${option.color}`} />
                      </div>
                      <h3 className="font-semibold mb-1">{option.name}</h3>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                      {theme === option.id && (
                        <Badge className="mt-3 bg-primary">Đang sử dụng</Badge>
                      )}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tùy chỉnh hiển thị</CardTitle>
              <CardDescription>
                Điều chỉnh cách hiển thị thông tin trên màn hình
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {displaySettings.map((setting) => (
                <div key={setting.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <Label className="font-semibold">{setting.label}</Label>
                    </div>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <Switch defaultChecked={setting.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Màu sắc & Font chữ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Màu chủ đạo</Label>
                <div className="grid grid-cols-6 gap-2">
                  {["#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981", "#6366F1"].map((color) => (
                    <button
                      key={color}
                      className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-gray-400 transition-colors"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Cỡ chữ</Label>
                <Select defaultValue="medium">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="small">Nhỏ</SelectItem>
                    <SelectItem value="medium">Trung bình</SelectItem>
                    <SelectItem value="large">Lớn</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Tab */}
        <TabsContent value="language" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ngôn ngữ giao diện</CardTitle>
              <CardDescription>
                Chọn ngôn ngữ hiển thị cho toàn bộ hệ thống
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => setLanguage(lang.value)}
                    className={`p-6 border-2 rounded-lg transition-all flex items-center gap-4 ${
                      language === lang.value
                        ? "border-primary shadow-lg"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-4xl">{lang.flag}</span>
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-lg">{lang.label}</h3>
                      {language === lang.value && (
                        <Badge className="mt-1 bg-primary">Đang sử dụng</Badge>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Múi giờ</CardTitle>
              <CardDescription>
                Chọn múi giờ để hiển thị thời gian chính xác
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Múi giờ hiện tại</Label>
                <Select defaultValue="gmt+7">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gmt+7">(GMT+7) Hà Nội, Bangkok</SelectItem>
                    <SelectItem value="gmt+8">(GMT+8) Singapore, Hong Kong</SelectItem>
                    <SelectItem value="gmt+9">(GMT+9) Tokyo, Seoul</SelectItem>
                    <SelectItem value="gmt-5">(GMT-5) New York</SelectItem>
                    <SelectItem value="gmt+0">(GMT+0) London</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Định dạng ngày tháng</Label>
                <Select defaultValue="dd-mm-yyyy">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dd-mm-yyyy">DD/MM/YYYY (31/12/2024)</SelectItem>
                    <SelectItem value="mm-dd-yyyy">MM/DD/YYYY (12/31/2024)</SelectItem>
                    <SelectItem value="yyyy-mm-dd">YYYY-MM-DD (2024-12-31)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Định dạng giờ</Label>
                <Select defaultValue="24h">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24 giờ (14:30)</SelectItem>
                    <SelectItem value="12h">12 giờ (02:30 PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cài đặt thông báo chung</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Bell className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <Label className="font-semibold">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Thông báo trên trình duyệt</p>
                  </div>
                </div>
                <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <Label className="font-semibold">Mobile Notifications</Label>
                    <p className="text-sm text-muted-foreground">Thông báo trên app mobile</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                    {soundEnabled ? (
                      <Volume2 className="w-5 h-5 text-orange-600" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div>
                    <Label className="font-semibold">Âm thanh</Label>
                    <p className="text-sm text-muted-foreground">Phát âm thanh khi có thông báo</p>
                  </div>
                </div>
                <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} />
              </div>
            </CardContent>
          </Card>

          {notificationCategories.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {category.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <Label className="font-medium cursor-pointer">{item.label}</Label>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch checked={item.enabled} onCheckedChange={item.onChange} />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Email Tab */}
        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tùy chỉnh Email</CardTitle>
              <CardDescription>
                Quản lý tần suất và nội dung email nhận được
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg bg-primary/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <Label className="font-semibold">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Nhận thông báo qua email</p>
                  </div>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>

              {emailPreferences.map((pref) => (
                <div key={pref.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Label className="font-medium">{pref.label}</Label>
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {pref.time}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{pref.description}</p>
                  </div>
                  <Switch checked={pref.enabled} disabled={!emailNotifications} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Email Digest Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Thời gian gửi Daily Digest</Label>
                <Select defaultValue="08:00">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="06:00">06:00 AM</SelectItem>
                    <SelectItem value="08:00">08:00 AM</SelectItem>
                    <SelectItem value="10:00">10:00 AM</SelectItem>
                    <SelectItem value="12:00">12:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Ngày gửi Weekly Summary</Label>
                <Select defaultValue="friday">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monday">Thứ 2</SelectItem>
                    <SelectItem value="friday">Thứ 6</SelectItem>
                    <SelectItem value="sunday">Chủ nhật</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
