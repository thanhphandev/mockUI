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
  Search,
  Filter,
  SlidersHorizontal,
  Calendar,
  Users,
  Target,
  TrendingUp,
  Building,
  X,
} from "lucide-react";
import { kpis } from "@shared/mockData";

export default function AdvancedSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  
  const filters = {
    status: "",
    department: "",
    owner: "",
    priority: "",
    dateRange: "",
    progress: "",
  };

  const [filterValues, setFilterValues] = useState(filters);

  const applyFilter = (key: string, value: string) => {
    setFilterValues({ ...filterValues, [key]: value });
    if (value) {
      setActiveFilters({ ...activeFilters, [key]: value });
    } else {
      const newFilters = { ...activeFilters };
      delete newFilters[key];
      setActiveFilters(newFilters);
    }
  };

  const removeFilter = (key: string) => {
    const newValues = { ...filterValues, [key]: "" };
    const newActiveFilters = { ...activeFilters };
    delete newActiveFilters[key];
    setFilterValues(newValues);
    setActiveFilters(newActiveFilters);
  };

  const clearAllFilters = () => {
    setFilterValues(filters);
    setActiveFilters({});
    setSearchQuery("");
  };

  const filteredKpis = kpis.filter((kpi) => {
    const matchesSearch =
      searchQuery === "" ||
      kpi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kpi.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      !filterValues.status || kpi.status === filterValues.status;
    
    const matchesDepartment =
      !filterValues.department || kpi.department === filterValues.department;

    const matchesOwner =
      !filterValues.owner || kpi.owner === filterValues.owner;

    return matchesSearch && matchesStatus && matchesDepartment && matchesOwner;
  });

  const getFilterLabel = (key: string, value: string) => {
    const labels: Record<string, Record<string, string>> = {
      status: {
        completed: "Hoàn thành",
        in_progress: "Đang thực hiện",
        not_started: "Chưa bắt đầu",
      },
      priority: {
        high: "Cao",
        medium: "Trung bình",
        low: "Thấp",
      },
      progress: {
        "0-25": "0-25%",
        "25-50": "25-50%",
        "50-75": "50-75%",
        "75-100": "75-100%",
      },
    };

    return labels[key]?.[value] || value;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-advanced-search"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Tìm kiếm nâng cao</h1>
        <p className="text-muted-foreground mt-1">
          Tìm kiếm và lọc KPI với nhiều tiêu chí
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5" />
            Tìm kiếm
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Nhập từ khóa tìm kiếm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-base"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="filters" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="filters">
            <Filter className="w-4 h-4 mr-2" />
            Bộ lọc
          </TabsTrigger>
          <TabsTrigger value="advanced">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Nâng cao
          </TabsTrigger>
        </TabsList>

        <TabsContent value="filters" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Trạng thái
              </Label>
              <Select
                value={filterValues.status}
                onValueChange={(value) => applyFilter("status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="in_progress">Đang thực hiện</SelectItem>
                  <SelectItem value="not_started">Chưa bắt đầu</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                Phòng ban
              </Label>
              <Select
                value={filterValues.department}
                onValueChange={(value) => applyFilter("department", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả phòng ban" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="Kinh doanh">Kinh doanh</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Kỹ thuật">Kỹ thuật</SelectItem>
                  <SelectItem value="Nhân sự">Nhân sự</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Người phụ trách
              </Label>
              <Select
                value={filterValues.owner}
                onValueChange={(value) => applyFilter("owner", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="Nguyễn Văn A">Nguyễn Văn A</SelectItem>
                  <SelectItem value="Trần Thị B">Trần Thị B</SelectItem>
                  <SelectItem value="Lê Văn C">Lê Văn C</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Độ ưu tiên
              </Label>
              <Select
                value={filterValues.priority}
                onValueChange={(value) => applyFilter("priority", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="high">Cao</SelectItem>
                  <SelectItem value="medium">Trung bình</SelectItem>
                  <SelectItem value="low">Thấp</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Thời gian
              </Label>
              <Select
                value={filterValues.dateRange}
                onValueChange={(value) => applyFilter("dateRange", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="this_week">Tuần này</SelectItem>
                  <SelectItem value="this_month">Tháng này</SelectItem>
                  <SelectItem value="this_quarter">Quý này</SelectItem>
                  <SelectItem value="this_year">Năm nay</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Tiến độ
              </Label>
              <Select
                value={filterValues.progress}
                onValueChange={(value) => applyFilter("progress", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tất cả" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="0-25">0-25%</SelectItem>
                  <SelectItem value="25-50">25-50%</SelectItem>
                  <SelectItem value="50-75">50-75%</SelectItem>
                  <SelectItem value="75-100">75-100%</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tìm kiếm theo điều kiện tùy chỉnh</CardTitle>
              <CardDescription>
                Sử dụng các toán tử logic để xây dựng truy vấn phức tạp
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Truy vấn tùy chỉnh</Label>
                <Textarea
                  placeholder="Ví dụ: status = 'in_progress' AND department = 'Kinh doanh' AND progress > 50"
                  rows={4}
                  className="font-mono text-sm"
                />
              </div>
              <Button>Áp dụng truy vấn</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {Object.keys(activeFilters).length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold">Bộ lọc đang áp dụng:</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="h-auto p-1"
              >
                Xóa tất cả
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(activeFilters).map(([key, value]) => (
                <Badge
                  key={key}
                  variant="secondary"
                  className="pl-3 pr-1 py-1 gap-2"
                >
                  {getFilterLabel(key, value)}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeFilter(key)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Kết quả tìm kiếm</CardTitle>
            <Badge variant="outline">{filteredKpis.length} KPI</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredKpis.map((kpi) => (
              <div
                key={kpi.id}
                className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold">{kpi.name}</h3>
                  <Badge
                    variant={
                      kpi.status === "completed"
                        ? "default"
                        : kpi.status === "in_progress"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {kpi.status === "completed"
                      ? "Hoàn thành"
                      : kpi.status === "in_progress"
                      ? "Đang thực hiện"
                      : "Chưa bắt đầu"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {kpi.description}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span>Phòng ban: {kpi.department}</span>
                  <span>Người phụ trách: {kpi.owner}</span>
                  <span>Tiến độ: {kpi.currentProgress}%</span>
                </div>
              </div>
            ))}

            {filteredKpis.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>Không tìm thấy KPI nào phù hợp</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
