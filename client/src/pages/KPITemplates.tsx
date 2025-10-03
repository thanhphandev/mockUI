import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Search, FileText, Tag, Clock, Plus } from "lucide-react";
import { useState } from "react";

export default function KPITemplates() {
  const [searchTerm, setSearchTerm] = useState("");

  const templates = [
    {
      id: "1",
      name: "Tăng trưởng doanh thu",
      category: "Kinh doanh",
      description: "Template cho KPI tăng trưởng doanh thu hàng tháng/quý",
      metrics: ["Doanh thu", "Tỷ lệ tăng trưởng", "Khách hàng mới"],
      usage: 24,
    },
    {
      id: "2",
      name: "Tuyển dụng nhân sự",
      category: "Nhân sự",
      description: "Template cho KPI tuyển dụng và onboarding nhân viên mới",
      metrics: ["Số lượng tuyển", "Thời gian tuyển", "Chất lượng ứng viên"],
      usage: 18,
    },
    {
      id: "3",
      name: "Chất lượng sản phẩm",
      category: "Kỹ thuật",
      description: "Template đo lường chất lượng và hiệu suất sản phẩm",
      metrics: ["Bug count", "Customer satisfaction", "Performance"],
      usage: 32,
    },
    {
      id: "4",
      name: "Marketing Campaign",
      category: "Marketing",
      description: "Template đo lường hiệu quả chiến dịch marketing",
      metrics: ["Reach", "Engagement", "Conversion rate", "ROI"],
      usage: 15,
    },
    {
      id: "5",
      name: "Customer Support",
      category: "Dịch vụ khách hàng",
      description: "Template đánh giá chất lượng dịch vụ khách hàng",
      metrics: ["Response time", "Resolution rate", "CSAT score"],
      usage: 21,
    },
    {
      id: "6",
      name: "Product Development",
      category: "Kỹ thuật",
      description: "Template theo dõi tiến độ phát triển sản phẩm",
      metrics: ["Sprint completion", "Feature delivery", "Code quality"],
      usage: 28,
    },
  ];

  const categories = ["Tất cả", "Kinh doanh", "Nhân sự", "Kỹ thuật", "Marketing", "Dịch vụ khách hàng"];

  const filteredTemplates = templates.filter(
    (template) =>
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-templates"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">KPI Templates</h1>
          <p className="text-muted-foreground mt-1">Thư viện template KPI có sẵn</p>
        </div>
        <Button data-testid="button-create-template">
          <Plus className="w-4 h-4 mr-2" />
          Tạo template mới
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Tìm kiếm template..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search"
          />
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((category) => (
          <Button key={category} variant="outline" size="sm" data-testid={`filter-${category}`}>
            <Tag className="w-3 h-3 mr-2" />
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="h-full hover-elevate cursor-pointer" data-testid={`template-${template.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                    <Badge variant="outline">{template.category}</Badge>
                  </div>
                  <FileText className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{template.description}</p>
                
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground">Metrics chính:</p>
                  <div className="flex flex-wrap gap-1">
                    {template.metrics.map((metric) => (
                      <Badge key={metric} variant="secondary" className="text-xs">
                        {metric}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Đã sử dụng {template.usage} lần</span>
                  </div>
                  <Button size="sm" variant="outline">
                    Sử dụng
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
