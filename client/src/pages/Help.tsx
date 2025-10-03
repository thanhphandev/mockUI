import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Search,
  Book,
  Video,
  MessageCircle,
  Mail,
  Phone,
  FileText,
  CheckCircle,
} from "lucide-react";

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");
  const [supportForm, setSupportForm] = useState({
    subject: "",
    message: "",
  });

  const faqs = [
    {
      category: "Cơ bản",
      questions: [
        {
          q: "Làm thế nào để tạo KPI mới?",
          a: "Bạn có thể tạo KPI mới bằng cách vào trang 'Quản lý KPI', nhấn nút 'Tạo KPI mới', điền thông tin cần thiết như tên, mục tiêu, người phụ trách, deadline và nhấn 'Lưu'."
        },
        {
          q: "Làm sao để phân công KPI cho nhân viên?",
          a: "Vào chi tiết KPI, chọn 'Phân công', sau đó tìm và chọn người dùng hoặc nhóm muốn phân công. Bạn có thể chọn nhiều người cùng lúc."
        },
        {
          q: "Cách cập nhật tiến độ KPI?",
          a: "Mở trang chi tiết KPI, nhấn 'Cập nhật tiến độ', điều chỉnh thanh tiến độ hoặc nhập giá trị phần trăm, thêm ghi chú nếu cần và nhấn 'Lưu'."
        },
      ]
    },
    {
      category: "Quản lý",
      questions: [
        {
          q: "Làm thế nào để mời người dùng mới?",
          a: "Vào trang 'Quản lý Người Dùng', nhấn 'Mời người dùng', nhập email của người nhận, chọn vai trò và phòng ban, sau đó gửi lời mời."
        },
        {
          q: "Cách tạo và quản lý phòng ban?",
          a: "Truy cập 'Quản lý Phòng Ban', nhấn 'Tạo phòng ban mới', điền tên phòng ban, mô tả, chọn trưởng phòng và lưu lại."
        },
        {
          q: "Làm sao để xem báo cáo tổng hợp?",
          a: "Vào trang 'Báo Cáo & Phân Tích', chọn loại báo cáo (cá nhân, phòng ban hoặc toàn công ty), chọn khoảng thời gian và hệ thống sẽ hiển thị các biểu đồ và thống kê."
        },
      ]
    },
    {
      category: "Tài khoản",
      questions: [
        {
          q: "Cách đổi mật khẩu?",
          a: "Vào 'Thông tin cá nhân', chọn tab 'Đổi mật khẩu', nhập mật khẩu hiện tại, mật khẩu mới và xác nhận mật khẩu mới, sau đó nhấn 'Cập nhật'."
        },
        {
          q: "Làm thế nào để cập nhật thông tin cá nhân?",
          a: "Truy cập 'Thông tin cá nhân', chọn tab 'Thông tin cá nhân', chỉnh sửa các thông tin cần thiết và nhấn 'Lưu thay đổi'."
        },
      ]
    },
  ];

  const tutorials = [
    { title: "Hướng dẫn tạo KPI đầu tiên", duration: "5 phút", type: "video" },
    { title: "Cách phân công và theo dõi KPI", duration: "8 phút", type: "video" },
    { title: "Sử dụng Dashboard hiệu quả", duration: "6 phút", type: "video" },
    { title: "Quản lý phòng ban và người dùng", duration: "10 phút", type: "video" },
  ];

  const guides = [
    { title: "Hướng dẫn sử dụng tổng quan", icon: Book },
    { title: "Best practices cho KPI", icon: FileText },
    { title: "Cấu hình hệ thống", icon: FileText },
    { title: "Báo cáo và phân tích", icon: FileText },
  ];

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Support request:", supportForm);
    setSupportForm({ subject: "", message: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-help"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Trợ Giúp & Hỗ Trợ</h1>
        <p className="text-muted-foreground mt-1">Tìm câu trả lời và nhận hỗ trợ</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Tìm kiếm câu hỏi, hướng dẫn..."
              className="pl-12 h-12 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="faq" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4" data-testid="tabs-help">
          <TabsTrigger value="faq" data-testid="tab-faq">
            <HelpCircle className="w-4 h-4 mr-2" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="tutorials" data-testid="tab-tutorials">
            <Video className="w-4 h-4 mr-2" />
            Video
          </TabsTrigger>
          <TabsTrigger value="guides" data-testid="tab-guides">
            <Book className="w-4 h-4 mr-2" />
            Tài liệu
          </TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">
            <MessageCircle className="w-4 h-4 mr-2" />
            Liên hệ
          </TabsTrigger>
        </TabsList>

        <TabsContent value="faq" className="space-y-6">
          {faqs.map((category, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline">{category.category}</Badge>
                  Câu hỏi thường gặp
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, qIdx) => (
                    <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`}>
                      <AccordionTrigger className="text-left">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="tutorials">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="w-5 h-5" />
                Video hướng dẫn
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tutorials.map((tutorial, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-lg hover-elevate cursor-pointer"
                  data-testid={`tutorial-${idx}`}
                >
                  <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                    <Video className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold mb-1">{tutorial.title}</h3>
                  <p className="text-sm text-muted-foreground">{tutorial.duration}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="guides">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="w-5 h-5" />
                Tài liệu hướng dẫn
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {guides.map((guide, idx) => {
                const Icon = guide.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 border rounded-lg hover-elevate cursor-pointer"
                    data-testid={`guide-${idx}`}
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{guide.title}</h3>
                      <p className="text-sm text-muted-foreground">Tài liệu PDF</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Tải về
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-3">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-sm text-muted-foreground">support@kmspro.com</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-3">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Điện thoại</h3>
                <p className="text-sm text-muted-foreground">+84 123 456 789</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full mx-auto flex items-center justify-center mb-3">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">Live Chat</h3>
                <p className="text-sm text-muted-foreground">8:00 - 17:00 T2-T6</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Gửi yêu cầu hỗ trợ</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSupportSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Chủ đề *</Label>
                  <Input
                    id="subject"
                    placeholder="Mô tả ngắn gọn vấn đề của bạn"
                    value={supportForm.subject}
                    onChange={(e) => setSupportForm({ ...supportForm, subject: e.target.value })}
                    required
                    data-testid="input-subject"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Nội dung *</Label>
                  <Textarea
                    id="message"
                    placeholder="Mô tả chi tiết vấn đề bạn gặp phải..."
                    rows={6}
                    value={supportForm.message}
                    onChange={(e) => setSupportForm({ ...supportForm, message: e.target.value })}
                    required
                    data-testid="input-message"
                  />
                </div>
                <Button type="submit" className="w-full" data-testid="button-submit">
                  <Mail className="w-4 h-4 mr-2" />
                  Gửi yêu cầu
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
