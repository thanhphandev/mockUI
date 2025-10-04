import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield, AlertTriangle, Smartphone, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TwoFactorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onVerified: () => void;
  title?: string;
  description?: string;
  actionType?: "delete" | "transfer" | "export" | "critical";
}

export function TwoFactorDialog({
  open,
  onOpenChange,
  onVerified,
  title = "Xác thực hai yếu tố",
  description = "Vui lòng nhập mã xác thực để tiếp tục thao tác này",
  actionType = "critical"
}: TwoFactorDialogProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [method, setMethod] = useState<"app" | "email">("app");

  const actionConfig = {
    delete: { 
      icon: AlertTriangle, 
      color: "text-red-600",
      bgColor: "bg-red-50",
      message: "Bạn đang thực hiện thao tác xóa dữ liệu" 
    },
    transfer: { 
      icon: Shield, 
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      message: "Bạn đang thực hiện thao tác chuyển quyền" 
    },
    export: { 
      icon: Shield, 
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      message: "Bạn đang xuất dữ liệu nhạy cảm" 
    },
    critical: { 
      icon: Shield, 
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      message: "Đây là thao tác quan trọng" 
    }
  };

  const config = actionConfig[actionType];
  const Icon = config.icon;

  const handleVerify = async () => {
    if (code.length !== 6) {
      setError("Mã xác thực phải có 6 chữ số");
      return;
    }

    setIsVerifying(true);
    setError("");

    // Simulate API call
    setTimeout(() => {
      // Mock verification - in production, verify against backend
      if (code === "123456") {
        setIsVerifying(false);
        onVerified();
        setCode("");
        onOpenChange(false);
      } else {
        setError("Mã xác thực không đúng. Vui lòng thử lại.");
        setIsVerifying(false);
      }
    }, 1000);
  };

  const handleResendCode = () => {
    setError("");
    // Simulate sending new code
    console.log(`Sending 2FA code via ${method}`);
    // In production: call API to resend code
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(value);
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-full ${config.bgColor}`}>
              <Icon className={`w-5 h-5 ${config.color}`} />
            </div>
            <DialogTitle>{title}</DialogTitle>
          </div>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <Alert className={`${config.bgColor} border-0`}>
          <AlertDescription className={`${config.color} font-medium`}>
            ⚠️ {config.message}
          </AlertDescription>
        </Alert>

        <Tabs value={method} onValueChange={(v) => setMethod(v as "app" | "email")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="app" className="gap-2">
              <Smartphone className="w-4 h-4" />
              Ứng dụng
            </TabsTrigger>
            <TabsTrigger value="email" className="gap-2">
              <Mail className="w-4 h-4" />
              Email
            </TabsTrigger>
          </TabsList>

          <TabsContent value="app" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="code-app">Mã từ Google Authenticator / Authy</Label>
              <Input
                id="code-app"
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={code}
                onChange={handleCodeChange}
                className="text-center text-2xl tracking-widest font-mono"
                maxLength={6}
                autoFocus
                disabled={isVerifying}
              />
              <p className="text-xs text-muted-foreground text-center">
                Nhập mã 6 chữ số từ ứng dụng xác thực
              </p>
            </div>
          </TabsContent>

          <TabsContent value="email" className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="code-email">Mã từ Email</Label>
              <Input
                id="code-email"
                type="text"
                inputMode="numeric"
                placeholder="000000"
                value={code}
                onChange={handleCodeChange}
                className="text-center text-2xl tracking-widest font-mono"
                maxLength={6}
                disabled={isVerifying}
              />
              <p className="text-xs text-muted-foreground text-center">
                Kiểm tra email <strong>mai.nguyen@company.com</strong>
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleResendCode}
              className="w-full"
              disabled={isVerifying}
            >
              Gửi lại mã
            </Button>
          </TabsContent>
        </Tabs>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => {
              onOpenChange(false);
              setCode("");
              setError("");
            }}
            disabled={isVerifying}
          >
            Hủy
          </Button>
          <Button
            onClick={handleVerify}
            disabled={code.length !== 6 || isVerifying}
            className="gap-2"
          >
            {isVerifying ? (
              <>
                <span className="animate-spin">⏳</span>
                Đang xác thực...
              </>
            ) : (
              <>
                <Shield className="w-4 h-4" />
                Xác nhận
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
