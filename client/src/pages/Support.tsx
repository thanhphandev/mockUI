import { useState } from "react";
import { motion } from "framer-motion";
import { Headphones, MessageCircle, Send, Search, Clock, CheckCircle2, AlertCircle, XCircle, Filter, Plus, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: "open" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  category: "technical" | "account" | "kpi" | "report" | "other";
  createdAt: string;
  updatedAt: string;
  createdBy: { name: string; avatar: string };
  assignedTo?: { name: string; avatar: string };
  replies: number;
}

const mockTickets: Ticket[] = [
  {
    id: "TKT-001",
    subject: "Không thể cập nhật tiến độ KPI",
    description: "Khi tôi cố gắng cập nhật tiến độ KPI 'Tăng doanh số Q1', hệ thống báo lỗi...",
    status: "in-progress",
    priority: "high",
    category: "technical",
    createdAt: "2024-02-15 09:30",
    updatedAt: "2024-02-15 14:20",
    createdBy: { name: "Nguyễn Văn A", avatar: "A" },
    assignedTo: { name: "Support Team", avatar: "ST" },
    replies: 3
  },
  {
    id: "TKT-002",
    subject: "Yêu cầu thêm user vào phòng ban",
    description: "Cần thêm 3 nhân viên mới vào phòng Sales với quyền xem KPI...",
    status: "resolved",
    priority: "medium",
    category: "account",
    createdAt: "2024-02-14 16:45",
    updatedAt: "2024-02-15 10:00",
    createdBy: { name: "Trần Thị B", avatar: "B" },
    assignedTo: { name: "Admin Team", avatar: "AT" },
    replies: 5
  },
  {
    id: "TKT-003",
    subject: "Lỗi export báo cáo PDF",
    description: "Báo cáo KPI tháng 1 không export được sang PDF, file tải về bị lỗi...",
    status: "open",
    priority: "urgent",
    category: "report",
    createdAt: "2024-02-15 15:10",
    updatedAt: "2024-02-15 15:10",
    createdBy: { name: "Lê Văn C", avatar: "C" },
    replies: 0
  },
  {
    id: "TKT-004",
    subject: "Hướng dẫn tạo KPI template",
    description: "Tôi muốn tạo template KPI cho team, không biết làm như thế nào...",
    status: "resolved",
    priority: "low",
    category: "kpi",
    createdAt: "2024-02-13 11:20",
    updatedAt: "2024-02-14 09:15",
    createdBy: { name: "Phạm Thị D", avatar: "D" },
    assignedTo: { name: "Support Team", avatar: "ST" },
    replies: 8
  },
  {
    id: "TKT-005",
    subject: "Dashboard không hiển thị đúng dữ liệu",
    description: "Dashboard executive hiển thị số liệu KPI không khớp với dữ liệu thực tế...",
    status: "in-progress",
    priority: "high",
    category: "technical",
    createdAt: "2024-02-15 08:00",
    updatedAt: "2024-02-15 13:45",
    createdBy: { name: "Hoàng Văn E", avatar: "E" },
    assignedTo: { name: "Tech Team", avatar: "TT" },
    replies: 4
  },
  {
    id: "TKT-006",
    subject: "Câu hỏi về quy trình phê duyệt KPI",
    description: "KPI của tôi đã submit nhưng chưa được phê duyệt sau 3 ngày...",
    status: "closed",
    priority: "medium",
    category: "other",
    createdAt: "2024-02-10 14:30",
    updatedAt: "2024-02-12 16:00",
    createdBy: { name: "Vũ Thị F", avatar: "F" },
    assignedTo: { name: "Support Team", avatar: "ST" },
    replies: 6
  }
];

const statusConfig = {
  open: { label: "Mới", color: "bg-blue-500/10 text-blue-700 border-blue-200", icon: Clock },
  "in-progress": { label: "Đang xử lý", color: "bg-yellow-500/10 text-yellow-700 border-yellow-200", icon: AlertCircle },
  resolved: { label: "Đã giải quyết", color: "bg-green-500/10 text-green-700 border-green-200", icon: CheckCircle2 },
  closed: { label: "Đã đóng", color: "bg-gray-500/10 text-gray-700 border-gray-200", icon: XCircle }
};

const priorityConfig = {
  low: { label: "Thấp", color: "bg-gray-500" },
  medium: { label: "Trung bình", color: "bg-blue-500" },
  high: { label: "Cao", color: "bg-orange-500" },
  urgent: { label: "Khẩn cấp", color: "bg-red-500" }
};

const categoryConfig = {
  technical: { label: "Kỹ thuật" },
  account: { label: "Tài khoản" },
  kpi: { label: "KPI" },
  report: { label: "Báo cáo" },
  other: { label: "Khác" }
};

