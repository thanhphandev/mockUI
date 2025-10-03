import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  Plus,
  Pin,
  Calendar,
  Users,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Clock,
  MoreVertical,
  Edit,
  Trash,
  Send,
  Bell,
  BellOff,
  Search,
  Filter,
  Star,
  MessageSquare,
} from "lucide-react";

export default function Announcements() {
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const announcements = [
    {
      id: "1",
      title: "Thông báo quan trọng: Kế hoạch KPI Q4 2024",
      content: "Toàn thể nhân viên vui lòng xem xét và cập nhật KPI cho quý 4. Deadline: 31/10/2024.",
      author: {
        name: "Ban Giám Đốc",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
        role: "Quản trị viên",
      },
      category: "important",
      priority: "high",
      isPinned: true,
      publishDate: "28/09/2024",
      expiryDate: "31/10/2024",
      status: "active",
      views: 248,
      reactions: [
        { type: "like", count: 45 },
        { type: "important", count: 32 },
      ],
      readBy: 248,
      totalUsers: 350,
      readPercentage: 71,
      targetAudience: ["Tất cả nhân viên"],
      comments: 12,
    },
    {
      id: "2",
      title: "Cập nhật quy trình đánh giá KPI mới",
      content: "Từ tháng 10, chúng ta sẽ áp dụng quy trình đánh giá KPI mới với các tiêu chí cập nhật. Vui lòng tham gia buổi training vào 05/10/2024.",
      author: {
        name: "Nguyễn Thị Mai",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mai",
        role: "Trưởng phòng Nhân sự",
      },
      category: "update",
      priority: "high",
      isPinned: true,
      publishDate: "25/09/2024",
      expiryDate: "05/10/2024",
      status: "active",
      views: 312,
      reactions: [
        { type: "like", count: 67 },
        { type: "check", count: 89 },
      ],
      readBy: 312,
      totalUsers: 350,
      readPercentage: 89,
      targetAudience: ["Quản lý", "Trưởng phòng"],
      comments: 24,
    },
    {
      id: "3",
      title: "Chúc mừng team Sales đạt KPI xuất sắc tháng 9",
      content: "Xin chúc mừng toàn bộ team Sales đã đạt 125% KPI tháng 9! Đây là kết quả tuyệt vời và là động lực cho toàn công ty.",
      author: {
        name: "Trần Văn Hùng",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hung",
        role: "Giám đốc",
      },
      category: "success",
      priority: "medium",
      isPinned: false,
      publishDate: "01/10/2024",
      expiryDate: null,
      status: "active",
      views: 187,
      reactions: [
        { type: "like", count: 156 },
        { type: "celebrate", count: 78 },
      ],
      readBy: 187,
      totalUsers: 350,
      readPercentage: 53,
      targetAudience: ["Tất cả nhân viên"],
      comments: 45,
    },
    {
      id: "4",
      title: "Lịch nghỉ lễ Quốc khánh và điều chỉnh KPI",
      content: "Công ty nghỉ lễ từ 01-03/09. KPI tháng 9 sẽ được điều chỉnh tương ứng.",
      author: {
        name: "Phòng Hành chính",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin2",
        role: "Hành chính",
      },
      category: "info",
      priority: "low",
      isPinned: false,
      publishDate: "20/08/2024",
      expiryDate: "03/09/2024",
      status: "expired",
      views: 342,
      reactions: [{ type: "like", count: 89 }],
      readBy: 342,
      totalUsers: 350,
      readPercentage: 98,
      targetAudience: ["Tất cả nhân viên"],
      comments: 8,
    },
  ];

  const stats = [
    {
      label: "Tổng thông báo",
      value: "24",
      icon: Megaphone,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Đang hoạt động",
      value: "8",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Ghim",
      value: "3",
      icon: Pin,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: "Trung bình đọc",
      value: "82%",
      icon: Eye,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "important":
        return <Badge className="bg-red-600 text-white">Quan trọng</Badge>;
      case "update":
        return <Badge className="bg-blue-600 text-white">Cập nhật</Badge>;
      case "success":
        return <Badge className="bg-green-600 text-white">Thành công</Badge>;
      case "info":
        return <Badge variant="outline">Thông tin</Badge>;
      default:
        return <Badge>{category}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return (
          <Badge variant="outline" className="text-red-600 border-red-600">
            <AlertCircle className="w-3 h-3 mr-1" />
            Cao
          </Badge>
        );
      case "medium":
        return (
          <Badge variant="outline" className="text-orange-600 border-orange-600">
            Trung bình
          </Badge>
        );
      case "low":
        return (
          <Badge variant="outline" className="text-gray-600 border-gray-600">
            Thấp
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-announcements"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Thông báo</h1>
          <p className="text-muted-foreground mt-1">
            Thông báo và công bố quan trọng trong công ty
          </p>
        </div>
        <Button onClick={() => setIsCreating(!isCreating)}>
          <Plus className="w-4 h-4 mr-2" />
          Tạo thông báo
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AnimatePresence>
        {isCreating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-primary">
              <CardHeader>
                <CardTitle>Tạo thông báo mới</CardTitle>
                <CardDescription>
                  Gửi thông báo quan trọng đến toàn bộ hoặc một nhóm nhân viên cụ thể
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tiêu đề *</Label>
                    <Input placeholder="Nhập tiêu đề thông báo" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phân loại *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn phân loại" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="important">Quan trọng</SelectItem>
                        <SelectItem value="update">Cập nhật</SelectItem>
                        <SelectItem value="success">Thành công</SelectItem>
                        <SelectItem value="info">Thông tin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Mức độ ưu tiên *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn mức độ" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">Cao</SelectItem>
                        <SelectItem value="medium">Trung bình</SelectItem>
                        <SelectItem value="low">Thấp</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Ngày hết hạn</Label>
                    <Input type="date" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Nội dung *</Label>
                  <Textarea
                    placeholder="Nhập nội dung thông báo..."
                    className="min-h-[150px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Đối tượng nhận</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn đối tượng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả nhân viên</SelectItem>
                      <SelectItem value="managers">Quản lý</SelectItem>
                      <SelectItem value="departments">Theo phòng ban</SelectItem>
                      <SelectItem value="custom">Tùy chỉnh</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="pin" />
                  <Label htmlFor="pin" className="cursor-pointer">
                    Ghim thông báo lên đầu
                  </Label>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreating(false)}>
                    Hủy
                  </Button>
                  <Button>
                    <Send className="w-4 h-4 mr-2" />
                    Gửi thông báo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Tìm kiếm thông báo..." className="pl-9" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Lọc
              </Button>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="all">Tất cả</TabsTrigger>
                  <TabsTrigger value="pinned">Ghim</TabsTrigger>
                  <TabsTrigger value="active">Hoạt động</TabsTrigger>
                  <TabsTrigger value="expired">Hết hạn</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <Card
            key={announcement.id}
            className={`${
              announcement.isPinned ? "border-l-4 border-l-orange-500" : ""
            } ${announcement.status === "expired" ? "opacity-60" : ""}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={announcement.author.avatar} />
                  <AvatarFallback>{announcement.author.name[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {announcement.isPinned && (
                          <Pin className="w-4 h-4 text-orange-600" />
                        )}
                        <h3 className="font-semibold text-lg">
                          {announcement.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        {getCategoryBadge(announcement.category)}
                        {getPriorityBadge(announcement.priority)}
                        {announcement.status === "expired" && (
                          <Badge variant="outline" className="text-gray-600">
                            Đã hết hạn
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  <p className="text-sm">{announcement.content}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Avatar className="w-5 h-5">
                        <AvatarImage src={announcement.author.avatar} />
                        <AvatarFallback>{announcement.author.name[0]}</AvatarFallback>
                      </Avatar>
                      <span>{announcement.author.name}</span>
                      <span>•</span>
                      <span>{announcement.author.role}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {announcement.publishDate}
                    </div>
                    {announcement.expiryDate && (
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Hết hạn: {announcement.expiryDate}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className="bg-blue-50">
                      <Users className="w-3 h-3 mr-1" />
                      {announcement.targetAudience.join(", ")}
                    </Badge>
                  </div>

                  <div className="pt-3 border-t flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {announcement.views} lượt xem
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {announcement.comments} bình luận
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">
                          {announcement.readBy}/{announcement.totalUsers} đã đọc (
                          {announcement.readPercentage}%)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {announcement.reactions.map((reaction, index) => (
                        <Button key={index} variant="outline" size="sm">
                          {reaction.type === "like" && "👍"}
                          {reaction.type === "important" && "⭐"}
                          {reaction.type === "check" && "✅"}
                          {reaction.type === "celebrate" && "🎉"}
                          <span className="ml-1">{reaction.count}</span>
                        </Button>
                      ))}
                      <Button variant="outline" size="sm">
                        <Bell className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
