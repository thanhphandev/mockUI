// src/types/navigation.ts

import type { ForwardRefExoticComponent, RefAttributes } from "react";
import type { LucideProps } from "lucide-react";

// Định nghĩa một kiểu chính xác cho các icon từ Lucide
export type LucideIcon = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;

// Kiểu cho một mục con trong menu
export interface SubMenuItemType {
  title: string;
  url: string;
  icon: LucideIcon;
}

// Kiểu cho một mục menu chính
export interface MenuItemType {
  title: string;
  url: string;
  icon: LucideIcon;
  subItems?: SubMenuItemType[]; // `subItems` là một mảng các mục con và là tùy chọn
}