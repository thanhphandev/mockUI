import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import {
    Lock,
    ArrowLeft,
    CheckCircle2,
    Eye,
    EyeOff,
    Shield,
    AlertCircle
} from "lucide-react";

export default function ChangePassword() {
    const [, setLocation] = useLocation();
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Password strength calculation
    const calculatePasswordStrength = (password: string): number => {
        let strength = 0;
        if (password.length >= 8) strength += 25;
        if (password.length >= 12) strength += 25;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 15;
        if (/[^a-zA-Z0-9]/.test(password)) strength += 10;
        return Math.min(strength, 100);
    };

    const passwordStrength = calculatePasswordStrength(newPassword);

    const getStrengthColor = (strength: number): string => {
        if (strength < 40) return "bg-red-500";
        if (strength < 70) return "bg-yellow-500";
        return "bg-green-500";
    };

    const getStrengthText = (strength: number): string => {
        if (strength < 40) return "Yếu";
        if (strength < 70) return "Trung bình";
        return "Mạnh";
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validation
        if (newPassword !== confirmPassword) {
            setError("Mật khẩu mới không khớp");
            return;
        }

        if (newPassword.length < 8) {
            setError("Mật khẩu mới phải có ít nhất 8 ký tự");
            return;
        }

        if (newPassword === currentPassword) {
            setError("Mật khẩu mới không được trùng với mật khẩu hiện tại");
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            console.log("Change password:", { currentPassword, newPassword });
            setIsLoading(false);
            setIsSuccess(true);

            // Redirect to login after 2 seconds
            setTimeout(() => {
                setLocation("/auth/login");
            }, 2000);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <Card className="border-2 border-green-200 bg-green-50/50">
                        <CardContent className="pt-6 text-center space-y-4">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            >
                                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle2 className="w-8 h-8 text-white" />
                                </div>
                            </motion.div>

                            <div>
                                <h2 className="text-2xl font-bold text-green-900 mb-2">
                                    Đổi mật khẩu thành công!
                                </h2>
                                <p className="text-green-700">
                                    Mật khẩu của bạn đã được cập nhật. Vui lòng đăng nhập lại với mật khẩu mới.
                                </p>
                            </div>

                            <div className="pt-4">
                                <p className="text-sm text-muted-foreground">
                                    Đang chuyển hướng đến trang đăng nhập...
                                </p>
                                <Progress value={100} className="mt-2 h-1" />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5 p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
                data-testid="page-change-password"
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
                    <p className="text-muted-foreground">Đổi mật khẩu tài khoản của bạn</p>
                </motion.div>

                <Card className="border-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="w-5 h-5" />
                            Đổi mật khẩu
                        </CardTitle>
                        <CardDescription>
                            Nhập mật khẩu hiện tại và mật khẩu mới để cập nhật
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {/* Current Password */}
                            <div className="space-y-2">
                                <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="currentPassword"
                                        type={showCurrentPassword ? "text" : "password"}
                                        placeholder="Nhập mật khẩu hiện tại"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        required
                                        className="pl-10 pr-10"
                                        disabled={isLoading}
                                        data-testid="input-current-password"
                                        autoFocus
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showCurrentPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* New Password */}
                            <div className="space-y-2">
                                <Label htmlFor="newPassword">Mật khẩu mới</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="newPassword"
                                        type={showNewPassword ? "text" : "password"}
                                        placeholder="Nhập mật khẩu mới"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                        className="pl-10 pr-10"
                                        disabled={isLoading}
                                        data-testid="input-new-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showNewPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>

                                {/* Password Strength Indicator */}
                                {newPassword && (
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-muted-foreground">Độ mạnh mật khẩu:</span>
                                            <span className={`font-medium ${passwordStrength < 40 ? "text-red-500" :
                                                passwordStrength < 70 ? "text-yellow-500" :
                                                    "text-green-500"
                                                }`}>
                                                {getStrengthText(passwordStrength)}
                                            </span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${passwordStrength}%` }}
                                                transition={{ duration: 0.3 }}
                                                className={`h-full ${getStrengthColor(passwordStrength)}`}
                                            />
                                        </div>
                                    </div>
                                )}

                                <p className="text-xs text-muted-foreground">
                                    Tối thiểu 8 ký tự, nên bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt
                                </p>
                            </div>

                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới</Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        placeholder="Nhập lại mật khẩu mới"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                        className="pl-10 pr-10"
                                        disabled={isLoading}
                                        data-testid="input-confirm-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="w-4 h-4" />
                                        ) : (
                                            <Eye className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>
                                {confirmPassword && newPassword !== confirmPassword && (
                                    <p className="text-xs text-red-500">Mật khẩu không khớp</p>
                                )}
                                {confirmPassword && newPassword === confirmPassword && (
                                    <p className="text-xs text-green-500 flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3" />
                                        Mật khẩu khớp
                                    </p>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full gap-2"
                                disabled={isLoading || !currentPassword || !newPassword || !confirmPassword || newPassword !== confirmPassword}
                                data-testid="button-submit"
                            >

                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Đang cập nhật...
                                    </>
                                ) : (
                                    <>
                                        <Shield className="w-4 h-4" />
                                        Đổi mật khẩu
                                    </>
                                )}
                            </Button>

                            {/* Back Link */}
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
                    </CardContent>
                </Card>

                {/* Security Tips */}
                <motion.div
                    className="mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="bg-muted/30 border-dashed">
                        <CardContent className="pt-6">
                            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                                <Shield className="w-4 h-4 text-primary" />
                                Mẹo bảo mật
                            </h3>
                            <ul className="text-xs text-muted-foreground space-y-2">
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                                    <span>Sử dụng mật khẩu dài và phức tạp</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                                    <span>Không sử dụng lại mật khẩu từ các tài khoản khác</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                                    <span>Đổi mật khẩu định kỳ để bảo vệ tài khoản</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="w-3 h-3 mt-0.5 text-primary flex-shrink-0" />
                                    <span>Kích hoạt xác thực 2 yếu tố để tăng cường bảo mật</span>
                                </li>
                            </ul>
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
