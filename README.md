# 🎨 TailDash — Tailwind CSS Dashboard UI Kit

**50+ production-ready components** for building beautiful admin dashboards, analytics panels, and SaaS backends.

[![Buy on Gumroad](https://img.shields.io/badge/Buy%20on-Gumroad-pink?style=for-the-badge)](https://zeoland.gumroad.com/l/taildash)

## ✨ What's Included

### UI Primitives (10 components)
- **Card** — with Header, Title, Description, Content, Footer
- **Button** — 6 variants (default, destructive, outline, secondary, ghost, link) × 4 sizes
- **Badge** — 4 variants (default, secondary, destructive, outline)
- **Input** — with focus ring and error states
- **Avatar** — with image and fallback
- **Progress** — animated progress bar
- **Separator** — horizontal/vertical
- **Tabs** — controlled/uncontrolled with animation
- **Table** — full suite (Header, Body, Row, Head, Cell)
- **Dropdown Menu** — click-outside-aware with keyboard navigation

### Dashboard Components (13 components)
- **Sidebar** — collapsible navigation with grouped sections
- **Header** — search, notifications, user avatar dropdown
- **Stats Cards** — metric + trend arrows (up/down percentage)
- **Revenue Chart** — Recharts area chart (12 months mock data)
- **Traffic Chart** — Recharts bar chart (weekly data)
- **Recent Orders Table** — 8-row table with status badges
- **Top Products** — ranked list with progress bars
- **Activity Feed** — timeline with avatars and timestamps
- **Quick Actions** — action button grid
- **Kanban Board** — 3-column task board (To Do / In Progress / Done)
- **Chat Widget** — messaging bubbles with send input
- **Calendar Widget** — mini calendar with month navigation
- **User Management Table** — search, filters, pagination, bulk actions

### Pages (2 templates)
- **Full Dashboard Layout** — compose all components in responsive grid
- **Landing Page** — conversion-optimized marketing template

## 🛠 Tech Stack

| Technology | Version |
|---|---|
| Next.js | 15 |
| Tailwind CSS | 4 |
| React | 19 |
| Recharts | 2.15 |
| Lucide Icons | latest |
| TypeScript | 5.7 |

## 🚀 Quick Start

```bash
# 1. Download and extract
unzip taildash-distribution.zip

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

## 🌙 Dark Mode

Built-in dark mode via CSS variables. Toggle `prefers-color-scheme` or customize variables:

```css
:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --primary: #2563eb;
  /* ... more variables */
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #fafafa;
    /* ... auto-switches */
  }
}
```

## 📱 Responsive

Every component is built mobile-first. Works on phones, tablets, and desktops out of the box.

## 📄 License

Personal use license. For team/commercial use, purchase at [Gumroad](https://zeoland.gumroad.com/l/taildash).

---

**Also check out:** [ShipReady](https://github.com/tyr1105/shipready) — Next.js SaaS Starter Kit
