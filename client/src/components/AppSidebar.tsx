import { useState, useEffect, FC, useCallback, ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
  SidebarGroupContent, SidebarHeader, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  menuItems, secondaryMenuItems, type MenuItemType, type SubMenuItemType
} from "@/config/navigation";

// --- Animation Variants ---
const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const itemVariants = { hidden: { y: 10, opacity: 0 }, visible: { y: 0, opacity: 1 } };
const subMenuAnimate = {
  enter: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
};

// --- Component Con ---

/**
 * @name MenuItemLink
 * @description Component hiển thị giao diện lõi của một mục menu (icon, text, hiệu ứng).
 */
interface MenuItemLinkProps {
  item: MenuItemType | SubMenuItemType;
  isActive: boolean;
  onClick?: () => void;
  isSubItem?: boolean;
  children?: ReactNode;
}
const MenuItemLink: FC<MenuItemLinkProps> = ({ item, isActive, onClick, isSubItem = false, children }) => (
  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 400, damping: 20 }}>
    <SidebarMenuButton
      asChild={!onClick}
      isActive={isActive}
      onClick={onClick}
      className={`flex justify-between items-center w-full ${isSubItem ? "text-sm h-9" : ""}`}
      data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {onClick ? (
        <div className="flex items-center w-full">
          <item.icon className={`mr-3 shrink-0 ${isSubItem ? "w-4 h-4" : "w-5 h-5"}`} />
          <span className="truncate">{item.title}</span>
          {children}
        </div>
      ) : (
        <Link href={item.url}>
          <item.icon className={`mr-3 shrink-0 ${isSubItem ? "w-4 h-4" : "w-5 h-5"}`} />
          <span className="truncate">{item.title}</span>
          {children}
        </Link>
      )}
    </SidebarMenuButton>
  </motion.div>
);

/**
 * @name MenuItem
 * @description Component duy nhất render cả menu đơn và menu có thể thu gọn.
 */
interface MenuItemProps {
  item: MenuItemType;
  location: string;
  isOpen: boolean;
  onToggle: () => void;
}
const MenuItem: FC<MenuItemProps> = ({ item, location, isOpen, onToggle }) => {
  const hasSubItems = !!item.subItems && item.subItems.length > 0;
  const isActive = hasSubItems ? location.startsWith(item.url) : location === item.url;

  if (!hasSubItems) {
    return (
      <motion.div variants={itemVariants}>
        <SidebarMenuItem>
          <MenuItemLink item={item} isActive={isActive} />
        </SidebarMenuItem>
      </motion.div>
    );
  }

  return (
    <motion.div layout="position" variants={itemVariants}>
      <SidebarMenuItem>
        <MenuItemLink item={item} isActive={isActive} onClick={onToggle}>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="w-4 h-4 ml-2" />
          </motion.div>
        </MenuItemLink>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="submenu-content"
              variants={subMenuAnimate}
              initial="exit" animate="enter" exit="exit"
              className="overflow-hidden"
            >
              <div className="pt-2 pl-6 space-y-1">
                {item.subItems?.map((subItem) => (
                  <MenuItemLink
                    key={subItem.url}
                    item={subItem}
                    isActive={location === subItem.url}
                    isSubItem
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SidebarMenuItem>
    </motion.div>
  );
};

/**
 * @name AppSidebar
 * @description Component chính, quản lý trạng thái và render toàn bộ sidebar.
 */
export function AppSidebar() {
  const [location] = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Tự động mở menu cha khi người dùng ở trang con
  useEffect(() => {
    const allItems = [...menuItems, ...secondaryMenuItems];
    const activeParent = allItems.find(
      (item) => item.subItems && location.startsWith(item.url)
    );
    setOpenMenu(activeParent ? activeParent.url : null);
  }, [location]);

  const handleMenuToggle = useCallback((url: string) => {
    setOpenMenu((prevOpen) => (prevOpen === url ? null : url));
  }, []);

  const renderMenuItems = (items: MenuItemType[]) => (
    items.map((item) => (
      <MenuItem
        key={item.url}
        item={item}
        location={location}
        isOpen={openMenu === item.url}
        onToggle={() => handleMenuToggle(item.url)}
      />
    ))
  );

  return (
    <Sidebar data-testid="sidebar" className="flex flex-col h-screen border-r">
      <SidebarHeader className="p-6 border-b">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-2xl font-bold text-primary-foreground">K</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold">KMS Pro</span>
            <span className="text-xs text-muted-foreground">KPI Management</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-1">
                {renderMenuItems(menuItems)}
              </motion.div>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <div className="my-4 border-t" />
        
        {/* Nhóm menu phụ */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-1">
                {renderMenuItems(secondaryMenuItems)}
              </motion.div>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t bg-muted/30">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer">
          <Avatar className="w-10 h-10 border-2 border-primary/20">
            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">NM</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate">Nguyễn Thị Mai</p>
            <p className="text-xs text-muted-foreground truncate">Quản trị viên</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
