import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Flag,
  Users,
  Building2,
  BarChart3,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "KPI",
    url: "/kpis",
    icon: Flag,
  },
  {
    title: "Người Dùng",
    url: "/users",
    icon: Users,
  },
  {
    title: "Phòng Ban",
    url: "/departments",
    icon: Building2,
  },
  {
    title: "Báo Cáo",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "Cài Đặt",
    url: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar data-testid="sidebar">
      <SidebarHeader className="p-6">
        <Link href="/" className="flex items-center space-x-2" data-testid="link-logo">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground text-xl font-bold">K</span>
          </div>
          <span className="text-xl font-bold">KMS Pro</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive} data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <Link href={item.url}>
                        <item.icon className="w-5 h-5" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-6 border-t">
        <div className="flex items-center gap-3" data-testid="user-profile">
          <Avatar>
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
            <AvatarFallback>NM</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">Nguyễn Thị Mai</p>
            <p className="text-xs text-muted-foreground">Quản trị viên</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
