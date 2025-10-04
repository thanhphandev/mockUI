import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { departments } from "@shared/mockData";
import { UserPlus, Mail, Lock, User, Building2, Chrome, Github, CheckCircle2 } from "lucide-react";

export default function Register() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
    acceptTerms: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Register:", formData);
      setIsLoading(false);
      // Sau khi đăng ký thành công, chuyển đến trang Onboarding
      setLocation("/onboarding");
    }, 1500);
  };

  const handleSocialRegister = (provider: string) => {
    console.log(`Social register with ${provider}`);
    // In production: redirect to OAuth provider
    setLocation("/onboarding");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
        data-testid="page-register"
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
          <p className="text-muted-foreground">Tạo tài khoản mới và bắt đầu quản lý KPI</p>
        </motion.div>

        <Card className="border-2">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Đăng ký tài khoản
            </CardTitle>
            <CardDescription>
              Tạo tài khoản miễn phí để trải nghiệm đầy đủ tính năng
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Social Registration Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={() => handleSocialRegister("google")}
                data-testid="button-google-register"
              >
                <Chrome className="w-4 h-4" />
                <span className="hidden sm:inline">Google</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={() => handleSocialRegister("microsoft")}
                data-testid="button-microsoft-register"
              >
                <svg className="w-4 h-4" viewBox="0 0 23 23" fill="currentColor">
                  <path d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z"/>
                </svg>
                <span className="hidden sm:inline">Microsoft</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={() => handleSocialRegister("github")}
                data-testid="button-github-register"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">GitHub</span>
              </Button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Hoặc đăng ký với email
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">{/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Họ và tên *</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="name"
                      placeholder="Nguyễn Văn A"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="pl-10"
                      disabled={isLoading}
                      data-testid="input-name"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="pl-10"
                      disabled={isLoading}
                      data-testid="input-email"
                    />
                  </div>
                </div>
              </div>

              {/* Department */}
              <div className="space-y-2">
                <Label htmlFor="department">Phòng ban *</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
                  <Select
                    value={formData.department}
                    onValueChange={(value) => setFormData({ ...formData, department: value })}
                    disabled={isLoading}
                  >
                    <SelectTrigger className="pl-10" data-testid="select-department">
                      <SelectValue placeholder="Chọn phòng ban" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Mật khẩu *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      className="pl-10"
                      disabled={isLoading}
                      data-testid="input-password"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Tối thiểu 8 ký tự, bao gồm chữ và số</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Xác nhận mật khẩu *</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      required
                      className="pl-10"
                      disabled={isLoading}
                      data-testid="input-confirm-password"
                    />
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start space-x-2 rounded-lg border p-4 bg-muted/50">
                <Checkbox
                  id="terms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, acceptTerms: checked as boolean })
                  }
                  disabled={isLoading}
                  className="mt-0.5"
                  data-testid="checkbox-terms"
                />
                <label
                  htmlFor="terms"
                  className="text-sm leading-relaxed peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Tôi đồng ý với{" "}
                  <Link href="/terms" className="text-primary hover:underline font-medium">
                    điều khoản sử dụng
                  </Link>{" "}
                  và{" "}
                  <Link href="/privacy" className="text-primary hover:underline font-medium">
                    chính sách bảo mật
                  </Link>{" "}
                  của KPIPilot
                </label>
              </div>

              <Button
                type="submit"
                className="w-full gap-2"
                disabled={!formData.acceptTerms || isLoading}
                data-testid="button-register"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Đang tạo tài khoản...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Tạo tài khoản
                  </>
                )}
              </Button>
            </form>

            <Separator />

            <p className="text-sm text-center text-muted-foreground">
              Đã có tài khoản?{" "}
              <Link 
                href="/auth/login" 
                className="text-primary hover:underline font-semibold" 
                data-testid="link-login"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <motion.div
          className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { icon: CheckCircle2, text: "Miễn phí 30 ngày dùng thử" },
            { icon: CheckCircle2, text: "Không cần thẻ tín dụng" },
            { icon: CheckCircle2, text: "Hỗ trợ 24/7" }
          ].map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
              <benefit.icon className="w-4 h-4 text-green-600" />
              <span>{benefit.text}</span>
            </div>
          ))}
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
