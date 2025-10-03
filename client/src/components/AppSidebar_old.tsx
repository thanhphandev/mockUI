// src/components/AppSidebar.tsx

import { useState, useEffect, FC } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Flag, Users, Building2, BarChart3, Settings,
  History, HelpCircle, FileText, CheckSquare, TrendingUp,
  Calendar as CalendarIcon, ChevronDown,
  Building, Target, Plug, Shield, Activity as ActivityIcon,
  Users2, Database, ListChecks, SearchCode, Smartphone, Compass,
  Mail, ShieldCheck, Code, BarChart, Key, MessageSquare, Megaphone,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { MenuItemType, SubMenuItemType } from "../../../shared/navigation"

// Dữ liệu menu giờ đây được kiểm tra kiểu chặt chẽ bởi `MenuItemType`
const menuItems: MenuItemType[] = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  {
    title: "KPI",
    url: "/kpis",
    icon: Flag,
    subItems: [
      { title: "KPI Overview", url: "/kpis/overview", icon: BarChart3 },
      { title: "Tạo KPI", url: "/kpis/create", icon: FileText },
      { title: "KPI Templates", url: "/kpis/templates", icon: FileText },
      { title: "KPI Review", url: "/kpis/review", icon: CheckSquare },
      { title: "Thao tác hàng loạt", url: "/kpis/bulk", icon: ListChecks },
      { title: "Lịch sử thay đổi", url: "/kpis/history/kpi_001", icon: History },
      { title: "Phân tích KPI", url: "/kpis/analytics/kpi_001", icon: BarChart },
      { title: "Thảo luận KPI", url: "/kpis/discussions", icon: MessageSquare },
    ],
  },
  { title: "Người Dùng", url: "/users", icon: Users },
  {
    title: "Phòng Ban",
    url: "/departments",
    icon: Building2,
    subItems: [
      { title: "Tạo Phòng Ban", url: "/departments/create", icon: Building },
      { title: "Danh Sách Phòng Ban", url: "/departments", icon: Building2 },
    ],
  },
  { title: "Teams", url: "/teams", icon: Users2 },
  { title: "Mục tiêu", url: "/goals", icon: Target },
  { title: "Tìm kiếm nâng cao", url: "/search", icon: SearchCode },
  { title: "Báo Cáo", url: "/reports", icon: BarChart3 },
  { title: "Phân Tích", url: "/analytics", icon: TrendingUp },
  { title: "Lịch KPI", url: "/calendar", icon: CalendarIcon },
  { title: "Hoạt động", url: "/activity", icon: History },
  { title: "Thông báo", url: "/announcements", icon: Megaphone },
];

