import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Reset password for:", email);
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
        data-testid="page-forgot-password"
      >
        {/* Logo & Title */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <motion.div 
              className="w-14 h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-primary-foreground text-2xl font-bold">K</span>
            </motion.div>
            <div className="text-left">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                KPIPilot
              </h1>
              <p className="text-sm text-muted-foreground">Performance Suite</p>
            </div>
          </div>
          <p className="text-muted-foreground">Khôi phục mật khẩu tài khoản của bạn</p>
        </motion.div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="w-5 h-5" />
              Quên mật khẩu?
            </CardTitle>
            <CardDescription>
              Nhập địa chỉ email đăng ký, chúng tôi sẽ gửi link khôi phục mật khẩu
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Địa chỉ Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10"
                      disabled={isLoading}
                      data-testid="input-email"
                      autoFocus
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Nhập email bạn đã sử dụng để đăng ký tài khoản
                  </p>
                </div>

                <Button 
                  type="submit" 
                  className="w-full gap-2"
                  disabled={isLoading}
                  data-testid="button-submit"
                >
                  {isLoading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Đang gửi...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" />
                      Gửi link khôi phục
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <Link 
                    href="/auth/login" 
                    className="text-sm text-primary hover:underline inline-flex items-center gap-2" 
                    data-testid="link-back-to-login"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Quay lại đăng nhập
                  </Link>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Email đã được gửi!</strong>
                    <p className="mt-2">
                      Chúng tôi đã gửi link khôi phục mật khẩu đến <strong>{email}</strong>. 
                      Vui lòng kiểm tra hộp thư đến (hoặc thư rác) và làm theo hướng dẫn.
                    </p>
                  </AlertDescription>
                </Alert>

                <div className="space-y-3 text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                  <p className="font-medium text-foreground">Không nhận được email?</p>
                  <ul className="space-y-1 ml-4 list-disc">
                    <li>Kiểm tra thư mục Spam/Junk</li>
                    <li>Đảm bảo email chính xác</li>
                    <li>Đợi vài phút và thử lại</li>
                  </ul>
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setIsSubmitted(false)}
                    data-testid="button-try-again"
                  >
                    Thử email khác
                  </Button>
                  <Link href="/auth/login" className="flex-1">
                    <Button className="w-full gap-2" data-testid="button-back-to-login">
                      <ArrowLeft className="w-4 h-4" />
                      Đăng nhập
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Help Section */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-muted/30 border-dashed">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Cần trợ giúp?{" "}
                <Link href="/support" className="text-primary hover:underline font-medium">
                  Liên hệ hỗ trợ
                </Link>
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div 
          className="mt-8 text-center text-xs text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>© 2024 KPIPilot. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
