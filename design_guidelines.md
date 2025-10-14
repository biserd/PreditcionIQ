# PredictIQ Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Design System + Modern Fintech Reference

**Key References:** 
- Robinhood (accessible fintech, clean data presentation)
- Linear (sophisticated dashboard UI, refined typography)
- Stripe (trust-building minimalism, clear information hierarchy)

**Design Principles:**
- Data clarity over decoration
- Trust through simplicity and precision
- Information density balanced with breathing room
- Professional yet approachable

---

## Core Design Elements

### A. Color Palette

**Dark Mode Primary (Default):**
- Background: 222 15% 8% (deep charcoal)
- Surface: 222 15% 12% (elevated cards)
- Border: 222 10% 20% (subtle dividers)

**Light Mode (Alternative):**
- Background: 0 0% 98% (soft white)
- Surface: 0 0% 100% (pure white cards)
- Border: 220 10% 90% (light gray dividers)

**Brand & Accent Colors:**
- Primary: 217 91% 60% (confident blue - signals trust in fintech)
- Success (bullish): 142 76% 36% (financial green)
- Danger (bearish): 0 84% 60% (alert red)
- Warning: 38 92% 50% (probability alerts)
- Neutral: 220 9% 46% (secondary text)

**Semantic Signal Colors:**
- High probability (>70%): Use Success green
- Medium probability (40-70%): Use Primary blue
- Low probability (<40%): Use Neutral gray

### B. Typography

**Font Stack:**
- Primary: 'Inter' (body, UI elements, data) - clean, highly legible
- Display: 'Inter' with increased letter-spacing for headlines
- Monospace: 'JetBrains Mono' (for tickers, probabilities, prices)

**Type Scale:**
- Hero/H1: text-5xl font-bold (dashboard title, hero)
- H2: text-3xl font-semibold (section headers)
- H3: text-xl font-semibold (card titles, event names)
- Body: text-base font-normal (descriptions, content)
- Small: text-sm font-medium (labels, metadata)
- Micro: text-xs font-medium (tags, timestamps)
- Data/Numbers: text-lg font-mono font-semibold (probabilities, prices)

### C. Layout System

**Spacing Scale:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 consistently
- Micro spacing: 2-4 (tight element gaps)
- Component padding: 6-8 (card interiors)
- Section spacing: 12-16 (between major sections)
- Hero sections: 20-24 (generous breathing room)

**Grid System:**
- Dashboard main area: 12-column grid (lg:grid-cols-12)
- Signal cards: 3-column on desktop (lg:grid-cols-3), 1 on mobile
- Max content width: max-w-7xl for dashboard, max-w-6xl for marketing

### D. Component Library

**Navigation:**
- Sticky top navbar with logo, main nav, user menu
- Sidebar for dashboard filters (collapsible on mobile)
- Breadcrumbs for nested views

**Signal Cards (Core Component):**
- Elevated surface (subtle shadow)
- Event title (bold, truncate at 2 lines)
- Probability badge (large, monospace, color-coded)
- Mini trend chart (sparkline)
- Linked tickers as chips (subtle, clickable)
- "Act on this" primary button with Robinhood icon
- Timestamp and category tag

**Data Displays:**
- Probability indicators: Circular progress rings for visual probability (0-100%)
- Trend charts: Recharts area charts with gradient fills
- Price tickers: Monospace with real-time update animation
- Comparison tables: Striped rows, sticky headers

**Forms & Inputs:**
- Clean text inputs with floating labels
- Toggle switches for alert preferences
- Multi-select dropdowns for category filters
- Range sliders for probability thresholds

**Alerts & CTAs:**
- Toast notifications (top-right, auto-dismiss)
- Inline alert banners for important messages
- Primary CTA buttons: Bold, high contrast, with icons
- Secondary actions: Ghost or outline variants

**Subscription Tiers:**
- Feature comparison table with checkmarks
- Pricing cards with "Current Plan" indicator
- Upgrade CTA always visible but non-intrusive

### E. Animations

**Use Sparingly - Only for:**
- Data updates: Subtle number count-up animations (0.3s)
- Card hover: Slight elevation increase (transform: translateY(-2px), 0.2s)
- Chart loads: Fade-in with slight slide (0.4s ease-out)
- Live probability changes: Gentle highlight flash (1s fade)

**No animations for:**
- Page transitions
- Scrolling effects
- Background movements

---

## Page-Specific Layouts

### Marketing/Landing Page

**Hero Section (60vh):**
- Bold headline: "Turn Prediction Markets Into Equity Signals"
- Subheadline: Clear value prop in 1-2 lines
- Dual CTAs: "Start Free" (primary) + "View Demo" (outline with blur backdrop)
- Background: Subtle grid pattern with animated probability data points (very subtle)
- NO large hero image - instead show dashboard preview mockup (screenshot-style)

**Features Section (3-column grid):**
- Real-time signals (icon: activity line)
- Smart alerts (icon: bell)
- Affiliate execution (icon: external link)
Each with icon, title, 2-line description

**How It Works (asymmetric layout):**
- Left: Numbered steps (1-2-3)
- Right: Visual demonstration (dashboard mockup or flow diagram)

**Pricing Section:**
- Side-by-side cards: Free vs Pro
- Feature list comparison
- "Most Popular" badge on Pro tier

**Trust Signals:**
- Compliance disclaimer (always visible in footer)
- "Informational Only - Not Investment Advice" badge
- API provider logos (Polymarket, Polygon.io)

**Footer:**
- Multi-column: Product, Legal, Resources, Contact
- Newsletter signup (inline form)
- Social links, compliance links

### Dashboard (Authenticated)

**Layout Structure:**
- Top nav: Logo, search, notifications, user menu
- Left sidebar (lg:w-64): Filters, saved signals, tier upgrade CTA
- Main content: 3-column signal grid
- Right panel (lg:w-80, collapsible): Active alerts, quick stats

**Signal Card Density:**
- Display 6-9 cards in viewport on desktop
- Infinite scroll or pagination for more
- "Pin to top" feature for priority signals

**Empty States:**
- Onboarding for new users (illustrated)
- "No signals match" with filter reset option
- Upgrade prompt when hitting free tier limit (3 signals)

---

## Images

**Dashboard Preview (Hero):**
- Description: Clean screenshot of the actual dashboard showing 3-4 signal cards with live probabilities, mini charts, and "Act on this" buttons. Dark mode preferred.
- Placement: Hero section, slight perspective tilt (rotateX: 5deg), with subtle shadow

**Feature Icons:**
- Use Heroicons (solid variant) from CDN
- Activity, Bell, ExternalLink, ChartBar, Shield, Sparkles

**Affiliate Logos:**
- Robinhood logo (SVG, white version for dark mode)
- Polymarket, Kalshi wordmarks (small, in footer or trust section)

**No Other Images Needed:** This is a data-first application where charts and live data are the visual stars.

---

## Compliance & Trust Elements

- Persistent disclaimer banner (subtle, dismissible but always accessible)
- "Informational purposes only" badge near all CTAs
- Clear tier indicators (Free/Pro badge in nav)
- Transparent affiliate disclosure near broker links
- Privacy policy and terms easily accessible

---

## Critical Implementation Notes

- All probability values display in monospace font for precise scanning
- Color-code probabilities consistently (green >70%, blue 40-70%, gray <40%)
- Maintain 2-second max data refresh rate for real-time feel
- Use skeleton loaders during data fetch (never blank states)
- Ensure all "Act on this" buttons open new tabs (target="_blank")
- Free tier limits enforced visually (blur/lock remaining cards beyond 3)
- Dark mode as default, light mode toggle in user menu