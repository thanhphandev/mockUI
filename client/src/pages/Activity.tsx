import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { activities } from "@shared/mockData";
import { History, MessageCircle, Flag, Users, Plus, Edit, Trash } from "lucide-react";

export default function Activity() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "comment":
        return <MessageCircle className="w-4 h-4" />;
      case "create":
        return <Plus className="w-4 h-4" />;
      case "update":
        return <Edit className="w-4 h-4" />;
      case "complete":
        return <Flag className="w-4 h-4" />;
      case "delete":
        return <Trash className="w-4 h-4" />;
      default:
        return <History className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "complete":
        return "text-green-600 bg-green-50";
      case "create":
        return "text-blue-600 bg-blue-50";
      case "update":
        return "text-amber-600 bg-amber-50";
      case "delete":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  // Extended activities for better display
  const extendedActivities = [
    ...activities,
    {
      id: "5",
      user: "Hoàng Thị D",
      action: "xóa",
      target: "KPI Recruitment Q3",
      time: "3 ngày trước",
      type: "delete",
    },
    {
      id: "6",
      user: "Vũ Văn E",
      action: "cập nhật mục tiêu",
      target: "KPI Doanh thu Q4",
      time: "4 ngày trước",
      type: "update",
    },
    {
      id: "7",
      user: "Nguyễn Thị Mai",
      action: "thêm thành viên",
      target: "Team Marketing",
      time: "5 ngày trước",
      type: "create",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-activity"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Lịch sử hoạt động</h1>
        <p className="text-muted-foreground mt-1">Theo dõi tất cả hoạt động trong hệ thống</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hôm nay</p>
                <p className="text-2xl font-bold mt-1">12</p>
              </div>
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tuần này</p>
                <p className="text-2xl font-bold mt-1">48</p>
              </div>
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tháng này</p>
                <p className="text-2xl font-bold mt-1">156</p>
              </div>
              <History className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Người hoạt động</p>
                <p className="text-2xl font-bold mt-1">24</p>
              </div>
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Timeline hoạt động</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {extendedActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-4 border rounded-lg hover-elevate"
                data-testid={`activity-${activity.id}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.user}`} />
                          <AvatarFallback className="text-xs">{activity.user[0]}</AvatarFallback>
                        </Avatar>
                        <p className="text-sm">
                          <span className="font-semibold">{activity.user}</span>{" "}
                          <span className="text-muted-foreground">{activity.action}</span>{" "}
                          <span className="font-medium">{activity.target}</span>
                        </p>
                      </div>
                      <p className="text-xs text-muted-foreground ml-9">{activity.time}</p>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {activity.type === "complete"
                        ? "Hoàn thành"
                        : activity.type === "update"
                        ? "Cập nhật"
                        : activity.type === "create"
                        ? "Tạo mới"
                        : activity.type === "delete"
                        ? "Xóa"
                        : "Bình luận"}
                    </Badge>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
