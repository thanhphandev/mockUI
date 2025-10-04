import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Trash2, Download, Share2, UserX, Lock } from "lucide-react";
import { TwoFactorDialog } from "@/components/TwoFactorDialog";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function TwoFactorDemo() {
  const [show2FADialog, setShow2FADialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [currentAction, setCurrentAction] = useState<{
    type: "delete" | "transfer" | "export" | "critical";
    title: string;
    description: string;
    confirmTitle: string;
    confirmDescription: string;
  } | null>(null);

  const criticalActions = [
    {
      type: "delete" as const,
      title: "Xóa dữ liệu quan trọng",
      description: "Xóa vĩnh viễn 100 KPI và tất cả dữ liệu liên quan",
      confirmTitle: "Xác nhận xóa dữ liệu",
      confirmDescription: "Bạn có chắc chắn muốn xóa 100 KPI? Hành động này không thể hoàn tác!",
      icon: Trash2,
      color: "bg-red-500/10 text-red-700 border-red-200",
      buttonVariant: "destructive" as const
    },
    {
      type: "transfer" as const,
      title: "Chuyển quyền quản trị",
      description: "Chuyển quyền Admin cho người dùng khác",
      confirmTitle: "Xác nhận chuyển quyền",
      confirmDescription: "Bạn sẽ mất quyền Admin sau khi chuyển. Tiếp tục?",
      icon: UserX,
      color: "bg-orange-500/10 text-orange-700 border-orange-200",
      buttonVariant: "default" as const
    },
    {
      type: "export" as const,
      title: "Xuất dữ liệu nhạy cảm",
      description: "Tải xuống toàn bộ database (bao gồm thông tin cá nhân)",
      confirmTitle: "Xác nhận xuất dữ liệu",
      confirmDescription: "Dữ liệu xuất ra bao gồm thông tin nhạy cảm. Bạn có chắc chắn?",
      icon: Download,
      color: "bg-blue-500/10 text-blue-700 border-blue-200",
      buttonVariant: "default" as const
    },
    {
      type: "critical" as const,
      title: "Chia sẻ công khai",
      description: "Công khai 50 báo cáo KPI ra bên ngoài",
      confirmTitle: "Xác nhận chia sẻ công khai",
      confirmDescription: "Báo cáo sẽ được chia sẻ công khai trên internet. Tiếp tục?",
      icon: Share2,
      color: "bg-purple-500/10 text-purple-700 border-purple-200",
      buttonVariant: "default" as const
    }
  ];

  const handleActionClick = (action: typeof criticalActions[0]) => {
    setCurrentAction(action);
    setShowConfirmDialog(true);
  };

  const handleConfirm = () => {
    setShowConfirmDialog(false);
    setShow2FADialog(true);
  };

  const handle2FAVerified = () => {
    console.log(`Action verified: ${currentAction?.type}`);
    // Execute the actual action here
    alert(`✅ Đã xác thực thành công! Thực hiện: ${currentAction?.title}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-2fa-demo"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
          <Shield className="w-8 h-8 text-primary" />
          Demo Xác thực 2FA
        </h1>
        <p className="text-muted-foreground mt-1">
          Thử nghiệm các hành động quan trọng yêu cầu xác thực 2 yếu tố
        </p>
      </div>

      {/* Info Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Tính năng bảo mật
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            <strong>Xác thực 2 yếu tố (2FA)</strong> yêu cầu bạn nhập mã xác thực khi thực hiện các hành động quan trọng như:
          </p>
          <ul className="text-sm space-y-2 ml-4">
            <li className="flex items-start gap-2">
              <Badge className="bg-red-500/10 text-red-700 shrink-0">Delete</Badge>
              <span>Xóa dữ liệu quan trọng (KPI, dự án, người dùng, ...)</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge className="bg-orange-500/10 text-orange-700 shrink-0">Transfer</Badge>
              <span>Chuyển quyền quản trị cho người khác</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge className="bg-blue-500/10 text-blue-700 shrink-0">Export</Badge>
              <span>Xuất dữ liệu nhạy cảm ra file</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge className="bg-purple-500/10 text-purple-700 shrink-0">Share</Badge>
              <span>Chia sẻ công khai thông tin nội bộ</span>
            </li>
          </ul>
          <div className="pt-3 border-t">
            <p className="text-sm font-medium mb-2">💡 Để test, sử dụng mã: <code className="px-2 py-1 bg-background border rounded">123456</code></p>
            <p className="text-xs text-muted-foreground">
              Trong môi trường production, mã sẽ được tạo từ Google Authenticator hoặc gửi qua email.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {criticalActions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <Card key={idx} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg ${action.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {action.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  variant={action.buttonVariant}
                  className="w-full gap-2"
                  onClick={() => handleActionClick(action)}
                >
                  <Lock className="w-4 h-4" />
                  Thực hiện (yêu cầu 2FA)
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle>Lịch sử hành động (Demo)</CardTitle>
          <CardDescription>
            Các hành động đã được xác thực bằng 2FA
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Trash2 className="w-4 h-4 text-red-600" />
                <div>
                  <div className="font-medium">Đã xóa 15 KPI</div>
                  <div className="text-muted-foreground">Xác thực qua Google Authenticator</div>
                </div>
              </div>
              <div className="text-muted-foreground">2 giờ trước</div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Download className="w-4 h-4 text-blue-600" />
                <div>
                  <div className="font-medium">Xuất dữ liệu nhân sự</div>
                  <div className="text-muted-foreground">Xác thực qua Email</div>
                </div>
              </div>
              <div className="text-muted-foreground">1 ngày trước</div>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <UserX className="w-4 h-4 text-orange-600" />
                <div>
                  <div className="font-medium">Chuyển quyền Admin</div>
                  <div className="text-muted-foreground">Xác thực qua Google Authenticator</div>
                </div>
              </div>
              <div className="text-muted-foreground">3 ngày trước</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{currentAction?.confirmTitle}</AlertDialogTitle>
            <AlertDialogDescription>
              {currentAction?.confirmDescription}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm}>
              Tiếp tục
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* 2FA Dialog */}
      <TwoFactorDialog
        open={show2FADialog}
        onOpenChange={setShow2FADialog}
        onVerified={handle2FAVerified}
        title={`Xác thực: ${currentAction?.title}`}
        description="Vui lòng nhập mã xác thực để tiếp tục"
        actionType={currentAction?.type || "critical"}
      />
    </motion.div>
  );
}