export default function Support() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");

  // Form state
  const [newTicket, setNewTicket] = useState({
    subject: "",
    description: "",
    category: "technical",
    priority: "medium"
  });

  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || ticket.status === selectedStatus;
    const matchesPriority = selectedPriority === "all" || ticket.priority === selectedPriority;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const stats = {
    total: mockTickets.length,
    open: mockTickets.filter(t => t.status === "open").length,
    inProgress: mockTickets.filter(t => t.status === "in-progress").length,
    resolved: mockTickets.filter(t => t.status === "resolved").length
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-support"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Headphones className="w-8 h-8 text-primary" />
            Hỗ trợ & Trợ giúp
          </h1>
          <p className="text-muted-foreground mt-1">
            Gửi yêu cầu hỗ trợ và theo dõi tiến độ xử lý
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tổng tickets
            </CardTitle>
            <Headphones className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Mới
            </CardTitle>
            <Clock className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Đang xử lý
            </CardTitle>
            <AlertCircle className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Đã giải quyết
            </CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="tickets" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tickets">Tickets của tôi</TabsTrigger>
          <TabsTrigger value="new">Tạo ticket mới</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
        </TabsList>

        {/* Tickets List */}
        <TabsContent value="tickets" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm ticket..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-ticket"
                  />
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="open">Mới</SelectItem>
                    <SelectItem value="in-progress">Đang xử lý</SelectItem>
                    <SelectItem value="resolved">Đã giải quyết</SelectItem>
                    <SelectItem value="closed">Đã đóng</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Ưu tiên" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="urgent">Khẩn cấp</SelectItem>
                    <SelectItem value="high">Cao</SelectItem>
                    <SelectItem value="medium">Trung bình</SelectItem>
                    <SelectItem value="low">Thấp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tickets */}
          <div className="space-y-3">
            {filteredTickets.map((ticket) => {
              const StatusIcon = statusConfig[ticket.status].icon;
              return (
                <motion.div
                  key={ticket.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        {/* User Avatar */}
                        <Avatar className="w-10 h-10 border-2 border-primary/20">
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {ticket.createdBy.avatar}
                          </AvatarFallback>
                        </Avatar>

                        {/* Content */}
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-mono text-muted-foreground">
                                  {ticket.id}
                                </span>
                                <Badge className={`${priorityConfig[ticket.priority].color} text-white text-xs px-2`}>
                                  {priorityConfig[ticket.priority].label}
                                </Badge>
                              </div>
                              <h3 className="text-lg font-semibold mb-1">{ticket.subject}</h3>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {ticket.description}
                              </p>
                            </div>
                            <Badge className={statusConfig[ticket.status].color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig[ticket.status].label}
                            </Badge>
                          </div>

                          {/* Meta Info */}
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              <span>{ticket.createdBy.name}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{ticket.createdAt}</span>
                            </div>
                            {ticket.assignedTo && (
                              <div className="flex items-center gap-1">
                                <span>→</span>
                                <Avatar className="w-5 h-5">
                                  <AvatarFallback className="text-xs bg-muted">
                                    {ticket.assignedTo.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <span>{ticket.assignedTo.name}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              <span>{ticket.replies} replies</span>
                            </div>
                            <Badge variant="outline" className="text-xs">
                              {categoryConfig[ticket.category].label}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {filteredTickets.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <Headphones className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Không tìm thấy ticket</h3>
                <p className="text-muted-foreground">
                  Thử thay đổi bộ lọc hoặc tạo ticket mới
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* New Ticket Form */}
        <TabsContent value="new" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tạo yêu cầu hỗ trợ mới</CardTitle>
              <CardDescription>
                Điền thông tin chi tiết để chúng tôi có thể hỗ trợ bạn tốt nhất
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Tiêu đề</Label>
                <Input
                  id="subject"
                  placeholder="Mô tả ngắn gọn vấn đề của bạn"
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Danh mục</Label>
                  <Select 
                    value={newTicket.category} 
                    onValueChange={(value) => setNewTicket({ ...newTicket, category: value })}
                  >
                    <SelectTrigger id="category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technical">Kỹ thuật</SelectItem>
                      <SelectItem value="account">Tài khoản</SelectItem>
                      <SelectItem value="kpi">KPI</SelectItem>
                      <SelectItem value="report">Báo cáo</SelectItem>
                      <SelectItem value="other">Khác</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Mức độ ưu tiên</Label>
                  <Select 
                    value={newTicket.priority} 
                    onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}
                  >
                    <SelectTrigger id="priority">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Thấp</SelectItem>
                      <SelectItem value="medium">Trung bình</SelectItem>
                      <SelectItem value="high">Cao</SelectItem>
                      <SelectItem value="urgent">Khẩn cấp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Mô tả chi tiết</Label>
                <Textarea
                  id="description"
                  placeholder="Mô tả chi tiết vấn đề, các bước tái hiện lỗi (nếu có)..."
                  value={newTicket.description}
                  onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                  rows={6}
                />
              </div>

              <div className="flex gap-3">
                <Button className="gap-2">
                  <Send className="w-4 h-4" />
                  Gửi yêu cầu
                </Button>
                <Button variant="outline">Hủy</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* FAQ */}
        <TabsContent value="faq" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Câu hỏi thường gặp</CardTitle>
              <CardDescription>
                Tìm câu trả lời nhanh cho các câu hỏi phổ biến
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  {
                    q: "Làm thế nào để tạo KPI mới?",
                    a: "Vào menu KPIs > Tạo KPI, điền thông tin cần thiết và nhấn 'Lưu'."
                  },
                  {
                    q: "Tôi quên mật khẩu, phải làm sao?",
                    a: "Nhấn vào 'Quên mật khẩu' ở trang đăng nhập, hệ thống sẽ gửi link reset về email."
                  },
                  {
                    q: "Cách export báo cáo KPI?",
                    a: "Vào trang Reports, chọn khoảng thời gian và nhấn nút 'Export PDF' hoặc 'Export Excel'."
                  },
                  {
                    q: "Làm sao để mời người dùng mới?",
                    a: "Vào Users > Invite User, nhập email và chọn vai trò phù hợp."
                  },
                  {
                    q: "KPI của tôi cần được ai phê duyệt?",
                    a: "Phụ thuộc vào quyền hạn, thường là quản lý trực tiếp hoặc admin của phòng ban."
                  }
                ].map((faq, idx) => (
                  <Card key={idx} className="border-l-4 border-l-primary">
                    <CardHeader>
                      <CardTitle className="text-base">{faq.q}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{faq.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
