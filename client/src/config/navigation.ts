import {
  LayoutDashboard, Flag, Users, Building2, BarChart3, Settings,
  History, HelpCircle, FileText, CheckSquare, TrendingUp,
  Calendar as CalendarIcon, Building, Target, Plug, Shield,
  Activity as ActivityIcon, Users2, Database, ListChecks,
  SearchCode, Smartphone, Compass, Mail, ShieldCheck, Code,
  BarChart, Key, MessageSquare, Megaphone, Crown, BookOpen,
  Rocket, User, Bell, ClipboardList, FolderKanban, Workflow,
  FileBarChart, Headphones, GitBranch, Package, Briefcase, CreditCard,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";

// Định nghĩa kiểu dữ liệu Icon một cách rõ ràng hơn
type IconType = LucideIcon | ComponentType<{ className?: string }>;

export interface SubMenuItemType {
  title: string;
  url: string;
  icon: IconType;
  badge?: string;
}

export interface MenuItemType {
  title: string;
  url: string;
  icon: IconType;
  badge?: string;
  subItems?: SubMenuItemType[];
}

export interface MenuSectionType {
  title: string;
  items: MenuItemType[];
}

// Dữ liệu menu theo sections
export const menuSections: MenuSectionType[] = [
  {
    title: "Overview",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
      { title: "Executive", url: "/executive", icon: Crown },
      { title: "Notifications", url: "/notifications", icon: Bell, badge: "3" },
    ],
  },
  {
    title: "KPI Management",
    items: [
      {
        title: "KPIs",
        url: "/kpis",
        icon: Flag,
        subItems: [
          { title: "Overview", url: "/kpis/overview", icon: BarChart3 },
          { title: "Create New", url: "/kpis/create", icon: FileText },
          { title: "Templates", url: "/kpis/templates", icon: ClipboardList },
          { title: "Review", url: "/kpis/review", icon: CheckSquare },
          { title: "Bulk Actions", url: "/kpis/bulk", icon: ListChecks },
          { title: "History", url: "/kpis/history/kpi_001", icon: History },
          { title: "Analytics", url: "/kpis/analytics/kpi_001", icon: BarChart },
          { title: "Discussions", url: "/kpis/discussions", icon: MessageSquare },
        ],
      },
      { title: "Goals", url: "/goals", icon: Target },
      { title: "Projects", url: "/projects", icon: FolderKanban },
      { title: "Workflows", url: "/workflows", icon: Workflow },
    ],
  },
  {
    title: "Organization",
    items: [
      {
        title: "People",
        url: "/users",
        icon: Users,
        subItems: [
          { title: "All Users", url: "/users", icon: Users },
          { title: "Invite User", url: "/users/invite", icon: User },
        ],
      },
      {
        title: "Departments",
        url: "/departments",
        icon: Building2,
        subItems: [
          { title: "All Departments", url: "/departments", icon: Building2 },
          { title: "Create New", url: "/departments/create", icon: Building },
        ],
      },
      { title: "Teams", url: "/teams", icon: Users2 },
    ],
  },
  {
    title: "Analytics & Reports",
    items: [
      { title: "Analytics", url: "/analytics", icon: TrendingUp },
      { title: "Reports", url: "/reports", icon: FileBarChart },
      { title: "Calendar", url: "/calendar", icon: CalendarIcon },
      { title: "Activity Log", url: "/activity", icon: ActivityIcon },
    ],
  },
  {
    title: "Communication",
    items: [
      { title: "Announcements", url: "/announcements", icon: Megaphone },
      { title: "Support", url: "/support", icon: Headphones },
    ],
  },
];

// Menu settings riêng
export const settingsMenuItems: MenuItemType[] = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
    subItems: [
      { title: "General", url: "/settings", icon: Settings },
      { title: "Billing", url: "/settings/billing", icon: CreditCard },
      { title: "Integrations", url: "/integrations", icon: Plug },
      { title: "Roles & Permissions", url: "/settings/roles", icon: Shield },
      { title: "Audit Logs", url: "/settings/audit-logs", icon: ActivityIcon },
      { title: "Data Management", url: "/settings/data", icon: Database },
      { title: "Email Templates", url: "/settings/email-templates", icon: Mail },
      { title: "Compliance", url: "/settings/compliance", icon: ShieldCheck },
      { title: "API Documentation", url: "/settings/api-docs", icon: Code },
      { title: "License", url: "/settings/license", icon: Key },
      { title: "Mobile App", url: "/mobile", icon: Smartphone },
    ],
  },
];

// Menu utilities
export const utilityMenuItems: MenuItemType[] = [
  { title: "Search", url: "/search", icon: SearchCode },
  { title: "Preferences", url: "/preferences", icon: User },
  { title: "Knowledge Base", url: "/knowledge", icon: BookOpen },
  { title: "Release Notes", url: "/releases", icon: Rocket },
  { title: "Onboarding", url: "/onboarding", icon: Compass },
  { title: "Help Center", url: "/help", icon: HelpCircle },
];
