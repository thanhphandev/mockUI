# KPIPilot Design System Documentation

> **Comprehensive guide to the visual design, typography, and UI components of KPIPilot**
> 
> Last updated: October 4, 2025

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Typography](#typography)
3. [Color System](#color-system)
4. [Spacing & Layout](#spacing--layout)
5. [Shadows & Elevation](#shadows--elevation)
6. [Components](#components)
7. [Theme Modes](#theme-modes)
8. [Responsive Design](#responsive-design)
9. [Design Principles](#design-principles)

---

## 🎨 Overview

KPIPilot uses a **modern, professional design system** built on:

- **Font**: Inter (Variable font family)
- **Color Palette**: Navy Blue professional theme
- **UI Framework**: Shadcn UI + Tailwind CSS
- **Design Philosophy**: Clean, minimal, data-focused

### Design Goals

✅ **Professional** - Enterprise-grade appearance  
✅ **Accessible** - WCAG 2.1 AA compliant colors  
✅ **Consistent** - Unified visual language  
✅ **Scalable** - Design tokens for easy theming  
✅ **Modern** - Contemporary UI patterns  

---

## 🔤 Typography

### Font Family

```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
--font-serif: ui-serif, Georgia, serif;
--font-mono: ui-monospace, 'SF Mono', Consolas, monospace;
```

**Inter Font** is loaded from Google Fonts with weights: 300, 400, 500, 600, 700, 800

### Why Inter?

- **Designed for screens** - Optimized for UI with excellent legibility
- **Variable font** - Smooth weight transitions
- **Open source** - Free to use commercially
- **Professional** - Used by GitHub, Stripe, Airbnb, etc.
- **Better than Roboto** - More modern, better kerning, wider character support

### Font Sizes (Tailwind)

| Class | Size | Use Case |
|-------|------|----------|
| `text-xs` | 12px | Labels, captions, badges |
| `text-sm` | 14px | Secondary text, table cells |
| `text-base` | 16px | Body text, form inputs |
| `text-lg` | 18px | Subheadings, card titles |
| `text-xl` | 20px | Section titles |
| `text-2xl` | 24px | Page headings |
| `text-3xl` | 30px | Hero headings |

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Light | 300 | Subtle text, decorative |
| Regular | 400 | Body text, default |
| Medium | 500 | Buttons, labels |
| Semibold | 600 | Subheadings, emphasis |
| Bold | 700 | Headings, CTAs |
| Extrabold | 800 | Hero text, impact |

### Typography Examples

```tsx
// Page Title
<h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>

// Card Title
<h3 className="text-lg font-semibold">KPI Overview</h3>

// Body Text
<p className="text-sm text-muted-foreground">Description text</p>

// Label
<span className="text-xs font-medium uppercase tracking-wider">Status</span>
```

---

## 🎨 Color System

### Primary Colors (Navy Blue Theme)

**Light Mode:**
```css
--primary: 222 47% 50%;           /* #4169a8 - Navy Blue */
--primary-foreground: 0 0% 100%;  /* #ffffff - White */
```

**Dark Mode:**
```css
--primary: 222 47% 55%;           /* #5b7ec2 - Lighter Navy */
--primary-foreground: 0 0% 100%;  /* #ffffff - White */
```

### Why Navy Blue?

- **Professional** - Associated with trust, stability, intelligence
- **Enterprise-friendly** - Widely used in corporate software
- **Better contrast** - More accessible than bright blue
- **Modern** - Contemporary alternative to traditional blues
- **Versatile** - Works well with all accent colors

### Full Color Palette

#### Light Mode

| Token | HSL | Hex | Usage |
|-------|-----|-----|-------|
| `--background` | 0 0% 98% | `#fafafa` | Page background |
| `--foreground` | 0 0% 13% | `#212121` | Primary text |
| `--card` | 0 0% 100% | `#ffffff` | Card backgrounds |
| `--card-border` | 0 0% 92% | `#ebebeb` | Card borders |
| `--primary` | 222 47% 50% | `#4169a8` | Primary brand color |
| `--secondary` | 222 10% 95% | `#f4f5f7` | Secondary backgrounds |
| `--muted` | 222 10% 97% | `#f8f9fa` | Muted backgrounds |
| `--muted-foreground` | 222 10% 45% | `#67717a` | Muted text |
| `--accent` | 222 47% 97% | `#f0f4fa` | Accent highlights |
| `--destructive` | 0 84% 60% | `#e63946` | Error, delete actions |
| `--border` | 0 0% 88% | `#e0e0e0` | Component borders |

#### Dark Mode

| Token | HSL | Hex | Usage |
|-------|-----|-----|-------|
| `--background` | 0 0% 7% | `#121212` | Page background |
| `--foreground` | 0 0% 98% | `#fafafa` | Primary text |
| `--card` | 0 0% 11% | `#1c1c1c` | Card backgrounds |
| `--card-border` | 0 0% 16% | `#292929` | Card borders |
| `--primary` | 222 47% 55% | `#5b7ec2` | Primary brand color |
| `--secondary` | 222 10% 18% | `#282a2e` | Secondary backgrounds |
| `--muted` | 222 10% 15% | `#232527` | Muted backgrounds |
| `--muted-foreground` | 222 10% 70% | `#a8acb3` | Muted text |
| `--accent` | 0 0% 15% | `#262626` | Accent highlights |
| `--destructive` | 0 84% 60% | `#e63946` | Error, delete actions |
| `--border` | 0 0% 20% | `#333333` | Component borders |

### Chart Colors

Professional data visualization palette:

```css
--chart-1: 222 47% 50%;  /* Navy Blue - Primary */
--chart-2: 142 76% 36%;  /* Forest Green - Success */
--chart-3: 262 52% 47%;  /* Purple - Secondary */
--chart-4: 25 95% 53%;   /* Orange - Warning */
--chart-5: 340 82% 52%;  /* Pink - Accent */
```

### Color Usage Guidelines

**Do's:**
- ✅ Use `primary` for main CTAs and important actions
- ✅ Use `muted` for subtle backgrounds
- ✅ Use `destructive` only for dangerous actions
- ✅ Use `muted-foreground` for secondary text

**Don'ts:**
- ❌ Don't use primary color for everything
- ❌ Don't mix too many colors in one component
- ❌ Don't use destructive for non-destructive actions
- ❌ Don't override theme colors directly

---

## 📐 Spacing & Layout

### Border Radius

```css
--radius: 0.625rem; /* 10px */
```

**Increased from 8px to 10px** for a more modern, softer appearance.

### Tailwind Spacing Scale

| Class | Size | Usage |
|-------|------|-------|
| `p-2` | 8px | Compact padding |
| `p-3` | 12px | Standard padding |
| `p-4` | 16px | Comfortable padding |
| `p-6` | 24px | Large padding |
| `p-8` | 32px | Extra large padding |
| `gap-3` | 12px | Component gaps |
| `gap-4` | 16px | Section gaps |
| `gap-6` | 24px | Large gaps |
| `space-y-4` | 16px | Vertical spacing |
| `space-y-6` | 24px | Section spacing |

### Layout Patterns

**Page Container:**
```tsx
<div className="p-4 md:p-8 space-y-6">
  {/* Page content */}
</div>
```

**Card Spacing:**
```tsx
<Card>
  <CardHeader className="pb-3">
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent className="space-y-4">
    {/* Content */}
  </CardContent>
</Card>
```

**Grid Layouts:**
```tsx
// Responsive grid
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
  {/* Grid items */}
</div>

// Stats cards
<div className="grid gap-4 md:grid-cols-4">
  {/* 4-column stats */}
</div>
```

---

## 🌑 Shadows & Elevation

### Shadow System

**Enhanced shadows** with navy-tinted colors for better depth perception:

```css
/* Light Mode - Navy-tinted shadows */
--shadow-xs: 0px 1px 3px 0px hsl(222 47% 11% / 0.08);
--shadow-sm: 0px 2px 4px -1px hsl(222 47% 11% / 0.06), 0px 1px 2px 0px hsl(222 47% 11% / 0.04);
--shadow: 0px 4px 6px -2px hsl(222 47% 11% / 0.08), 0px 2px 4px -1px hsl(222 47% 11% / 0.06);
--shadow-md: 0px 8px 12px -4px hsl(222 47% 11% / 0.10), 0px 4px 8px -2px hsl(222 47% 11% / 0.08);
--shadow-lg: 0px 16px 24px -8px hsl(222 47% 11% / 0.12), 0px 8px 12px -4px hsl(222 47% 11% / 0.10);
--shadow-xl: 0px 24px 36px -12px hsl(222 47% 11% / 0.14), 0px 12px 18px -6px hsl(222 47% 11% / 0.12);
--shadow-2xl: 0px 32px 64px -16px hsl(222 47% 11% / 0.20);
```

### Elevation Levels

| Level | Shadow | Use Case |
|-------|--------|----------|
| 0 | None | Flush with background |
| 1 | `shadow-xs` | Subtle borders, dividers |
| 2 | `shadow-sm` | Input fields, buttons |
| 3 | `shadow` | Cards, containers |
| 4 | `shadow-md` | Hover cards, dropdown |
| 5 | `shadow-lg` | Modals, dialogs |
| 6 | `shadow-xl` | Popovers, tooltips |
| 7 | `shadow-2xl` | Full-screen overlays |

### Usage Examples

```tsx
// Card with subtle elevation
<Card className="shadow-sm hover:shadow-md transition-shadow">

// Floating action button
<Button className="shadow-lg">

// Modal overlay
<Dialog className="shadow-2xl">
```

---

## 🧩 Components

### Component Inventory

**42+ Pages Created:**
- Dashboard, Executive Dashboard
- KPI Management (12 pages)
- User & Organization (8 pages)
- Projects, Workflows, Support
- Reports, Analytics, Calendar
- Settings (10 sub-pages)
- Utilities (Preferences, Help, Search, etc.)

### Key Components

#### Header
- Global search with Command+K
- Notifications badge
- User menu with avatar
- Online indicator
- Quick stats badge

#### Sidebar
- Section-based navigation (5 sections)
- Collapsible menu items
- Badge support
- Gradient logo
- User footer

#### Cards
```tsx
<Card className="hover:shadow-md transition-shadow">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

#### Buttons
```tsx
// Primary CTA
<Button className="gap-2">
  <Icon className="w-4 h-4" />
  Action
</Button>

// Secondary
<Button variant="outline">Cancel</Button>

// Destructive
<Button variant="destructive">Delete</Button>
```

#### Badges
```tsx
// Status
<Badge className="bg-green-500/10 text-green-700 border-green-200">
  Active
</Badge>

// Count
<Badge className="bg-destructive text-destructive-foreground">
  3
</Badge>
```

---

## 🌓 Theme Modes

### Light Mode (Default)

- **Background**: Clean white (#fafafa)
- **Cards**: Pure white (#ffffff)
- **Text**: Near black (#212121)
- **Borders**: Subtle gray (#e0e0e0)

**Best for:**
- Office environments
- Daytime use
- Data-heavy interfaces

### Dark Mode

- **Background**: Deep charcoal (#121212)
- **Cards**: Elevated black (#1c1c1c)
- **Text**: Near white (#fafafa)
- **Borders**: Subtle gray (#333333)

**Best for:**
- Low-light environments
- Extended use
- Reduced eye strain

### Theme Switching

Implemented via UserPreferences page with 3 options:
- ☀️ Light Mode
- 🌙 Dark Mode
- 🔄 Auto (System preference)

---

## 📱 Responsive Design

### Breakpoints

```css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Desktops */
xl: 1280px  /* Large desktops */
2xl: 1536px /* Extra large screens */
```

### Mobile-First Approach

All components designed mobile-first:

```tsx
// Mobile: Stack vertically
// Desktop: Horizontal layout
<div className="flex flex-col md:flex-row gap-4">

// Mobile: 1 column
// Tablet: 2 columns
// Desktop: 3 columns
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

// Hide on mobile, show on tablet+
<span className="hidden md:inline">Desktop text</span>
```

---

## 🎯 Design Principles

### 1. **Consistency**
- Use design tokens (CSS variables)
- Follow component patterns
- Maintain spacing rhythm

### 2. **Accessibility**
- WCAG 2.1 AA color contrast
- Keyboard navigation
- Screen reader support
- Focus indicators

### 3. **Performance**
- Inter font variable loading
- Optimized shadows
- Efficient animations
- Lazy loading

### 4. **User-Centric**
- Clear hierarchy
- Intuitive navigation
- Instant feedback
- Error prevention

### 5. **Scalability**
- Token-based system
- Component library
- Consistent patterns
- Easy theming

---

## 🔄 Migration from Old Design

### What Changed?

| Aspect | Before | After |
|--------|--------|-------|
| **Font** | Roboto | Inter (300-800) |
| **Primary Color** | Bright Blue (#4da6ff) | Navy Blue (#4169a8) |
| **Border Radius** | 8px | 10px |
| **Shadows** | Black-based | Navy-tinted |
| **Sidebar** | Flat list | Section-based |
| **Header** | Basic search | Global Command+K |
| **Typography** | 3 weights | 6 weights |

### Benefits

✅ **More Professional** - Navy theme conveys trust  
✅ **Better Readability** - Inter font optimized for UI  
✅ **Modern Aesthetic** - Larger radius, refined shadows  
✅ **Enhanced UX** - Command palette, better navigation  
✅ **Flexible Theming** - Full light/dark mode support  

---

## 📚 Resources

### External Links

- [Inter Font](https://rsms.me/inter/) - Official website
- [Shadcn UI](https://ui.shadcn.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility framework
- [Radix UI](https://www.radix-ui.com/) - Primitives

### Internal Files

- `client/index.html` - Font imports
- `client/src/index.css` - Design tokens
- `client/src/components/ui/` - UI components
- `client/src/config/navigation.ts` - Navigation structure

---

## 🎨 Quick Reference

### Most Used Classes

```css
/* Spacing */
p-4 md:p-8        /* Page padding */
space-y-6         /* Section spacing */
gap-4             /* Component gaps */

/* Typography */
text-2xl md:text-3xl font-bold   /* Page title */
text-sm text-muted-foreground    /* Secondary text */

/* Layout */
grid gap-4 md:grid-cols-2        /* Responsive grid */
flex items-center gap-3          /* Horizontal layout */

/* Effects */
hover:bg-accent transition-colors  /* Hover state */
shadow-sm hover:shadow-md         /* Elevation change */
```

### Color Classes

```css
bg-primary text-primary-foreground    /* Primary button */
bg-muted text-muted-foreground        /* Muted section */
bg-destructive text-destructive-foreground  /* Danger */
border-primary/20                     /* Subtle border */
```

---

**End of Documentation** • KPIPilot Design System v2.0 • October 2025
