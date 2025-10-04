import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useLocation } from "wouter";
import { 
  MessageSquare, ArrowLeft, Edit, Trash2, MoreVertical, 
  Pin, Calendar, Clock, User, Eye, ThumbsUp, Share2,
  Download, Bookmark
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

export default function AnnouncementDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const announcementId = params.id;
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  // Mock data
  const announcement = {
    id: announcementId || "1",
    title: "Triển khai hệ thống KPI Management mới",
    content: `Kính gửi toàn thể nhân viên,

Công ty chúng ta sẽ chính thức triển khai hệ thống KPI Management mới từ ngày 01/03/2024. Đây là một bước đi quan trọng trong việc hiện đại hóa quy trình quản lý hiệu suất và nâng cao năng suất làm việc.

**Các tính năng chính:**
- Dashboard theo dõi KPI real-time
- Tự động hóa quy trình phê duyệt
- Báo cáo và phân tích chi tiết
- Tích hợp với các hệ thống hiện có

**Lịch trình triển khai:**
1. Tuần 1-2: Đào tạo cho managers và team leads
2. Tuần 3: Pilot test với 3 departments
3. Tuần 4: Full deployment toàn công ty

**Yêu cầu hành động:**
- Tất cả nhân viên cần hoàn thành khóa đào tạo online trước 25/02/2024
- Managers cần chuẩn bị KPI templates cho team của mình
- IT Team sẵn sàng hỗ trợ technical issues

Mọi thắc mắc xin liên hệ HR Department hoặc IT Support.

Trân trọng,
Ban Giám Đốc`,
    category: "general" as const,
    priority: "high" as const,
    isPinned: true,
    status: "active" as const,
    author: {
      name: "Nguyễn Văn CEO",
      role: "CEO",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CEO"
    },
    publishDate: "10/02/2024 09:00",
    expiryDate: "10/03/2024",
    views: 342,
    likes: 45,
    commentsCount: 12,
    attachments: [
      { name: "KPI_System_Guide.pdf", size: "2.3 MB", type: "pdf" },
      { name: "Training_Schedule.xlsx", size: "156 KB", type: "excel" }
    ],
    tags: ["KPI", "System", "Training", "Important"],
    relatedAnnouncements: [
      { id: "2", title: "Lịch đào tạo KPI System", date: "12/02/2024" },
      { id: "3", title: "FAQ về hệ thống mới", date: "13/02/2024" }
    ],
    comments: [
      {
        id: "1",
        author: { name: "Trần Thị Manager", avatar: "TM" },
        content: "Hệ thống mới có hỗ trợ mobile app không ạ?",
        timestamp: "10/02/2024 10:30",
        replies: 2
      },
      {
        id: "2",
        author: { name: "Lê Văn Staff", avatar: "LS" },
        content: "Khóa đào tạo online được tổ chức ở đâu?",
        timestamp: "10/02/2024 11:15",
        replies: 1
      }
    ]
  };

  const categoryConfig = {
    general: { label: "Chung", color: "bg-blue-500/10 text-blue-700 border-blue-200" },
    urgent: { label: "Khẩn cấp", color: "bg-red-500/10 text-red-700 border-red-200" },
    policy: { label: "Chính sách", color: "bg-purple-500/10 text-purple-700 border-purple-200" },
    event: { label: "Sự kiện", color: "bg-green-500/10 text-green-700 border-green-200" },
    hr: { label: "Nhân sự", color: "bg-orange-500/10 text-orange-700 border-orange-200" }
  };

  const priorityConfig = {
    high: { label: "Cao", color: "bg-red-500" },
    medium: { label: "Trung bình", color: "bg-yellow-500" },
    low: { label: "Thấp", color: "bg-gray-500" }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto"
      data-testid="page-announcement-detail"
    >
      {/* Header */}
      <div className="space-y-4">
        <Button 
          variant="ghost" 
          className="gap-2 -ml-2" 
          onClick={() => setLocation("/announcements")}
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại danh sách
        </Button>
        
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              {announcement.isPinned && (
                <Pin className="w-5 h-5 text-orange-600" />
              )}
              <h1 className="text-2xl md:text-3xl font-bold">
                {announcement.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge className={categoryConfig[announcement.category].color}>
                {categoryConfig[announcement.category].label}
              </Badge>
              <Badge className={`${priorityConfig[announcement.priority].color} text-white`}>
                Priority: {priorityConfig[announcement.priority].label}
              </Badge>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Edit className="w-4 h-4 mr-2" />
                Chỉnh sửa
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="w-4 h-4 mr-2" />
                Chia sẻ
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="w-4 h-4 mr-2" />
                Tải xuống
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="w-4 h-4 mr-2" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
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

        {/* Engagement Stats */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Eye className="w-4 h-4" />
            <span>{announcement.views} lượt xem</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <ThumbsUp className="w-4 h-4" />
            <span>{announcement.likes} likes</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MessageSquare className="w-4 h-4" />
            <span>{announcement.comments.length} bình luận</span>
          </div>
        </div>

        <Separator />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Content Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Announcement Body */}
          <Card>
            <CardContent className="pt-6">
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {announcement.content}
                </div>
              </div>

              {/* Tags */}
              {announcement.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t">
                  {announcement.tags.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Button 
                  variant={liked ? "default" : "outline"} 
                  className="gap-2"
                  onClick={() => setLiked(!liked)}
                >
                  <ThumbsUp className="w-4 h-4" />
                  {liked ? "Đã thích" : "Thích"} ({announcement.likes + (liked ? 1 : 0)})
                </Button>
                <Button 
                  variant={bookmarked ? "default" : "outline"} 
                  className="gap-2"
                  onClick={() => setBookmarked(!bookmarked)}
                >
                  <Bookmark className="w-4 h-4" />
                  {bookmarked ? "Đã lưu" : "Lưu"}
                </Button>
                <Button variant="outline" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Chia sẻ
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Bình luận ({announcement.comments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">{/* New Comment */}
              <div className="space-y-3">
                <Textarea placeholder="Viết bình luận..." rows={3} />
                <Button>Gửi bình luận</Button>
              </div>

              <Separator />

              {/* Comments List */}
              {announcement.comments.map((comment) => (
                <div key={comment.id} className="space-y-2">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {comment.author.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <div className="bg-muted rounded-lg p-3">
                        <div className="font-semibold text-sm">{comment.author.name}</div>
                        <div className="text-sm mt-1">{comment.content}</div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{comment.timestamp}</span>
                        <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                          Trả lời ({comment.replies})
                        </Button>
                        <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                          <ThumbsUp className="w-3 h-3 mr-1" />
                          Thích
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Attachments */}
          {announcement.attachments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Tệp đính kèm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {announcement.attachments.map((file, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                        <Download className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{file.name}</div>
                        <div className="text-xs text-muted-foreground">{file.size}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Related Announcements */}
          {announcement.relatedAnnouncements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Thông báo liên quan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {announcement.relatedAnnouncements.map((related) => (
                  <div 
                    key={related.id}
                    className="p-3 rounded-lg border hover:bg-accent transition-colors cursor-pointer"
                    onClick={() => setLocation(`/announcements/${related.id}`)}
                  >
                    <div className="text-sm font-medium">{related.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{related.date}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Thông tin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <div className="text-muted-foreground">Người đăng</div>
                <div className="font-medium mt-1">{announcement.author.name}</div>
              </div>
              <Separator />
              <div>
                <div className="text-muted-foreground">Ngày đăng</div>
                <div className="font-medium mt-1">{announcement.publishDate}</div>
              </div>
              <Separator />
              <div>
                <div className="text-muted-foreground">Hết hạn</div>
                <div className="font-medium mt-1">{announcement.expiryDate || "Không có"}</div>
              </div>
              <Separator />
              <div>
                <div className="text-muted-foreground">Trạng thái</div>
                <Badge variant="outline" className="mt-1">
                  {announcement.status === "active" ? "Đang hiển thị" : "Đã hết hạn"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
