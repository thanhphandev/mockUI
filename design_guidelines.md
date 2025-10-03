# Design Guidelines: KPI Management System

## Design Approach
**System-Based with Custom Branding**: Leveraging Shadcn UI component library with custom KMS Pro branding and blue color scheme, following the modern admin dashboard pattern shown in the reference materials.

## Core Design Elements

### A. Color Palette
**Light Mode:**
- Primary Blue: 217 91% 60% (buttons, active states, brand elements)
- Blue Accent: 217 91% 95% (hover backgrounds, subtle highlights)
- Background: 0 0% 98% (main background)
- Surface: 0 0% 100% (cards, panels)
- Text Primary: 0 0% 13%
- Text Secondary: 0 0% 40%
- Border: 0 0% 88%
- Success: 142 71% 45%
- Error: 0 84% 60%

**Dark Mode:**
- Primary Blue: 217 91% 60% (consistent across modes)
- Background: 0 0% 7%
- Surface: 0 0% 11%
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 65%
- Border: 0 0% 20%

### B. Typography
**Font Family:**
- Primary: 'Roboto' (via Google Fonts CDN)
- Fallback: system-ui, sans-serif

**Scale:**
- Page Titles: text-2xl md:text-3xl font-bold
- Section Headers: text-lg font-semibold
- Body Text: text-sm font-regular
- Captions/Meta: text-xs text-gray-500
- Navigation: text-sm font-medium

### C. Layout System
**Spacing Units:** Consistent use of Tailwind spacing: 2, 4, 6, 8 for tight spacing; 12, 16, 20, 24 for section spacing

**Grid Structure:**
- Sidebar: Fixed 256px (w-64) on desktop, slide-out on mobile
- Main Content: Flex-1 with max-width constraints per section
- Cards: Grid layouts using grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Forms: Max-width containers (max-w-4xl) for optimal readability

### D. Component Library

**Navigation:**
- Sidebar: White background, blue accent for active states, Material Icons
- Topbar: Search bar (w-80), notifications badge, user dropdown
- Breadcrumbs: Gray links with chevron separators

**Data Display:**
- KPI Cards: White cards with shadow-sm, progress bars (blue fill), percentage indicators
- Tables: Bordered rows, hover states, sortable headers
- Charts: Line, bar, and pie charts with blue primary color scheme
- Stats: Large numbers with icons and trend indicators

**Forms:**
- Input Fields: Border-gray-300, focus:ring-blue-500, rounded-md
- Buttons Primary: bg-blue-600 hover:bg-blue-700, rounded-md
- Buttons Secondary: border-gray-300, hover:bg-gray-50
- Range Sliders: Custom blue track with percentage display
- File Upload: Dashed border dropzone with cloud icon

**Feedback:**
- Toast Notifications: Bottom-right position, slide-in animation, green success icon
- Progress Bars: 2.5px height, blue fill, gray background
- Status Badges: Rounded pills with color-coded backgrounds

**Brand Elements:**
- Logo: Blue square (bg-blue-500) with white "K" letter, "KMS Pro" text
- Avatar Images: Rounded-full, consistent sizing (h-8 w-8 for small, h-10 w-10 for standard)

### E. Animations
**Framer Motion Effects:**
- Page Transitions: Fade-in (opacity 0→1, duration 0.5s)
- Card Entrance: Slide-up + fade (translateY 20px→0, stagger children)
- Hover Effects: Scale 1→1.02 on cards (subtle lift)
- Sidebar: Transform translateX on mobile (0.3s ease-in-out)
- Toast: Slide-in from bottom + auto slide-out after 5s

**Minimal Animation Philosophy:** Use animations sparingly - only for state changes, page loads, and meaningful interactions. Avoid excessive motion.

## Page-Specific Guidelines

**Dashboard:**
- 4-card stats row at top (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Chart section below (2-column layout for multiple charts)
- Recent activity list in sidebar column

**KPI Management:**
- Table view with sortable columns (Name, Progress %, Owner, Status, Deadline)
- Detail pages show full KPI info + timeline chart + assignment section
- Assignment pages use multi-select with preview confirmation

**User/Department Management:**
- List view with avatar + name + metadata
- Detail pages: Profile card + assigned KPIs table + activity feed
- Responsive 2-column forms for create/edit

**Reports & Analytics:**
- Tab navigation (Personal / Department / Company)
- Multiple chart types with export buttons
- Filter sidebar with date range picker

## Content & Localization
- All UI text in Vietnamese (buttons, labels, placeholders)
- Date format: DD/MM/YYYY
- Percentage display with % suffix
- Vietnamese naming conventions for roles/departments

## Responsive Behavior
- Mobile: Sidebar hidden (hamburger menu), single column layouts
- Tablet: 2-column grids, sidebar toggleable
- Desktop: Full sidebar visible, 3-4 column grids, optimal spacing