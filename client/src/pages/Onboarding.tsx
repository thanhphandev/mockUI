import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ArrowLeft, Sparkles, Target, Users, BarChart } from "lucide-react";
import { useLocation } from "wouter";

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: "Chào mừng đến với KPIPilot",
      description: "Hệ thống quản lý KPI thông minh cho doanh nghiệp của bạn",
      icon: Sparkles,
      content: (
        <div className="space-y-4 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-4">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <p className="text-lg">
            KPIPilot giúp bạn quản lý mục tiêu, theo dõi tiến độ và tối ưu hiệu suất làm việc
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-muted rounded-lg">
              <Target className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-semibold">Quản lý KPI</p>
              <p className="text-sm text-muted-foreground">Tạo và theo dõi mục tiêu</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-semibold">Phân công Team</p>
              <p className="text-sm text-muted-foreground">Giao việc hiệu quả</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <BarChart className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-semibold">Báo cáo chi tiết</p>
              <p className="text-sm text-muted-foreground">Phân tích dữ liệu</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: "Tạo KPI đầu tiên",
      description: "Bắt đầu bằng cách thiết lập mục tiêu cho team của bạn",
      icon: Target,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            KPI (Key Performance Indicator) là chỉ số đo lường hiệu suất công việc. 
            Hãy tạo KPI đầu tiên để bắt đầu!
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold">Đặt tên KPI</p>
                <p className="text-sm text-muted-foreground">
                  Ví dụ: "Tăng doanh thu Q4 2024"
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold">Thiết lập mục tiêu</p>
                <p className="text-sm text-muted-foreground">
                  Xác định giá trị cần đạt được
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold">Phân công người thực hiện</p>
                <p className="text-sm text-muted-foreground">
                  Giao KPI cho thành viên trong team
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      title: "Theo dõi tiến độ",
      description: "Cập nhật và theo dõi tiến độ thực hiện KPI",
      icon: BarChart,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Theo dõi tiến độ thực hiện KPI giúp bạn nắm bắt tình hình và kịp thời điều chỉnh
          </p>
          <div className="p-6 bg-muted rounded-lg">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Tăng doanh thu Q4 2024</span>
                <Badge>Đang tiến hành</Badge>
              </div>
              <Progress value={65} className="h-2" />
              <p className="text-sm text-muted-foreground mt-2">65% hoàn thành</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="text-center p-3 bg-background rounded">
                <p className="text-2xl font-bold">32.5 tỷ</p>
                <p className="text-xs text-muted-foreground">Hiện tại</p>
              </div>
              <div className="text-center p-3 bg-background rounded">
                <p className="text-2xl font-bold">50 tỷ</p>
                <p className="text-xs text-muted-foreground">Mục tiêu</p>
              </div>
            </div>
          </div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Cập nhật tiến độ thường xuyên
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Thêm ghi chú và file đính kèm
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Nhận thông báo về deadline
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 4,
      title: "Hoàn tất!",
      description: "Bạn đã sẵn sàng sử dụng KPIPilot",
      icon: CheckCircle,
      content: (
        <div className="space-y-4 text-center">
          <div className="w-20 h-20 bg-green-50 rounded-full mx-auto flex items-center justify-center mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <p className="text-lg">
            Chúc mừng! Bạn đã hoàn thành quá trình làm quen với hệ thống
          </p>
          <div className="bg-muted p-6 rounded-lg space-y-3">
            <p className="font-semibold">Tiếp theo, bạn có thể:</p>
            <ul className="space-y-2 text-left">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Tạo KPI đầu tiên cho team
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Mời thành viên tham gia
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Khám phá các tính năng khác
              </li>
            </ul>
          </div>
        </div>
      ),
    },
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setLocation("/");
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl"
      >
        <Card>
          <CardHeader>
            <div className="space-y-4">
              <Progress value={progress} className="h-2" />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Bước {currentStep + 1} / {steps.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h1 className="text-2xl md:text-3xl font-bold">
                    {steps[currentStep].title}
                  </h1>
                  <p className="text-muted-foreground">
                    {steps[currentStep].description}
                  </p>
                </div>

                <div>{steps[currentStep].content}</div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Quay lại
              </Button>

              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentStep
                        ? "bg-primary"
                        : index < currentStep
                        ? "bg-primary/50"
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>

              <Button onClick={nextStep}>
                {currentStep === steps.length - 1 ? "Bắt đầu" : "Tiếp theo"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="text-center mt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/")}
              >
                Bỏ qua hướng dẫn
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
