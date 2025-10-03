import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { kpis, departments } from "@shared/mockData";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Clock } from "lucide-react";
import { useLocation } from "wouter";

export default function Calendar() {
  const [, setLocation] = useLocation();
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11)); // December 2024
  const [viewMode, setViewMode] = useState("month");
  const [filterDept, setFilterDept] = useState("all");

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const monthNames = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
    "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];

  const getKPIsForDate = (day: number) => {
    return kpis.filter(kpi => {
      const [d, m, y] = kpi.deadline.split('/');
      return parseInt(d) === day && parseInt(m) === currentDate.getMonth() + 1;
    });
  };

  const upcomingDeadlines = kpis
    .map(kpi => {
      const [d, m, y] = kpi.deadline.split('/');
      const deadlineDate = new Date(parseInt(y), parseInt(m) - 1, parseInt(d));
      const today = new Date();
      const daysUntil = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return { ...kpi, daysUntil, deadlineDate };
    })
    .filter(kpi => kpi.daysUntil >= 0 && kpi.daysUntil <= 14)
    .sort((a, b) => a.daysUntil - b.daysUntil);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-8 space-y-6"
      data-testid="page-calendar"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Lịch KPI</h1>
          <p className="text-muted-foreground mt-1">Theo dõi deadline và kế hoạch thực hiện</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={filterDept} onValueChange={setFilterDept}>
            <SelectTrigger className="w-[180px]" data-testid="select-department">
              <SelectValue placeholder="Lọc theo phòng ban" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả phòng ban</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={viewMode} onValueChange={setViewMode}>
            <SelectTrigger className="w-[120px]" data-testid="select-view">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="month">Tháng</SelectItem>
              <SelectItem value="week">Tuần</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={previousMonth} data-testid="button-prev-month">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                    Hôm nay
                  </Button>
                  <Button variant="outline" size="icon" onClick={nextMonth} data-testid="button-next-month">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map(day => (
                  <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
                
                {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                  <div key={`empty-${index}`} className="aspect-square p-2 border border-transparent" />
                ))}
                
                {Array.from({ length: daysInMonth }).map((_, index) => {
                  const day = index + 1;
                  const dayKPIs = getKPIsForDate(day);
                  const isToday = day === 10 && currentDate.getMonth() === 11; // Mock today as Dec 10
                  
                  return (
                    <div
                      key={day}
                      className={`aspect-square p-2 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
                        isToday ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                      data-testid={`calendar-day-${day}`}
                    >
                      <div className={`text-sm font-medium mb-1 ${isToday ? 'text-primary' : ''}`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {dayKPIs.slice(0, 2).map(kpi => (
                          <div
                            key={kpi.id}
                            className="text-xs p-1 bg-primary/10 rounded truncate cursor-pointer hover:bg-primary/20"
                            onClick={() => setLocation(`/kpis/${kpi.id}`)}
                            title={kpi.name}
                          >
                            {kpi.name}
                          </div>
                        ))}
                        {dayKPIs.length > 2 && (
                          <div className="text-xs text-muted-foreground">+{dayKPIs.length - 2}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Deadline sắp tới
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDeadlines.length > 0 ? (
                upcomingDeadlines.map(kpi => (
                  <div
                    key={kpi.id}
                    className="p-3 border rounded-lg hover-elevate cursor-pointer"
                    onClick={() => setLocation(`/kpis/${kpi.id}`)}
                    data-testid={`deadline-${kpi.id}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <p className="font-semibold text-sm flex-1">{kpi.name}</p>
                      <Badge
                        variant={kpi.daysUntil <= 3 ? "destructive" : kpi.daysUntil <= 7 ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {kpi.daysUntil === 0 ? "Hôm nay" : `${kpi.daysUntil} ngày`}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${kpi.owner}`} />
                        <AvatarFallback className="text-xs">{kpi.owner[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">{kpi.owner}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">{kpi.deadline}</span>
                      <span className="text-xs font-medium">{kpi.currentProgress}%</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Clock className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Không có deadline sắp tới</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Thống kê tháng này</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tổng KPI</span>
                <span className="text-lg font-bold">{kpis.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Deadline tháng này</span>
                <span className="text-lg font-bold text-amber-600">
                  {kpis.filter(k => k.deadline.endsWith('/12/2024')).length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Đã hoàn thành</span>
                <span className="text-lg font-bold text-green-600">
                  {kpis.filter(k => k.status === "Đạt mục tiêu").length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
