import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  Mail,
  Search,
  Edit,
  Eye,
  Copy,
  Trash2,
  Plus,
  Send,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export default function EmailTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const templates = [
    {
      id: "1",
      name: "KPI Deadline Reminder",
      subject: "Nhắc nhở: KPI {{kpi_name}} sắp đến hạn",
      category: "reminder",
      lastUsed: "2 giờ trước",
      usage: 156,
      status: "active",
    },
    {
      id: "2",
      name: "KPI Assignment",
      subject: "Bạn được giao KPI mới: {{kpi_name}}",
      category: "assignment",
      lastUsed: "5 giờ trước",
      usage: 234,
      status: "active",
    },
    {
      id: "3",
      name: "KPI Completion",
      subject: "Chúc mừng! KPI {{kpi_name}} đã hoàn thành",
      category: "completion",
      lastUsed: "1 ngày trước",
      usage: 89,
      status: "active",
    },
    {
      id: "4",
      name: "Weekly Report",
      subject: "Báo cáo tuần: Tổng quan KPI của bạn",
      category: "report",
      lastUsed: "3 ngày trước",
      usage: 45,
      status: "active",
    },
    {
      id: "5",
      name: "Approval Request",
      subject: "Yêu cầu phê duyệt KPI: {{kpi_name}}",
      category: "approval",
      lastUsed: "5 ngày trước",
      usage: 67,
      status: "draft",
    },
    {
      id: "6",
      name: "Team Invitation",
      subject: "Lời mời tham gia nhóm {{team_name}}",
      category: "invitation",
      lastUsed: "1 tuần trước",
      usage: 23,
      status: "active",
    },
  ];

  const emailContent = {
    "1": {
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">KPIPilot</h1>
          </div>
          <div style="padding: 30px; background: #f9fafb;">
            <h2 style="color: #1f2937;">Xin chào {{user_name}},</h2>
            <p style="color: #4b5563; line-height: 1.6;">
              KPI của bạn <strong>{{kpi_name}}</strong> sẽ đến hạn vào ngày <strong>{{deadline}}</strong>.
            </p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 0; color: #6b7280;">Tiến độ hiện tại:</p>
              <h3 style="margin: 10px 0; color: #667eea;">{{progress}}%</h3>
              <div style="background: #e5e7eb; height: 8px; border-radius: 4px; overflow: hidden;">
                <div style="background: #667eea; height: 100%; width: {{progress}}%;"></div>
              </div>
            </div>
            <p style="color: #4b5563; line-height: 1.6;">
              Vui lòng cập nhật tiến độ và hoàn thành KPI đúng hạn.
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="{{kpi_url}}" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block;">
                Xem chi tiết KPI
              </a>
            </div>
          </div>
          <div style="background: #1f2937; padding: 20px; text-align: center; color: #9ca3af; font-size: 14px;">
            <p>© 2024 KPIPilot. All rights reserved.</p>
          </div>
        </div>
      `,
      variables: [
        "user_name",
        "kpi_name",
        "deadline",
        "progress",
        "kpi_url",
      ],
    },
    "2": {
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">KPIPilot</h1>
          </div>
          <div style="padding: 30px; background: #f9fafb;">
            <h2 style="color: #1f2937;">Xin chào {{user_name}},</h2>
            <p style="color: #4b5563; line-height: 1.6;">
              Bạn vừa được giao một KPI mới từ {{assigner_name}}.
            </p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea;">
              <h3 style="margin: 0 0 10px 0; color: #1f2937;">{{kpi_name}}</h3>
              <p style="color: #6b7280; margin: 0;">{{kpi_description}}</p>
              <div style="margin-top: 15px; display: flex; gap: 20px; flex-wrap: wrap;">
                <div>
                  <p style="margin: 0; color: #9ca3af; font-size: 12px;">MỤC TIÊU</p>
                  <p style="margin: 5px 0 0 0; color: #1f2937; font-weight: bold;">{{target_value}}</p>
                </div>
                <div>
                  <p style="margin: 0; color: #9ca3af; font-size: 12px;">DEADLINE</p>
                  <p style="margin: 5px 0 0 0; color: #1f2937; font-weight: bold;">{{deadline}}</p>
                </div>
              </div>
            </div>
            <div style="text-align: center; margin: 30px 0;">
              <a href="{{kpi_url}}" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block;">
                Bắt đầu thực hiện
              </a>
            </div>
          </div>
          <div style="background: #1f2937; padding: 20px; text-align: center; color: #9ca3af; font-size: 14px;">
            <p>© 2024 KPIPilot. All rights reserved.</p>
          </div>
        </div>
      `,
      variables: [
        "user_name",
        "assigner_name",
        "kpi_name",
        "kpi_description",
        "target_value",
        "deadline",
        "kpi_url",
      ],
    },
  };

  const filteredTemplates = templates.filter(
    (template) =>
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getCategoryBadge = (category: string) => {
    const variants: Record<string, any> = {
      reminder: { variant: "default", label: "Nhắc nhở" },
      assignment: { variant: "secondary", label: "Giao việc" },
      completion: { variant: "default", label: "Hoàn thành" },
      report: { variant: "outline", label: "Báo cáo" },
      approval: { variant: "secondary", label: "Phê duyệt" },
      invitation: { variant: "outline", label: "Mời tham gia" },
    };
    const config = variants[category] || { variant: "outline", label: category };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-email-templates"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Mẫu Email</h1>
        <p className="text-muted-foreground mt-1">
          Quản lý và tùy chỉnh các mẫu email thông báo
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm mẫu email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Tạo mẫu mới
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Danh sách mẫu</CardTitle>
              <CardDescription>{filteredTemplates.length} mẫu</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredTemplates.map((template) => (
                  <div
                    key={template.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedTemplate === template.id
                        ? "bg-primary/10 border-primary"
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-sm">{template.name}</h3>
                      {template.status === "active" ? (
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                      {template.subject}
                    </p>
                    <div className="flex items-center justify-between">
                      {getCategoryBadge(template.category)}
                      <span className="text-xs text-muted-foreground">
                        {template.usage} lần
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {selectedTemplate ? (
            <Tabs defaultValue="preview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="preview">
                  <Eye className="w-4 h-4 mr-2" />
                  Xem trước
                </TabsTrigger>
                <TabsTrigger value="edit">
                  <Edit className="w-4 h-4 mr-2" />
                  Chỉnh sửa
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Mail className="w-4 h-4 mr-2" />
                  Cài đặt
                </TabsTrigger>
              </TabsList>

              <TabsContent value="preview">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Xem trước email</CardTitle>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Copy className="w-4 h-4 mr-2" />
                          Sao chép
                        </Button>
                        <Button variant="outline" size="sm">
                          <Send className="w-4 h-4 mr-2" />
                          Gửi test
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4 p-4 bg-muted rounded-lg">
                      <p className="text-sm font-semibold mb-1">Subject:</p>
                      <p className="text-sm">
                        {
                          templates.find((t) => t.id === selectedTemplate)
                            ?.subject
                        }
                      </p>
                    </div>
                    <div
                      className="border rounded-lg p-4 bg-white"
                      dangerouslySetInnerHTML={{
                        __html:
                          emailContent[
                            selectedTemplate as keyof typeof emailContent
                          ]?.html || "<p>Template content not available</p>",
                      }}
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="edit">
                <Card>
                  <CardHeader>
                    <CardTitle>Chỉnh sửa mẫu email</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Tên mẫu</Label>
                      <Input
                        defaultValue={
                          templates.find((t) => t.id === selectedTemplate)?.name
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Tiêu đề email</Label>
                      <Input
                        defaultValue={
                          templates.find((t) => t.id === selectedTemplate)
                            ?.subject
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Nội dung HTML</Label>
                      <Textarea
                        rows={12}
                        className="font-mono text-xs"
                        defaultValue={
                          emailContent[
                            selectedTemplate as keyof typeof emailContent
                          ]?.html
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Biến động (Variables)</Label>
                      <div className="flex flex-wrap gap-2">
                        {emailContent[
                          selectedTemplate as keyof typeof emailContent
                        ]?.variables.map((variable) => (
                          <Badge key={variable} variant="outline">
                            {"{{" + variable + "}}"}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Sử dụng các biến này trong nội dung email
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button>Lưu thay đổi</Button>
                      <Button variant="outline">Hủy</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Cài đặt gửi email</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Loại thông báo</Label>
                      <Select
                        defaultValue={
                          templates.find((t) => t.id === selectedTemplate)
                            ?.category
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="reminder">Nhắc nhở</SelectItem>
                          <SelectItem value="assignment">Giao việc</SelectItem>
                          <SelectItem value="completion">Hoàn thành</SelectItem>
                          <SelectItem value="report">Báo cáo</SelectItem>
                          <SelectItem value="approval">Phê duyệt</SelectItem>
                          <SelectItem value="invitation">
                            Mời tham gia
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Trạng thái</Label>
                      <Select
                        defaultValue={
                          templates.find((t) => t.id === selectedTemplate)
                            ?.status
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Kích hoạt</SelectItem>
                          <SelectItem value="draft">Bản nháp</SelectItem>
                          <SelectItem value="archived">Lưu trữ</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <p className="text-sm font-semibold">Thống kê</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Số lần sử dụng</p>
                          <p className="font-semibold">
                            {
                              templates.find((t) => t.id === selectedTemplate)
                                ?.usage
                            }{" "}
                            lần
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Lần cuối</p>
                          <p className="font-semibold">
                            {
                              templates.find((t) => t.id === selectedTemplate)
                                ?.lastUsed
                            }
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                      <Button variant="destructive" size="sm">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Xóa mẫu
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-[500px]">
                <div className="text-center text-muted-foreground">
                  <Mail className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>Chọn một mẫu email để xem chi tiết</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  );
}
