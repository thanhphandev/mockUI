import { useState, useEffect } from "react";
import { Search, Bell, ChevronDown, Command, TrendingUp, Users, Target, FileText, Settings, Calendar, MessageSquare, BarChart3, FolderKanban, Workflow, Headphones, LogOut, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocation } from "wouter";

// Global Search Items
const searchItems = [
  // Quick Actions
  { type: "action", icon: Target, label: "Tạo KPI mới", description: "Tạo chỉ tiêu KPI mới", url: "/kpis/create" },
  { type: "action", icon: Users, label: "Mời người dùng", description: "Thêm thành viên mới", url: "/users/invite" },
  { type: "action", icon: FileText, label: "Xem báo cáo", description: "Báo cáo và phân tích", url: "/reports" },
  { type: "action", icon: Calendar, label: "Lịch làm việc", description: "Xem lịch trình KPI", url: "/calendar" },
  
  // Pages
  { type: "page", icon: TrendingUp, label: "Dashboard", description: "Tổng quan hệ thống", url: "/" },
  { type: "page", icon: BarChart3, label: "Executive Dashboard", description: "Dashboard lãnh đạo", url: "/executive" },
  { type: "page", icon: Target, label: "Danh sách KPI", description: "Quản lý KPI", url: "/kpis/overview" },
  { type: "page", icon: Users, label: "Người dùng", description: "Quản lý người dùng", url: "/users" },
  { type: "page", icon: FolderKanban, label: "Dự án", description: "Quản lý dự án", url: "/projects" },
  { type: "page", icon: Workflow, label: "Workflows", description: "Quy trình tự động", url: "/workflows" },
  { type: "page", icon: MessageSquare, label: "Thông báo", description: "Thông báo hệ thống", url: "/announcements" },
  { type: "page", icon: Headphones, label: "Hỗ trợ", description: "Trung tâm hỗ trợ", url: "/support" },
  { type: "page", icon: Settings, label: "Cài đặt", description: "Cài đặt hệ thống", url: "/settings" },
];

export function Header() {
  const [, setLocation] = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Command+K / Ctrl+K để mở search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems = searchItems.filter(item =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleItemClick = (url: string) => {
    setLocation(url);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <header 
        className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b" 
        data-testid="header"
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-16">
          {/* Left Section */}
          <div className="flex items-center gap-3 flex-1">
            <SidebarTrigger 
              className="h-9 w-9 hover:bg-accent transition-colors" 
              data-testid="button-sidebar-toggle" 
            />
            
            {/* Global Search Button */}
            <Button
              variant="outline"
              className="relative w-full max-w-sm h-10 justify-start text-sm text-muted-foreground hover:bg-accent transition-colors group"
              onClick={() => setSearchOpen(true)}
              data-testid="button-global-search"
            >
              <Search className="mr-2 h-4 w-4 shrink-0" />
              <span className="hidden sm:inline-flex flex-1 text-left">Tìm kiếm nhanh...</span>
              <span className="inline-flex sm:hidden flex-1 text-left">Tìm kiếm...</span>
              <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 ml-auto">
                <Command className="h-3 w-3" />K
              </kbd>
            </Button>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Quick Stats Badge */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-muted-foreground">
                  8 KPIs active
                </span>
              </div>
            </div>

            {/* Notifications */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative h-9 w-9 hover:bg-accent transition-colors" 
              onClick={() => setLocation("/notifications")} 
              data-testid="button-notifications"
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-destructive hover:bg-destructive border-2 border-background">
                3
              </Badge>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="gap-2 h-9 px-2 hover:bg-accent transition-colors" 
                  data-testid="button-user-menu"
                >
                  <div className="relative">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                        NM
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                  </div>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-semibold leading-none">Nguyễn Thị Mai</span>
                    <span className="text-xs text-muted-foreground leading-none mt-0.5">Admin</span>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Nguyễn Thị Mai</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      mai.nguyen@company.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setLocation("/profile")} data-testid="menu-profile">
                  <User className="mr-2 h-4 w-4" />
                  Thông tin cá nhân
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLocation("/preferences")} data-testid="menu-preferences">
                  <Settings className="mr-2 h-4 w-4" />
                  Tùy chỉnh
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setLocation("/settings")} data-testid="menu-settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Cài đặt hệ thống
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLocation("/help")} data-testid="menu-help">
                  <Headphones className="mr-2 h-4 w-4" />
                  Trợ giúp
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => setLocation("/auth/login")} 
                  data-testid="menu-logout"
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Global Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-[600px] p-0 gap-0">
          <DialogHeader className="px-4 py-3 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm trang, hành động..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-11 text-base"
                autoFocus
                data-testid="input-global-search"
              />
            </div>
          </DialogHeader>
          
          <div className="max-h-[400px] overflow-y-auto">
            {filteredItems.length > 0 ? (
              <div className="p-2 space-y-1">
                {/* Quick Actions */}
                {filteredItems.some(item => item.type === "action") && (
                  <>
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Hành động nhanh
                    </div>
                    {filteredItems
                      .filter(item => item.type === "action")
                      .map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleItemClick(item.url)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-left group"
                        >
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <item.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium">{item.label}</div>
                            <div className="text-xs text-muted-foreground">{item.description}</div>
                          </div>
                        </button>
                      ))}
                  </>
                )}

                {/* Pages */}
                {filteredItems.some(item => item.type === "page") && (
                  <>
                    <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-2">
                      Trang
                    </div>
                    {filteredItems
                      .filter(item => item.type === "page")
                      .map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleItemClick(item.url)}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-left group"
                        >
                          <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0 group-hover:bg-muted/80 transition-colors">
                            <item.icon className="w-4 h-4 text-muted-foreground" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium">{item.label}</div>
                            <div className="text-xs text-muted-foreground">{item.description}</div>
                          </div>
                        </button>
                      ))}
                  </>
                )}
              </div>
            ) : (
              <div className="py-12 text-center">
                <Search className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? "Không tìm thấy kết quả" : "Nhập từ khóa để tìm kiếm"}
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t bg-muted/30">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-background border">↑</kbd>
                  <kbd className="px-1.5 py-0.5 rounded bg-background border">↓</kbd>
                  <span className="ml-1">điều hướng</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-background border">Enter</kbd>
                  <span className="ml-1">chọn</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-background border">ESC</kbd>
                <span className="ml-1">đóng</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
