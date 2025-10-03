import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { users } from "@shared/mockData";

export default function DepartmentForm() {
  const [, params] = useRoute("/departments/:action/:id?");
  const [, setLocation] = useLocation();
  const isEdit = params?.action === "edit";

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    manager: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setLocation("/departments");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-department-form"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation("/departments")} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {isEdit ? "Chỉnh sửa phòng ban" : "Tạo phòng ban mới"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isEdit ? "Cập nhật thông tin phòng ban" : "Thêm phòng ban mới vào hệ thống"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin phòng ban</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Tên phòng ban *</Label>
              <Input
                id="name"
                placeholder="Nhập tên phòng ban"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Mô tả</Label>
              <Textarea
                id="description"
                placeholder="Mô tả chức năng và nhiệm vụ của phòng ban"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                data-testid="input-description"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="manager">Trưởng phòng *</Label>
              <Select value={formData.manager} onValueChange={(value) => setFormData({ ...formData, manager: value })}>
                <SelectTrigger data-testid="select-manager">
                  <SelectValue placeholder="Chọn trưởng phòng" />
                </SelectTrigger>
                <SelectContent>
                  {users.filter(u => u.role === "Trưởng phòng").map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-end gap-3 pt-6">
              <Button type="button" variant="outline" onClick={() => setLocation("/departments")} data-testid="button-cancel">
                Hủy
              </Button>
              <Button type="submit" data-testid="button-submit">
                {isEdit ? "Cập nhật" : "Tạo phòng ban"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
