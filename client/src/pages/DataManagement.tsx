import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Download,
  Upload,
  FileJson,
  FileSpreadsheet,
  Database,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function DataManagement() {
  const [exportFormat, setExportFormat] = useState("json");
  const [exportType, setExportType] = useState("all");
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  const exportData = async () => {
    setIsExporting(true);
    // Simulate export
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsExporting(false);
    console.log("Export:", { format: exportFormat, type: exportType });
  };

  const importData = async () => {
    setIsImporting(true);
    // Simulate import
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsImporting(false);
  };

  const exportStats = [
    {
      label: "KPI",
      count: 45,
      size: "2.3 MB",
      icon: FileJson,
    },
    {
      label: "Người dùng",
      count: 58,
      size: "890 KB",
      icon: FileJson,
    },
    {
      label: "Phòng ban",
      count: 4,
      size: "120 KB",
      icon: FileJson,
    },
    {
      label: "Báo cáo",
      count: 156,
      size: "5.6 MB",
      icon: FileSpreadsheet,
    },
  ];

  const recentExports = [
    {
      id: "1",
      name: "kpi_export_2024_12_10.json",
      date: "10/12/2024 14:30",
      size: "2.3 MB",
      status: "completed",
    },
    {
      id: "2",
      name: "users_export_2024_12_08.csv",
      date: "08/12/2024 10:15",
      size: "890 KB",
      status: "completed",
    },
    {
      id: "3",
      name: "full_backup_2024_12_01.sql",
      date: "01/12/2024 00:00",
      size: "45 MB",
      status: "completed",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-data-management"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Quản lý Dữ liệu</h1>
        <p className="text-muted-foreground mt-1">
          Export và Import dữ liệu hệ thống
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {exportStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <Badge variant="outline">{stat.size}</Badge>
                </div>
                <p className="text-2xl font-bold">{stat.count}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Tabs defaultValue="export" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="export">
            <Download className="w-4 h-4 mr-2" />
            Export
          </TabsTrigger>
          <TabsTrigger value="import">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </TabsTrigger>
        </TabsList>

        <TabsContent value="export" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Export dữ liệu</CardTitle>
                  <CardDescription>
                    Xuất dữ liệu từ hệ thống ra file
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Loại dữ liệu</Label>
                    <Select value={exportType} onValueChange={setExportType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả dữ liệu</SelectItem>
                        <SelectItem value="kpis">Chỉ KPI</SelectItem>
                        <SelectItem value="users">Chỉ người dùng</SelectItem>
                        <SelectItem value="departments">Chỉ phòng ban</SelectItem>
                        <SelectItem value="reports">Chỉ báo cáo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Định dạng file</Label>
                    <Select value={exportFormat} onValueChange={setExportFormat}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="json">
                          <div className="flex items-center gap-2">
                            <FileJson className="w-4 h-4" />
                            JSON
                          </div>
                        </SelectItem>
                        <SelectItem value="csv">
                          <div className="flex items-center gap-2">
                            <FileSpreadsheet className="w-4 h-4" />
                            CSV
                          </div>
                        </SelectItem>
                        <SelectItem value="excel">
                          <div className="flex items-center gap-2">
                            <FileSpreadsheet className="w-4 h-4" />
                            Excel (XLSX)
                          </div>
                        </SelectItem>
                        <SelectItem value="sql">
                          <div className="flex items-center gap-2">
                            <Database className="w-4 h-4" />
                            SQL Dump
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="p-4 bg-muted rounded-lg space-y-2">
                    <p className="text-sm font-semibold">Thông tin export:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Loại: {exportType === "all" ? "Tất cả dữ liệu" : exportType}</li>
                      <li>• Định dạng: {exportFormat.toUpperCase()}</li>
                      <li>• Dung lượng ước tính: ~{exportType === "all" ? "50" : "5"} MB</li>
                    </ul>
                  </div>

                  <Button
                    className="w-full"
                    onClick={exportData}
                    disabled={isExporting}
                  >
                    {isExporting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Đang export...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Export dữ liệu
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Lịch sử export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentExports.map((exp) => (
                  <div
                    key={exp.id}
                    className="p-3 border rounded-lg space-y-2 hover:bg-muted/50 cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold truncate">{exp.name}</p>
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{exp.date}</span>
                      <Badge variant="outline" className="text-xs">
                        {exp.size}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="import" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Import dữ liệu</CardTitle>
              <CardDescription>
                Nhập dữ liệu vào hệ thống từ file
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed rounded-lg p-12 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Kéo thả file vào đây</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  hoặc click để chọn file
                </p>
                <Button variant="outline">Chọn file</Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Hỗ trợ: JSON, CSV, XLSX, SQL (tối đa 100MB)
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-blue-900 text-sm">Lưu ý quan trọng</p>
                    <ul className="text-sm text-blue-800 mt-2 space-y-1">
                      <li>• Backup dữ liệu hiện tại trước khi import</li>
                      <li>• Kiểm tra định dạng file đúng chuẩn</li>
                      <li>• Import có thể mất vài phút với file lớn</li>
                    </ul>
                  </div>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={importData}
                disabled={isImporting}
                variant="secondary"
              >
                {isImporting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Đang import...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Bắt đầu import
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
