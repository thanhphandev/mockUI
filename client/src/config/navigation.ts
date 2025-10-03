import {
  LayoutDashboard, Flag, Users, Building2, BarChart3, Settings,
  History, HelpCircle, FileText, CheckSquare, TrendingUp,
  Calendar as CalendarIcon, Building, Target, Plug, Shield,
  Activity as ActivityIcon, Users2, Database, ListChecks,
  SearchCode, Smartphone, Compass, Mail, ShieldCheck, Code,
  BarChart, Key, MessageSquare, Megaphone, Crown, BookOpen,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";

// Định nghĩa kiểu dữ liệu Icon một cách rõ ràng hơn
type IconType = LucideIcon | ComponentType<{ className?: string }>;

export interface SubMenuItemType {
  title: string;
  url: string;
  icon: IconType;
}

export interface MenuItemType {
  title: string;
  url: string;
  icon: IconType;
  subItems?: SubMenuItemType[];
}

// Dữ liệu menu chính
export const menuItems: MenuItemType[] = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Dashboard Lãnh đạo", url: "/executive", icon: Crown },
  {
    title: "KPI",
    url: "/kpis",
    icon: Flag,
    subItems: [
      { title: "KPI Overview", url: "/kpis/overview", icon: BarChart3 },
      { title: "Tạo KPI", url: "/kpis/create", icon: FileText },
      { title: "Templates", url: "/kpis/templates", icon: FileText },
      { title: "Review", url: "/kpis/review", icon: CheckSquare },
      { title: "Bulk Actions", url: "/kpis/bulk", icon: ListChecks },
      { title: "Lịch sử", url: "/kpis/history/kpi_001", icon: History },
      { title: "Analytics", url: "/kpis/analytics/kpi_001", icon: BarChart },
      { title: "Thảo luận", url: "/kpis/discussions", icon: MessageSquare },
    ],
  },
  { title: "Người Dùng", url: "/users", icon: Users },
  {
    title: "Phòng Ban",
    url: "/departments",
    icon: Building2,
    subItems: [
      { title: "Tạo Phòng Ban", url: "/departments/create", icon: Building },
      { title: "Danh Sách", url: "/departments", icon: Building2 },
    ],
  },
  { title: "Teams", url: "/teams", icon: Users2 },
  { title: "Mục tiêu", url: "/goals", icon: Target },
  { title: "Thông báo", url: "/announcements", icon: Megaphone },
  { title: "Báo Cáo", url: "/reports", icon: BarChart3 },
  { title: "Phân Tích", url: "/analytics", icon: TrendingUp },
  { title: "Lịch KPI", url: "/calendar", icon: CalendarIcon },
];

// Dữ liệu menu phụ
export const secondaryMenuItems: MenuItemType[] = [
  { 
    title: "Cài Đặt", 
    url: "/settings", 
    icon: Settings,
    subItems: [
      { title: "Tích hợp", url: "/integrations", icon: Plug },
      { title: "Vai trò & Quyền", url: "/settings/roles", icon: Shield },
      { title: "Audit Logs", url: "/settings/audit-logs", icon: ActivityIcon },
      { title: "Quản lý dữ liệu", url: "/settings/data", icon: Database },
      { title: "Email Templates", url: "/settings/email-templates", icon: Mail },
      { title: "Tuân thủ", url: "/settings/compliance", icon: ShieldCheck },
      { title: "API Docs", url: "/settings/api-docs", icon: Code },
      { title: "License", url: "/settings/license", icon: Key },
      { title: "Mobile", url: "/mobile", icon: Smartphone },
    ],
  },
  { title: "Tìm kiếm", url: "/search", icon: SearchCode },
  { title: "Hoạt động", url: "/activity", icon: ActivityIcon },
  { title: "Knowledge Base", url: "/knowledge", icon: BookOpen },
  { title: "Release Notes", url: "/releases", icon: Rocket },
  { title: "Hướng dẫn", url: "/onboarding", icon: Compass },
  { title: "Trợ giúp", url: "/help", icon: HelpCircle },
];
