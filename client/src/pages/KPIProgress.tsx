import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, Upload, FileText, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { kpis } from "@shared/mockData";

export default function KPIProgress() {
  const [, params] = useRoute("/kpis/progress/:id");
  const [, setLocation] = useLocation();
  const kpi = kpis.find((k) => k.id === params?.id);

  const [progress, setProgress] = useState(kpi?.currentProgress || 0);
  const [notes, setNotes] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const progressHistory = [
    { date: "10/12/2024", progress: 75, user: "Nguyễn Thị Mai", notes: "Đã hoàn thành 75% công việc, đang trong giai đoạn review" },
    { date: "05/12/2024", progress: 65, user: "Nguyễn Thị Mai", notes: "Cập nhật tiến độ tháng 12, đang đúng kế hoạch" },
    { date: "01/12/2024", progress: 58, user: "Nguyễn Thị Mai", notes: "Bắt đầu tháng mới, tăng tốc để đạt mục tiêu" },
    { date: "25/11/2024", progress: 52, user: "Nguyễn Thị Mai", notes: "Hoàn thành milestone quan trọng" },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = () => {
    console.log("Update progress:", { progress, notes, files: selectedFiles });
    setLocation(`/kpis/${params?.id}`);
  };

  if (!kpi) {
    return <div className="p-8">KPI không tồn tại</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-progress"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation(`/kpis/${params?.id}`)} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">Cập nhật tiến độ: {kpi.name}</h1>
          <p className="text-muted-foreground mt-1">Cập nhật tiến độ thực hiện KPI và ghi chú chi tiết</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thông tin KPI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Mục tiêu</p>
                  <p className="font-medium mt-1">{kpi.targetValue}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Deadline</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <p className="font-medium">{kpi.deadline}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Trạng thái hiện tại</p>
                  <Badge className="mt-1">{kpi.status}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tiến độ hiện tại</p>
                  <div className="mt-2">
                    <Progress value={kpi.currentProgress} className="h-2" />
                    <p className="text-sm font-medium mt-1">{kpi.currentProgress}%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cập nhật tiến độ mới</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Tiến độ (%)</Label>
                  <span className="text-2xl font-bold text-primary" data-testid="text-progress-value">{progress}%</span>
                </div>
                <Slider
                  value={[progress]}
                  onValueChange={(value) => setProgress(value[0])}
                  max={100}
                  step={1}
                  className="w-full"
                  data-testid="slider-progress"
                />
                <Progress value={progress} className="h-3" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Ghi chú / Mô tả tiến độ</Label>
                <Textarea
                  id="notes"
                  placeholder="Mô tả chi tiết về tiến độ công việc, những gì đã hoàn thành, khó khăn gặp phải..."
                  rows={6}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  data-testid="textarea-notes"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="files">Tài liệu đính kèm (tùy chọn)</Label>
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover-elevate cursor-pointer">
                  <input
                    id="files"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    data-testid="input-files"
                  />
                  <label htmlFor="files" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto" />
                    <p className="mt-2 text-sm text-muted-foreground">Click để chọn file hoặc kéo thả vào đây</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOC, XLS, PNG, JPG (tối đa 10MB)</p>
                  </label>
                </div>
                {selectedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded-lg" data-testid={`file-${index}`}>
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm flex-1">{file.name}</span>
                        <span className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setLocation(`/kpis/${params?.id}`)} data-testid="button-cancel">
                  Hủy
                </Button>
                <Button onClick={handleSubmit} data-testid="button-update">
                  Cập nhật tiến độ
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử cập nhật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {progressHistory.map((update, index) => (
                <div key={index} className="border-l-2 border-primary pl-4 pb-4" data-testid={`history-${index}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{update.progress}%</p>
                    <p className="text-xs text-muted-foreground">{update.date}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${update.user}`} />
                      <AvatarFallback>{update.user[0]}</AvatarFallback>
                    </Avatar>
                    <p className="text-xs text-muted-foreground">{update.user}</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{update.notes}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
