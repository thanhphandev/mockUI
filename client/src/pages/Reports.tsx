import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartCard } from "@/components/ChartCard";
import { KPICard } from "@/components/KPICard";
import { chartData } from "@shared/mockData";
import { motion } from "framer-motion";

export default function Reports() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-reports"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Báo Cáo & Phân Tích</h1>
        <p className="text-muted-foreground mt-1">Tổng hợp và phân tích dữ liệu KPI</p>
      </div>

      <Tabs defaultValue="personal" className="space-y-6">
        <TabsList data-testid="tabs-reports">
          <TabsTrigger value="personal" data-testid="tab-personal">Cá nhân</TabsTrigger>
          <TabsTrigger value="department" data-testid="tab-department">Phòng ban</TabsTrigger>
          <TabsTrigger value="company" data-testid="tab-company">Toàn công ty</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard title="KPI được giao" value="8" trend="up" trendValue="2" />
            <KPICard title="Đã hoàn thành" value="5" progress={62} />
            <KPICard title="Đang thực hiện" value="3" progress={75} />
            <KPICard title="Trung bình tiến độ" value="68%" trend="up" trendValue="5%" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Tiến độ cá nhân theo tháng"
              type="line"
              data={chartData.monthlyProgress}
              dataKey="value"
              xKey="month"
            />
            <ChartCard
              title="Phân bổ KPI cá nhân"
              type="pie"
              data={chartData.statusDistribution}
            />
          </div>
        </TabsContent>

        <TabsContent value="department" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard title="Tổng KPI phòng ban" value="25" trend="up" trendValue="5" />
            <KPICard title="Đã hoàn thành" value="15" progress={60} />
            <KPICard title="Đang thực hiện" value="8" progress={32} />
            <KPICard title="Chậm tiến độ" value="2" trend="down" trendValue="1" />
          </div>
          <ChartCard
            title="So sánh KPI theo phòng ban"
            type="bar"
            data={chartData.departmentKPIs}
            xKey="department"
          />
        </TabsContent>

        <TabsContent value="company" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard title="Tổng số KPI" value="120" trend="up" trendValue="15%" />
            <KPICard title="Đã hoàn thành" value="75" progress={62} />
            <KPICard title="Đang thực hiện" value="40" progress={33} />
            <KPICard title="Chậm tiến độ" value="5" trend="down" trendValue="2%" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard
              title="Xu hướng KPI toàn công ty"
              type="line"
              data={chartData.monthlyProgress}
              dataKey="value"
              xKey="month"
            />
            <ChartCard
              title="Phân bổ theo phòng ban"
              type="bar"
              data={chartData.departmentKPIs}
              xKey="department"
            />
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
