import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Shield, 
  Smartphone, 
  Mail, 
  Key, 
  Download, 
  Copy, 
  CheckCircle2,
  AlertTriangle,
  QrCode
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function TwoFactorSetup() {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [showSetupDialog, setShowSetupDialog] = useState(false);
  const [setupStep, setSetupStep] = useState<"qr" | "verify" | "backup">("qr");
  const [verificationCode, setVerificationCode] = useState("");
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedBackup, setCopiedBackup] = useState(false);

  // Mock secret key and QR code
  const secretKey = "JBSWY3DPEHPK3PXP";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=otpauth://totp/KPIPilot:mai.nguyen@company.com?secret=${secretKey}&issuer=KPIPilot`;

  const handleEnable2FA = () => {
    setShowSetupDialog(true);
    setSetupStep("qr");
    // Generate backup codes
    const codes = Array.from({ length: 8 }, () => 
      Math.random().toString(36).substring(2, 10).toUpperCase()
    );
    setBackupCodes(codes);
  };

  const handleDisable2FA = () => {
    // In production: show confirmation dialog with 2FA verification
    setIs2FAEnabled(false);
  };

  const handleVerifySetup = () => {
    // In production: verify code with backend
    if (verificationCode === "123456") {
      setSetupStep("backup");
    } else {
      alert("Mã xác thực không đúng");
    }
  };

  const handleCompleteSetup = () => {
    setIs2FAEnabled(true);
    setShowSetupDialog(false);
    setSetupStep("qr");
    setVerificationCode("");
  };

  const copyToClipboard = (text: string, type: "secret" | "backup") => {
    navigator.clipboard.writeText(text);
    if (type === "secret") {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } else {
      setCopiedBackup(true);
      setTimeout(() => setCopiedBackup(false), 2000);
    }
  };

  const downloadBackupCodes = () => {
    const content = `KPIPilot - Mã khôi phục 2FA\nNgày tạo: ${new Date().toLocaleDateString('vi-VN')}\n\n${backupCodes.join('\n')}\n\n⚠️ Lưu trữ các mã này ở nơi an toàn. Mỗi mã chỉ sử dụng được một lần.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kpipilot-2fa-backup-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/10">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Xác thực hai yếu tố (2FA)</CardTitle>
                <CardDescription className="mt-1">
                  Tăng cường bảo mật tài khoản với lớp xác thực thứ hai
                </CardDescription>
              </div>
            </div>
            {is2FAEnabled ? (
              <Badge className="bg-green-500/10 text-green-700 border-green-200">
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Đã kích hoạt
              </Badge>
            ) : (
              <Badge variant="outline" className="text-muted-foreground">
                Chưa kích hoạt
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {!is2FAEnabled ? (
            <div className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Bảo vệ tài khoản của bạn khỏi truy cập trái phép bằng cách kích hoạt xác thực hai yếu tố.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Lợi ích của 2FA:
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground ml-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Bảo vệ tài khoản ngay cả khi mật khẩu bị lộ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Yêu cầu xác thực cho các thao tác quan trọng</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Hỗ trợ nhiều phương thức xác thực (App, Email)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    <span>Mã khôi phục dự phòng khi mất thiết bị</span>
                  </li>
                </ul>
              </div>

              <Button onClick={handleEnable2FA} className="w-full gap-2">
                <Shield className="w-4 h-4" />
                Kích hoạt 2FA ngay
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Tài khoản của bạn đã được bảo vệ bằng xác thực hai yếu tố.
                </AlertDescription>
              </Alert>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">Ứng dụng xác thực</div>
                      <div className="text-sm text-muted-foreground">Google Authenticator, Authy</div>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Đang dùng
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">Email xác thực</div>
                      <div className="text-sm text-muted-foreground">mai.nguyen@company.com</div>
                    </div>
                  </div>
                  <Badge variant="outline">Dự phòng</Badge>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium">Mã khôi phục</div>
                      <div className="text-sm text-muted-foreground">8 mã còn lại</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Xem mã</Button>
                </div>
              </div>

              <Separator />

              <Button 
                variant="destructive" 
                onClick={handleDisable2FA}
                className="w-full"
              >
                Tắt xác thực hai yếu tố
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Setup Dialog */}
      <Dialog open={showSetupDialog} onOpenChange={setShowSetupDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Thiết lập xác thực hai yếu tố
            </DialogTitle>
            <DialogDescription>
              {setupStep === "qr" && "Quét mã QR bằng ứng dụng xác thực"}
              {setupStep === "verify" && "Xác nhận thiết lập"}
              {setupStep === "backup" && "Lưu mã khôi phục"}
            </DialogDescription>
          </DialogHeader>

          {setupStep === "qr" && (
            <div className="space-y-4">
              <Alert>
                <Smartphone className="h-4 w-4" />
                <AlertDescription>
                  Sử dụng Google Authenticator, Authy hoặc ứng dụng tương tự để quét mã QR
                </AlertDescription>
              </Alert>

              <div className="flex flex-col items-center space-y-4 p-6 bg-muted/30 rounded-lg">
                <div className="p-4 bg-white rounded-lg border-2 border-primary/20">
                  <img 
                    src={qrCodeUrl} 
                    alt="QR Code" 
                    className="w-48 h-48"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">Hoặc nhập mã thủ công:</p>
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-2 bg-background border rounded font-mono text-sm">
                      {secretKey}
                    </code>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(secretKey, "secret")}
                    >
                      {copiedCode ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              <Button onClick={() => setSetupStep("verify")} className="w-full">
                Tiếp tục
              </Button>
            </div>
          )}

          {setupStep === "verify" && (
            <div className="space-y-4">
              <Alert>
                <Key className="h-4 w-4" />
                <AlertDescription>
                  Nhập mã 6 chữ số từ ứng dụng xác thực để hoàn tất thiết lập
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                <Label htmlFor="verify-code">Mã xác thực</Label>
                <Input
                  id="verify-code"
                  type="text"
                  inputMode="numeric"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="text-center text-2xl tracking-widest font-mono"
                  maxLength={6}
                  autoFocus
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setSetupStep("qr")}
                  className="flex-1"
                >
                  Quay lại
                </Button>
                <Button 
                  onClick={handleVerifySetup}
                  disabled={verificationCode.length !== 6}
                  className="flex-1"
                >
                  Xác nhận
                </Button>
              </div>
            </div>
          )}

          {setupStep === "backup" && (
            <div className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Quan trọng!</strong> Lưu trữ các mã này ở nơi an toàn. Bạn sẽ cần chúng nếu mất quyền truy cập vào thiết bị xác thực.
                </AlertDescription>
              </Alert>

              <div className="p-4 bg-muted/30 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Mã khôi phục (8 mã)</h4>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(backupCodes.join('\n'), "backup")}
                    >
                      {copiedBackup ? (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadBackupCodes}
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Tải về
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-sm">
                  {backupCodes.map((code, idx) => (
                    <div key={idx} className="px-3 py-2 bg-background border rounded">
                      {code}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  💡 Mỗi mã chỉ có thể sử dụng một lần
                </p>
              </div>

              <Button onClick={handleCompleteSetup} className="w-full gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Hoàn tất thiết lập
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
