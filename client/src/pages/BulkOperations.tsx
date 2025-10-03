import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  Search,
  Check,
  X,
  Edit,
  Trash2,
  MoreHorizontal,
  Archive,
  Send,
} from "lucide-react";
import { kpis } from "@shared/mockData";

export default function BulkOperations() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkAction, setBulkAction] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredKpis = kpis.filter(
    (kpi) =>
      kpi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kpi.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredKpis.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredKpis.map((kpi) => kpi.id));
    }
  };

  const applyBulkAction = () => {
    console.log("Bulk action:", bulkAction, "for items:", selectedIds);
    // Reset after action
    setSelectedIds([]);
    setBulkAction("");
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "default";
      case "in_progress":
        return "secondary";
      case "not_started":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Hoàn thành";
      case "in_progress":
        return "Đang thực hiện";
      case "not_started":
        return "Chưa bắt đầu";
      default:
        return status;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-bulk-operations"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Thao tác hàng loạt</h1>
        <p className="text-muted-foreground mt-1">
          Quản lý nhiều KPI cùng lúc
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm KPI..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button variant="outline">
          <MoreHorizontal className="w-4 h-4 mr-2" />
          Bộ lọc
        </Button>
      </div>

      {selectedIds.length > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{selectedIds.length} đã chọn</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedIds([])}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center gap-2 flex-1">
                <Select value={bulkAction} onValueChange={setBulkAction}>
                  <SelectTrigger className="w-full md:w-[240px] bg-white">
                    <SelectValue placeholder="Chọn hành động..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="approve">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-600" />
                        Phê duyệt
                      </div>
                    </SelectItem>
                    <SelectItem value="reject">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-red-600" />
                        Từ chối
                      </div>
                    </SelectItem>
                    <SelectItem value="archive">
                      <div className="flex items-center gap-2">
                        <Archive className="w-4 h-4" />
                        Lưu trữ
                      </div>
                    </SelectItem>
                    <SelectItem value="assign">
                      <div className="flex items-center gap-2">
                        <Send className="w-4 h-4" />
                        Gán người thực hiện
                      </div>
                    </SelectItem>
                    <SelectItem value="delete">
                      <div className="flex items-center gap-2">
                        <Trash2 className="w-4 h-4 text-red-600" />
                        Xóa
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  onClick={applyBulkAction}
                  disabled={!bulkAction}
                  className="w-full md:w-auto"
                >
                  Áp dụng
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Danh sách KPI</CardTitle>
              <CardDescription>
                {filteredKpis.length} KPI
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={selectedIds.length === filteredKpis.length && filteredKpis.length > 0}
                onCheckedChange={toggleSelectAll}
              />
              <span className="text-sm text-muted-foreground">Chọn tất cả</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {filteredKpis.map((kpi) => (
              <div
                key={kpi.id}
                className={`p-4 border rounded-lg hover:bg-muted/50 transition-colors ${
                  selectedIds.includes(kpi.id) ? "bg-blue-50 border-blue-200" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={selectedIds.includes(kpi.id)}
                    onCheckedChange={() => toggleSelect(kpi.id)}
                    className="mt-1"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold">{kpi.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {kpi.description}
                        </p>
                      </div>
                      <Badge variant={getStatusBadgeVariant(kpi.status)}>
                        {getStatusLabel(kpi.status)}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <span>Phòng ban:</span>
                        <Badge variant="outline">{kpi.department}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Người phụ trách:</span>
                        <span className="font-medium">{kpi.owner}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Tiến độ:</span>
                        <span className="font-medium">{kpi.currentProgress}%</span>
                      </div>
                    </div>
                  </div>

                  <Button variant="ghost" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredKpis.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Không tìm thấy KPI nào</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
