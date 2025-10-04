import { useState, useEffect, FC, useCallback, ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, LogOut } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup,
  SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  menuSections, settingsMenuItems, utilityMenuItems,
  type MenuItemType, type SubMenuItemType, type MenuSectionType
} from "@/config/navigation";

// --- Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.03 }
  }
};

const itemVariants = {
  hidden: { x: -10, opacity: 0 },
  visible: { x: 0, opacity: 1 }
};

const subMenuAnimate = {
  enter: { 
    opacity: 1, 
    height: "auto",
    transition: { duration: 0.2, ease: "easeOut" }
  },
  exit: { 
    opacity: 0, 
    height: 0,
    transition: { duration: 0.15, ease: "easeIn" }
  }
};

// --- Component Con ---

/**
 * MenuItemLink - Component hiển thị link menu item
 */
interface MenuItemLinkProps {
  item: MenuItemType | SubMenuItemType;
  isActive: boolean;
  onClick?: () => void;
  isSubItem?: boolean;
  children?: ReactNode;
}

const MenuItemLink: FC<MenuItemLinkProps> = ({ 
  item, 
  isActive, 
  onClick, 
  isSubItem = false, 
  children 
}) => {
  const Icon = item.icon;
  const hasBadge = 'badge' in item && item.badge;
  
  return (
    <SidebarMenuButton
      asChild={!onClick}
      isActive={isActive}
      onClick={onClick}
      className={`
        group relative w-full
        ${isSubItem ? "h-8 text-sm pl-9" : "h-10"}
        ${isActive ? "bg-primary text-primary-foreground font-medium" : ""}
        hover:bg-accent hover:text-accent-foreground
        transition-all duration-200
      `}
      data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {onClick ? (
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Icon className={`shrink-0 ${isSubItem ? "w-4 h-4" : "w-5 h-5"}`} />
            <span className="truncate">{item.title}</span>
          </div>
          <div className="flex items-center gap-2">
            {hasBadge && (
              <Badge className="h-5 px-1.5 text-xs bg-primary/10 text-primary border-primary/20">
                {item.badge}
              </Badge>
            )}
            {children}
          </div>
        </div>
      ) : (
        <Link href={item.url}>
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Icon className={`shrink-0 ${isSubItem ? "w-4 h-4" : "w-5 h-5"}`} />
              <span className="truncate">{item.title}</span>
            </div>
            {hasBadge && (
              <Badge className="h-5 px-1.5 text-xs bg-destructive text-destructive-foreground">
                {item.badge}
              </Badge>
            )}
          </div>
        </Link>
      )}
    </SidebarMenuButton>
  );
};

/**
 * MenuItem - Component render menu item với khả năng collapse
 */
interface MenuItemProps {
  item: MenuItemType;
  location: string;
  isOpen: boolean;
  onToggle: () => void;
}

const MenuItem: FC<MenuItemProps> = ({ item, location, isOpen, onToggle }) => {
  const hasSubItems = !!item.subItems && item.subItems.length > 0;
  const isActive = hasSubItems 
    ? location.startsWith(item.url) || (item.subItems?.some(sub => location === sub.url) ?? false)
    : location === item.url;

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
    <motion.div variants={itemVariants}>
      <SidebarMenuItem>
        <MenuItemLink item={item} isActive={isActive} onClick={onToggle}>
          <motion.div 
            animate={{ rotate: isOpen ? 90 : 0 }} 
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-4 h-4" />
          </motion.div>
        </MenuItemLink>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="submenu"
              variants={subMenuAnimate}
              initial="exit"
              animate="enter"
              exit="exit"
              className="overflow-hidden"
            >
              <div className="py-1 space-y-0.5">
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
 * MenuSection - Render một section với title
 */
interface MenuSectionProps {
  section: MenuSectionType;
  location: string;
  openMenus: Set<string>;
  onToggle: (url: string) => void;
}

const MenuSection: FC<MenuSectionProps> = ({ section, location, openMenus, onToggle }) => (
  <SidebarGroup>
    <SidebarGroupLabel className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
      {section.title}
    </SidebarGroupLabel>
    <SidebarGroupContent>
      <SidebarMenu>
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="space-y-0.5"
        >
          {section.items.map((item) => (
            <MenuItem
              key={item.url}
              item={item}
              location={location}
              isOpen={openMenus.has(item.url)}
              onToggle={() => onToggle(item.url)}
            />
          ))}
        </motion.div>
      </SidebarMenu>
    </SidebarGroupContent>
  </SidebarGroup>
);

/**
 * AppSidebar - Component chính
 */
export function AppSidebar() {
  const [location] = useLocation();
  const [openMenus, setOpenMenus] = useState<Set<string>>(new Set());

  // Tự động mở menu cha khi người dùng ở trang con
  useEffect(() => {
    const allItems = [
      ...menuSections.flatMap(s => s.items),
      ...settingsMenuItems,
      ...utilityMenuItems
    ];
    
    const activeParents = allItems
      .filter(item => item.subItems && 
        (location.startsWith(item.url) || 
         item.subItems.some(sub => location === sub.url)))
      .map(item => item.url);
    
    setOpenMenus(new Set(activeParents));
  }, [location]);

  const handleMenuToggle = useCallback((url: string) => {
    setOpenMenus((prev) => {
      const next = new Set(prev);
      if (next.has(url)) {
        next.delete(url);
      } else {
        next.add(url);
      }
      return next;
    });
  }, []);

  return (
    <Sidebar 
      data-testid="sidebar" 
      className="border-r bg-background"
    >
      {/* Header */}
      <SidebarHeader className="px-6 py-5 border-b">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md group-hover:blur-lg transition-all" />
            <div className="relative w-11 h-11 bg-gradient-to-br from-primary via-primary to-primary/80 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-primary-foreground">K</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight">KPI Manager</span>
            <span className="text-xs text-muted-foreground">Performance Suite</span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="px-3 py-4 space-y-6">
        {/* Main Sections */}
        {menuSections.map((section) => (
          <MenuSection
            key={section.title}
            section={section}
            location={location}
            openMenus={openMenus}
            onToggle={handleMenuToggle}
          />
        ))}

        <Separator className="my-4" />

        {/* Settings Section */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-0.5"
              >
                {settingsMenuItems.map((item) => (
                  <MenuItem
                    key={item.url}
                    item={item}
                    location={location}
                    isOpen={openMenus.has(item.url)}
                    onToggle={() => handleMenuToggle(item.url)}
                  />
                ))}
              </motion.div>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="my-4" />

        {/* Utility Items */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                className="space-y-0.5"
              >
                {utilityMenuItems.map((item) => (
                  <MenuItem
                    key={item.url}
                    item={item}
                    location={location}
                    isOpen={openMenus.has(item.url)}
                    onToggle={() => handleMenuToggle(item.url)}
                  />
                ))}
              </motion.div>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="p-4 border-t bg-muted/30">
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors group cursor-pointer">
          <div className="relative">
            <Avatar className="w-10 h-10 border-2 border-primary/20 ring-2 ring-background">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mai" />
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                NM
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Nguyễn Thị Mai</p>
            <p className="text-xs text-muted-foreground truncate">Admin</p>
          </div>
          <LogOut className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
