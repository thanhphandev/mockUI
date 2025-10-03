import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Check, Flag, MessageSquare, Users, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Notifications() {
  const [notifications] = useState([
    {
      id: "1",
      type: "kpi",
      title: "KPI mới được giao",
      message: "Bạn được giao KPI: Tăng trưởng người dùng hàng tháng",
      time: "5 phút trước",
      read: false,
      user: "Nguyễn Thị Mai",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mai",
    },
    {
      id: "2",
      type: "comment",
      title: "Bình luận mới",
      message: "Trần Văn A đã bình luận về KPI của bạn",
      time: "2 giờ trước",
      read: false,
      user: "Trần Văn A",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TranA",
    },
    {
      id: "3",
      type: "team",
      title: "Thêm vào nhóm",
      message: "Bạn đã được thêm vào Team Marketing",
      time: "1 ngày trước",
      read: true,
      user: "Lê Thị B",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LeB",
    },
    {
      id: "4",
      type: "kpi",
      title: "Nhắc nhở deadline",
      message: "KPI 'Doanh thu Q4 2024' sắp đến hạn trong 3 ngày",
      time: "2 ngày trước",
      read: true,
      user: "Hệ thống",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=System",
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "kpi":
        return <Flag className="w-4 h-4" />;
      case "comment":
        return <MessageSquare className="w-4 h-4" />;
      case "team":
        return <Users className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const markAllAsRead = () => {
    console.log("Mark all as read");
  };

  const deleteNotification = (id: string) => {
    console.log("Delete notification:", id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-notifications"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Thông báo</h1>
          <p className="text-muted-foreground mt-1">
            {unreadCount > 0 ? `Bạn có ${unreadCount} thông báo chưa đọc` : "Tất cả thông báo đã được đọc"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead} data-testid="button-mark-all-read">
            <Check className="w-4 h-4 mr-2" />
            Đánh dấu đã đọc
          </Button>
        )}
      </div>

      <Tabs defaultValue="all">
        <TabsList data-testid="tabs-notifications">
          <TabsTrigger value="all" data-testid="tab-all">
            Tất cả
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 px-1.5">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="unread" data-testid="tab-unread">Chưa đọc</TabsTrigger>
          <TabsTrigger value="kpi" data-testid="tab-kpi">KPI</TabsTrigger>
          <TabsTrigger value="comments" data-testid="tab-comments">Bình luận</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-6">
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className={`${notification.read ? "" : "border-l-4 border-l-primary"} hover-elevate`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={notification.avatar} />
                      <AvatarFallback>{notification.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 bg-primary/10 rounded-md">
                            {getIcon(notification.type)}
                          </div>
                          <h3 className="font-semibold">{notification.title}</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {notification.time}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => deleteNotification(notification.id)}
                            data-testid={`button-delete-${notification.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">Từ: {notification.user}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="unread" className="space-y-3 mt-6">
          {notifications.filter(n => !n.read).map((notification) => (
            <Card key={notification.id} className="border-l-4 border-l-primary hover-elevate">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={notification.avatar} />
                    <AvatarFallback>{notification.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-primary/10 rounded-md">
                        {getIcon(notification.type)}
                      </div>
                      <h3 className="font-semibold">{notification.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="kpi" className="space-y-3 mt-6">
          {notifications.filter(n => n.type === "kpi").map((notification) => (
            <Card key={notification.id} className="hover-elevate">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={notification.avatar} />
                    <AvatarFallback>{notification.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="comments" className="space-y-3 mt-6">
          {notifications.filter(n => n.type === "comment").map((notification) => (
            <Card key={notification.id} className="hover-elevate">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage src={notification.avatar} />
                    <AvatarFallback>{notification.user[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-semibold">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
