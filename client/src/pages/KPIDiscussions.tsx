import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Send,
  Paperclip,
  Smile,
  ThumbsUp,
  Heart,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  MoreVertical,
  Reply,
  Pin,
  Edit,
  Trash,
  AtSign,
  File,
  Image as ImageIcon,
  Clock,
} from "lucide-react";

export default function KPIDiscussions() {
  const [newComment, setNewComment] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const discussions = [
    {
      id: "1",
      kpiId: "kpi_001",
      kpiName: "Tăng doanh thu bán hàng",
      lastActivity: "5 phút trước",
      status: "active",
      commentCount: 12,
      unreadCount: 3,
      participants: [
        { id: "1", name: "Nguyễn Văn A", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An" },
        { id: "2", name: "Trần Thị B", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Binh" },
        { id: "3", name: "Lê Văn C", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chi" },
      ],
      isPinned: true,
    },
    {
      id: "2",
      kpiId: "kpi_002",
      kpiName: "Giảm chi phí vận hành",
      lastActivity: "2 giờ trước",
      status: "active",
      commentCount: 8,
      unreadCount: 0,
      participants: [
        { id: "4", name: "Phạm Văn D", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dung" },
        { id: "5", name: "Hoàng Thị E", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Em" },
      ],
      isPinned: false,
    },
    {
      id: "3",
      kpiId: "kpi_005",
      kpiName: "Tăng độ hài lòng khách hàng",
      lastActivity: "1 ngày trước",
      status: "resolved",
      commentCount: 15,
      unreadCount: 0,
      participants: [
        { id: "1", name: "Nguyễn Văn A", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An" },
      ],
      isPinned: false,
    },
  ];

  const comments = [
    {
      id: "c1",
      author: {
        name: "Nguyễn Văn A",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An",
        role: "Trưởng phòng Kinh doanh",
      },
      content: "Chúng ta cần tăng tốc trong Q4 để đạt mục tiêu. @TrầnThịB hãy cập nhật kế hoạch marketing nhé!",
      mentions: ["TrầnThịB"],
      timestamp: "10 phút trước",
      reactions: [
        { type: "like", count: 5, users: ["User1", "User2", "User3", "User4", "User5"] },
        { type: "heart", count: 2, users: ["User6", "User7"] },
      ],
      attachments: [],
      replies: [
        {
          id: "r1",
          author: {
            name: "Trần Thị B",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Binh",
            role: "Chuyên viên Marketing",
          },
          content: "Đã chuẩn bị xong chiến dịch mới! Sẽ launch vào tuần sau.",
          timestamp: "5 phút trước",
          reactions: [{ type: "like", count: 3, users: ["User1", "User2", "User3"] }],
        },
      ],
      isPinned: true,
      isEdited: false,
    },
    {
      id: "c2",
      author: {
        name: "Lê Văn C",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chi",
        role: "Phó giám đốc",
      },
      content: "Tôi có một số dữ liệu phân tích thị trường mới. Mọi người xem file đính kèm nhé!",
      mentions: [],
      timestamp: "1 giờ trước",
      reactions: [{ type: "like", count: 8, users: ["User1", "User2", "User3", "User4", "User5", "User6", "User7", "User8"] }],
      attachments: [
        { type: "pdf", name: "Market_Analysis_Q4.pdf", size: "2.5 MB" },
        { type: "xlsx", name: "Sales_Data.xlsx", size: "1.8 MB" },
      ],
      replies: [],
      isPinned: false,
      isEdited: true,
    },
    {
      id: "c3",
      author: {
        name: "Phạm Văn D",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dung",
        role: "Chuyên viên Phân tích",
      },
      content: "Theo dữ liệu hiện tại, chúng ta đang đi đúng hướng! Tuy nhiên cần chú ý đến chi phí quảng cáo.",
      mentions: [],
      timestamp: "2 giờ trước",
      reactions: [
        { type: "like", count: 4, users: ["User1", "User2", "User3", "User4"] },
        { type: "check", count: 2, users: ["User5", "User6"] },
      ],
      attachments: [
        { type: "image", name: "chart_comparison.png", size: "450 KB", url: "https://via.placeholder.com/400x300" },
      ],
      replies: [
        {
          id: "r2",
          author: {
            name: "Nguyễn Văn A",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=An",
            role: "Trưởng phòng Kinh doanh",
          },
          content: "Cảm ơn bạn! Tôi sẽ họp với team để điều chỉnh budget.",
          timestamp: "1 giờ trước",
          reactions: [],
        },
      ],
      isPinned: false,
      isEdited: false,
    },
  ];

  const getReactionIcon = (type: string) => {
    switch (type) {
      case "like":
        return <ThumbsUp className="w-4 h-4" />;
      case "heart":
        return <Heart className="w-4 h-4" />;
      case "check":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Smile className="w-4 h-4" />;
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case "image":
        return <ImageIcon className="w-5 h-5 text-blue-600" />;
      case "pdf":
        return <File className="w-5 h-5 text-red-600" />;
      case "xlsx":
        return <File className="w-5 h-5 text-green-600" />;
      default:
        return <File className="w-5 h-5 text-gray-600" />;
    }
  };

  const handleSendComment = () => {
    if (newComment.trim()) {
      console.log("Sending comment:", newComment);
      setNewComment("");
    }
  };

  const handleReply = (commentId: string) => {
    if (replyText.trim()) {
      console.log("Replying to", commentId, ":", replyText);
      setReplyText("");
      setReplyingTo(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-discussions"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Thảo luận KPI</h1>
          <p className="text-muted-foreground mt-1">
            Trao đổi và hợp tác về các mục tiêu
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Lọc
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Discussion List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Danh sách thảo luận
              </CardTitle>
            </div>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm thảo luận..."
                className="pl-9"
              />
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full grid grid-cols-3">
                <TabsTrigger value="all">Tất cả</TabsTrigger>
                <TabsTrigger value="active">Hoạt động</TabsTrigger>
                <TabsTrigger value="resolved">Đã xử lý</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="space-y-3 mt-4">
                {discussions.map((discussion) => (
                  <motion.div
                    key={discussion.id}
                    whileHover={{ x: 5 }}
                    className="p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {discussion.isPinned && (
                            <Pin className="w-4 h-4 text-orange-600" />
                          )}
                          <h3 className="font-semibold text-sm line-clamp-1">
                            {discussion.kpiName}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {discussion.kpiId}
                        </p>
                      </div>
                      {discussion.unreadCount > 0 && (
                        <Badge className="bg-blue-600 text-white">
                          {discussion.unreadCount}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center -space-x-2">
                        {discussion.participants.slice(0, 3).map((participant, index) => (
                          <Avatar key={index} className="w-6 h-6 border-2 border-background">
                            <AvatarImage src={participant.avatar} />
                            <AvatarFallback>{participant.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                        {discussion.participants.length > 3 && (
                          <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                            <span className="text-xs">+{discussion.participants.length - 3}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          {discussion.commentCount}
                        </div>
                        <Clock className="w-3 h-3" />
                        <span>{discussion.lastActivity}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Discussion Thread */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Tăng doanh thu bán hàng</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Badge variant="outline">KPI_001</Badge>
                  <span>•</span>
                  <span>12 bình luận</span>
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Comments */}
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
              {comments.map((comment) => (
                <div key={comment.id} className="space-y-3">
                  <div className={`${comment.isPinned ? "border-l-4 border-orange-500 pl-4" : ""}`}>
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={comment.author.avatar} />
                        <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-sm">
                                {comment.author.name}
                              </span>
                              {comment.isPinned && (
                                <Badge variant="outline" className="text-orange-600 border-orange-600">
                                  <Pin className="w-3 h-3 mr-1" />
                                  Ghim
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground">
                              {comment.author.role} • {comment.timestamp}
                              {comment.isEdited && " • Đã chỉnh sửa"}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>

                        <div className="text-sm">
                          {comment.content.split(" ").map((word, index) => {
                            if (word.startsWith("@")) {
                              return (
                                <span key={index} className="text-blue-600 font-semibold">
                                  {word}{" "}
                                </span>
                              );
                            }
                            return <span key={index}>{word} </span>;
                          })}
                        </div>

                        {/* Attachments */}
                        {comment.attachments.length > 0 && (
                          <div className="space-y-2">
                            {comment.attachments.map((attachment, index) => (
                              <div key={index}>
                                {attachment.type === "image" && "url" in attachment ? (
                                  <div className="border rounded-lg overflow-hidden max-w-md">
                                    <img
                                      src={attachment.url}
                                      alt={attachment.name}
                                      className="w-full h-auto"
                                    />
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-3 p-3 border rounded-lg max-w-md hover:bg-muted/50 cursor-pointer">
                                    {getFileIcon(attachment.type)}
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{attachment.name}</p>
                                      <p className="text-xs text-muted-foreground">{attachment.size}</p>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                      Tải về
                                    </Button>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Reactions */}
                        <div className="flex items-center gap-2">
                          {comment.reactions.map((reaction, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="h-7 text-xs"
                            >
                              {getReactionIcon(reaction.type)}
                              <span className="ml-1">{reaction.count}</span>
                            </Button>
                          ))}
                          <Button variant="ghost" size="sm" className="h-7 text-xs">
                            <Smile className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => setReplyingTo(comment.id)}
                          >
                            <Reply className="w-4 h-4 mr-1" />
                            Trả lời
                          </Button>
                        </div>

                        {/* Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="ml-6 space-y-3 border-l-2 pl-4 mt-4">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex items-start gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarImage src={reply.author.avatar} />
                                  <AvatarFallback>{reply.author.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-2">
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <span className="font-semibold text-sm">
                                        {reply.author.name}
                                      </span>
                                      <span className="text-xs text-muted-foreground">
                                        {reply.timestamp}
                                      </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                      {reply.author.role}
                                    </p>
                                  </div>
                                  <p className="text-sm">{reply.content}</p>
                                  {reply.reactions && reply.reactions.length > 0 && (
                                    <div className="flex items-center gap-2">
                                      {reply.reactions.map((reaction, index) => (
                                        <Button
                                          key={index}
                                          variant="outline"
                                          size="sm"
                                          className="h-6 text-xs"
                                        >
                                          {getReactionIcon(reaction.type)}
                                          <span className="ml-1">{reaction.count}</span>
                                        </Button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Reply Input */}
                        <AnimatePresence>
                          {replyingTo === comment.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-6 mt-3"
                            >
                              <div className="flex gap-2">
                                <Textarea
                                  placeholder="Viết trả lời..."
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  className="min-h-[60px]"
                                />
                              </div>
                              <div className="flex items-center justify-end gap-2 mt-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setReplyingTo(null)}
                                >
                                  Hủy
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => handleReply(comment.id)}
                                >
                                  <Send className="w-4 h-4 mr-2" />
                                  Gửi
                                </Button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* New Comment Input */}
            <div className="border-t pt-4 space-y-3">
              <Textarea
                placeholder="Viết bình luận... (Sử dụng @ để mention người dùng)"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[100px]"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Paperclip className="w-4 h-4 mr-2" />
                    Đính kèm
                  </Button>
                  <Button variant="outline" size="sm">
                    <AtSign className="w-4 h-4 mr-2" />
                    Mention
                  </Button>
                  <Button variant="outline" size="sm">
                    <Smile className="w-4 h-4 mr-2" />
                    Emoji
                  </Button>
                </div>
                <Button onClick={handleSendComment}>
                  <Send className="w-4 h-4 mr-2" />
                  Gửi bình luận
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
