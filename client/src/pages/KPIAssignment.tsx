import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search, Users, X, Plus, GripVertical } from "lucide-react";
import { motion } from "framer-motion";
import { kpis, users, departments } from "@shared/mockData";

export default function KPIAssignment() {
  const [, params] = useRoute("/kpis/assign/:id");
  const [, setLocation] = useLocation();
  const kpi = kpis.find((k) => k.id === params?.id);

  const [searchTerm, setSearchTerm] = useState("");
  const [assignedItems, setAssignedItems] = useState<Array<{ id: string; name: string; type: "user" | "team"; avatar?: string }>>([]);
  const [role, setRole] = useState("Contributor");
  const [dueDate, setDueDate] = useState("");

  const availableUsers = users.map(u => ({ id: u.id, name: u.name, type: "user" as const, avatar: u.avatar }));
  const availableTeams = departments.map(d => ({ id: d.id, name: d.name, type: "team" as const }));
  const allItems = [...availableUsers, ...availableTeams];

  const filteredItems = allItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    !assignedItems.find(assigned => assigned.id === item.id && assigned.type === item.type)
  );

  const addToAssigned = (item: typeof allItems[0]) => {
    setAssignedItems([...assignedItems, item]);
  };

  const removeFromAssigned = (id: string, type: string) => {
    setAssignedItems(assignedItems.filter(item => !(item.id === id && item.type === type)));
  };

  const handleSubmit = () => {
    console.log("Assign KPI:", { assignedItems, role, dueDate });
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
      data-testid="page-kpi-assignment"
    >
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => setLocation(`/kpis/${params?.id}`)} data-testid="button-back">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">Phân công KPI: {kpi.name}</h1>
          <p className="text-muted-foreground mt-1">Phân công KPI cho người dùng hoặc nhóm để theo dõi tiến độ.</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <Label htmlFor="search-users">Chọn User(s) hoặc Team</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    id="search-users"
                    type="search"
                    placeholder="Tìm kiếm user hoặc team..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="input-search-users"
                  />
                </div>
              </div>

              <div className="border rounded-lg h-80 overflow-y-auto p-2 space-y-2 bg-muted/30">
                {filteredItems.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="flex items-center justify-between p-2 rounded-lg hover-elevate cursor-pointer"
                    onClick={() => addToAssigned(item)}
                    data-testid={`item-${item.type}-${item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      {item.type === "user" ? (
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={item.avatar} />
                          <AvatarFallback>{item.name[0]}</AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary" />
                        </div>
                      )}
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <Label>Người được phân công</Label>
              <div className="border-2 border-dashed rounded-lg p-4 min-h-80 flex flex-col items-center justify-center bg-muted/30">
                {assignedItems.length === 0 ? (
                  <div className="text-center">
                    <Plus className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="mt-2 text-sm text-muted-foreground">Chọn user hoặc team từ danh sách bên trái</p>
                  </div>
                ) : (
                  <div className="w-full space-y-2">
                    {assignedItems.map((item) => (
                      <div
                        key={`${item.type}-${item.id}`}
                        className="flex items-center justify-between p-2 rounded-lg bg-primary/10 border border-primary/20"
                        data-testid={`assigned-${item.type}-${item.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {item.type === "user" ? (
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={item.avatar} />
                              <AvatarFallback>{item.name[0]}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                              <Users className="w-4 h-4 text-primary" />
                            </div>
                          )}
                          <span className="text-sm font-medium">{item.name}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => removeFromAssigned(item.id, item.type)}
                          data-testid={`remove-${item.type}-${item.id}`}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="role" data-testid="select-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Owner">Owner</SelectItem>
                  <SelectItem value="Contributor">Contributor</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input
                id="due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                data-testid="input-due-date"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button variant="outline" onClick={() => setLocation(`/kpis/${params?.id}`)} data-testid="button-cancel">
              Hủy
            </Button>
            <Button onClick={handleSubmit} disabled={assignedItems.length === 0} data-testid="button-assign">
              Phân công
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
