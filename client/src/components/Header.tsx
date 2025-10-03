import { Search, Bell, ChevronDown } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export function Header() {
  const [, setLocation] = useLocation();

  return (
    <header className="bg-card border-b flex items-center justify-between px-4 sm:px-6 py-4" data-testid="header">
      <div className="flex items-center gap-4 flex-1">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="search"
            placeholder="Tìm kiếm..."
            className="pl-10 bg-muted/50"
            data-testid="input-search"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <Button variant="ghost" size="icon" className="relative" onClick={() => setLocation("/notifications")} data-testid="button-notifications">
          <Bell className="w-5 h-5" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
            2
          </Badge>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2" data-testid="button-user-menu">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
                <AvatarFallback>NM</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden md:block">Nguyễn Thị Mai</span>
              <ChevronDown className="w-4 h-4 hidden md:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLocation("/profile")} data-testid="menu-profile">Thông tin cá nhân</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLocation("/settings")} data-testid="menu-settings">Cài đặt</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setLocation("/auth/login")} data-testid="menu-logout">Đăng xuất</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
