import { useState } from "react";
import { KPITable } from "@/components/KPITable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { kpis } from "@shared/mockData";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

export default function KPIList() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredKPIs = kpis.filter((kpi) =>
    kpi.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-kpi-list"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Quản lý KPI</h1>
          <p className="text-muted-foreground mt-1">Danh sách tất cả KPI</p>
        </div>
        <Button onClick={() => setLocation("/kpis/create")} data-testid="button-create-kpi">
          <Plus className="w-4 h-4 mr-2" />
          Tạo KPI mới
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Tìm kiếm KPI..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search-kpi"
          />
        </div>
      </div>

      <KPITable
        kpis={filteredKPIs}
        onViewDetail={(id) => setLocation(`/kpis/${id}`)}
        onEdit={(id) => setLocation(`/kpis/edit/${id}`)}
        onDelete={(id) => console.log("Delete KPI:", id)}
      />
    </motion.div>
  );
}
