import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";

interface KPI {
  id: string;
  name: string;
  owner: string;
  department: string;
  status: string;
  currentProgress: number;
  deadline: string;
}

interface KPITableProps {
  kpis: KPI[];
  onViewDetail?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function KPITable({ kpis, onViewDetail, onEdit, onDelete }: KPITableProps) {
  const getStatusVariant = (status: string) => {
    if (status === "Đạt mục tiêu") return "default";
    if (status === "Đang tiến hành") return "secondary";
    if (status === "Chậm tiến độ") return "destructive";
    return "outline";
  };

  return (
    <div className="border rounded-md" data-testid="table-kpi">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Tên KPI</TableHead>
            <TableHead>Người phụ trách</TableHead>
            <TableHead>Phòng ban</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Tiến độ</TableHead>
            <TableHead>Deadline</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {kpis.map((kpi, index) => (
            <motion.tr
              key={kpi.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="hover-elevate"
              data-testid={`row-kpi-${kpi.id}`}
            >
              <TableCell className="font-medium">{kpi.name}</TableCell>
              <TableCell>{kpi.owner}</TableCell>
              <TableCell>{kpi.department}</TableCell>
              <TableCell>
                <Badge variant={getStatusVariant(kpi.status)}>{kpi.status}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Progress value={kpi.currentProgress} className="w-20 h-2" />
                  <span className="text-sm text-muted-foreground">{kpi.currentProgress}%</span>
                </div>
              </TableCell>
              <TableCell>{kpi.deadline}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" data-testid={`button-menu-${kpi.id}`}>
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewDetail?.(kpi.id)} data-testid={`menu-view-${kpi.id}`}>
                      Xem chi tiết
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit?.(kpi.id)} data-testid={`menu-edit-${kpi.id}`}>
                      Chỉnh sửa
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete?.(kpi.id)} className="text-destructive" data-testid={`menu-delete-${kpi.id}`}>
                      Xóa
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