const secondaryMenuItems: MenuItemType[] = [
  { 
    title: "Cài Đặt", 
    url: "/settings", 
    icon: Settings,
    subItems: [
      { title: "Tích hợp", url: "/integrations", icon: Plug },
      { title: "Vai trò & Quyền", url: "/settings/roles", icon: Shield },
      { title: "Audit Logs", url: "/settings/audit-logs", icon: ActivityIcon },
      { title: "Quản lý dữ liệu", url: "/settings/data", icon: Database },
      { title: "Mẫu Email", url: "/settings/email-templates", icon: Mail },
      { title: "Tuân thủ", url: "/settings/compliance", icon: ShieldCheck },
      { title: "API Docs", url: "/settings/api-docs", icon: Code },
      { title: "Quản lý License", url: "/settings/license", icon: Key },
      { title: "Giao diện Mobile", url: "/mobile", icon: Smartphone },
    ],
  },
  { title: "Hướng dẫn sử dụng", url: "/onboarding", icon: Compass },
  { title: "Trợ giúp", url: "/help", icon: HelpCircle },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const subMenuAnimate = {
  enter: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
};

// --- Components Con Được Typing Đầy Đủ ---

interface SingleMenuItemProps {
  item: MenuItemType;
  isActive: boolean;
}

const SingleMenuItem: FC<SingleMenuItemProps> = ({ item, isActive }) => (
  <motion.div variants={itemVariants}>
    <SidebarMenuItem>
      <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
        <SidebarMenuButton asChild isActive={isActive} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
          <Link href={item.url}>
            <item.icon className="w-5 h-5 mr-3 shrink-0" />
            <span className="truncate">{item.title}</span>
          </Link>
        </SidebarMenuButton>
      </motion.div>
    </SidebarMenuItem>
  </motion.div>
);

interface CollapsibleMenuItemProps {
  item: MenuItemType;
  isOpen: boolean;
  onToggle: () => void;
}

const CollapsibleMenuItem: FC<CollapsibleMenuItemProps> = ({ item, isOpen, onToggle }) => {
  const [location] = useLocation();
  // Menu cha được coi là active nếu location hiện tại bắt đầu bằng url của nó
  const isParentActive = location.startsWith(item.url);

  return (
    <motion.div layout="position" variants={itemVariants}>
      <SidebarMenuItem>
        <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
          <SidebarMenuButton onClick={onToggle} isActive={isParentActive} className="flex justify-between items-center cursor-pointer">
            <div className="flex items-center">
              <item.icon className="w-5 h-5 mr-3 shrink-0" />
              <span className="truncate">{item.title}</span>
            </div>
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </SidebarMenuButton>
        </motion.div>
        <AnimatePresence>
          {isOpen && (
            <motion.div key="submenu-content" variants={subMenuAnimate} initial="exit" animate="enter" exit="exit" className="overflow-hidden">
              <div className="pt-2 pl-6 space-y-1">
                {item.subItems?.map((subItem) => (
                  <SubMenuItem key={subItem.url} subItem={subItem} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SidebarMenuItem>
    </motion.div>
  );
};

const SubMenuItem: FC<{ subItem: SubMenuItemType }> = ({ subItem }) => {
  const [location] = useLocation();
  const isActive = location === subItem.url;
  return (
    <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
      <SidebarMenuButton asChild isActive={isActive} className="text-sm h-9">
        <Link href={subItem.url}>
          <subItem.icon className="w-4 h-4 mr-3 shrink-0" />
          <span className="truncate">{subItem.title}</span>
        </Link>
      </SidebarMenuButton>
    </motion.div>
  );
};

// --- Component Chính ---

export function AppSidebar() {
  const [location] = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Tự động mở menu cha khi người dùng ở trang con
  useEffect(() => {
    const activeParent = menuItems.find(item => item.subItems && location.startsWith(item.url));
    setOpenMenu(activeParent ? activeParent.url : null);
  }, [location]);

  const handleMenuToggle = (url: string) => {
    setOpenMenu(openMenu === url ? null : url);
  };

  const renderMenuItems = (items: MenuItemType[]) => (
    <SidebarMenu>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-1">
        {items.map((item) => {
          if (item.subItems) {
            return <CollapsibleMenuItem key={item.url} item={item} isOpen={openMenu === item.url} onToggle={() => handleMenuToggle(item.url)} />;
          }
          return <SingleMenuItem key={item.url} item={item} isActive={location === item.url} />;
        })}
      </motion.div>
    </SidebarMenu>
  );

  return (
    <Sidebar data-testid="sidebar" className="flex flex-col h-screen">
      <SidebarHeader className="p-6">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-2xl font-bold text-primary-foreground">K</span>
          </div>
          <span className="text-xl font-semibold">KMS Pro</span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-1 overflow-y-auto px-4 py-2">
        <SidebarGroup>
          <SidebarGroupContent>{renderMenuItems(menuItems)}</SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>{renderMenuItems(secondaryMenuItems)}</SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3">
          <Avatar className="w-9 h-9">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
            <AvatarFallback>NM</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-semibold truncate">Nguyễn Thị Mai</p>
            <p className="text-xs text-muted-foreground">Quản trị viên</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}