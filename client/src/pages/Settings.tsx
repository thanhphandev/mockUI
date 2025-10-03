import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

export default function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-settings"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Cài Đặt</h1>
        <p className="text-muted-foreground mt-1">Quản lý cấu hình hệ thống</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Thông tin công ty</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Tên công ty</Label>
              <Input id="companyName" defaultValue="Công ty TNHH KMS Pro" data-testid="input-company-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyEmail">Email công ty</Label>
              <Input id="companyEmail" type="email" defaultValue="contact@kmspro.com" data-testid="input-company-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="companyPhone">Số điện thoại</Label>
              <Input id="companyPhone" defaultValue="+84 123 456 789" data-testid="input-company-phone" />
            </div>
            <Button className="w-full" data-testid="button-save-company">Lưu thay đổi</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cấu hình KPI mặc định</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="defaultPriority">Độ ưu tiên mặc định</Label>
              <Input id="defaultPriority" defaultValue="Trung bình" data-testid="input-default-priority" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="defaultDuration">Thời gian mặc định (ngày)</Label>
              <Input id="defaultDuration" type="number" defaultValue="30" data-testid="input-default-duration" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reminderDays">Nhắc nhở trước deadline (ngày)</Label>
              <Input id="reminderDays" type="number" defaultValue="7" data-testid="input-reminder-days" />
            </div>
            <Button className="w-full" data-testid="button-save-kpi-config">Lưu cấu hình</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông báo</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email thông báo</Label>
              <p className="text-sm text-muted-foreground">Nhận thông báo qua email</p>
            </div>
            <Switch defaultChecked data-testid="switch-email-notification" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Thông báo KPI mới</Label>
              <p className="text-sm text-muted-foreground">Nhận thông báo khi được giao KPI mới</p>
            </div>
            <Switch defaultChecked data-testid="switch-new-kpi-notification" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Thông báo deadline</Label>
              <p className="text-sm text-muted-foreground">Nhận nhắc nhở trước deadline</p>
            </div>
            <Switch defaultChecked data-testid="switch-deadline-notification" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Báo cáo tuần</Label>
              <p className="text-sm text-muted-foreground">Nhận báo cáo tổng hợp hàng tuần</p>
            </div>
            <Switch data-testid="switch-weekly-report" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
