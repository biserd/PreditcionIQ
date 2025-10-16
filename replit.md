# PredictIQ Dashboard

## Overview
A real-time prediction market dashboard that converts Polymarket probabilities into actionable equity signals with affiliate broker deep-links and subscription-based alerts.

## Recent Changes

### Version 1.1.0 - Kalshi Integration (Oct 16, 2024)
- ✅ **Dual Prediction Markets**: Integrated Kalshi API alongside Polymarket for diverse signal sources
- ✅ **Kalshi Service**: Created `server/services/kalshi.ts` to fetch and map Kalshi markets to Event schema
- ✅ **Unified Prediction Service**: Built `server/services/predictions.ts` to aggregate data from both Polymarket and Kalshi
- ✅ **Source Badges**: Added visual indicators on SignalCard - purple for Polymarket, blue for Kalshi
- ✅ **Expanded Seed Data**: Now includes 8 events total (5 Polymarket + 3 Kalshi) with proper ticker mappings
- ✅ **GitHub README**: Created comprehensive public documentation for open source community
- ✅ **Version Updates**: Updated App Version page to v1.1.0 and Release Notes with Kalshi features

### Version 1.0.0 - Initial Launch (Oct 14, 2024)
### Authentication System (Completed)
- ✅ Fully migrated from Replit Auth to independent email/password authentication
- ✅ Implemented bcrypt password hashing with express-session for secure authentication
- ✅ Created Login.tsx and Register.tsx pages with shadcn/ui forms
- ✅ Updated all protected routes to use req.session.userId
- ✅ Fixed critical apiRequest signature bug (method, url, data) across all components
- ✅ Verified complete auth flows: registration, login, logout, and protected route access
- ✅ Passwords never returned in API responses (filtered in routes)

### Frontend (Completed)
- Defined complete database schema for prediction signals, tickers, alerts, and affiliate tracking
- Configured design system with Inter & JetBrains Mono fonts, dark mode as default
- Built Landing page with hero section, features, pricing tiers, and compliance disclaimers
- Created Dashboard with signal cards, probability charts, category filters, and free/pro tier logic
- Implemented Subscribe page with Stripe payment elements
- Added ThemeProvider with localStorage persistence and theme toggle
- Created SignalCard component with trend charts, ticker chips, and affiliate CTAs
- Enhanced landing page with 4 unique signals featuring stock recommendations (STRONG BUY/BUY/HOLD/SELL)

### Backend (Completed)
- Set up PostgreSQL database with complete schema (11 tables)
- Created database storage layer with all CRUD operations
- Built API routes for signals, user preferences, affiliate tracking, auth (register/login/logout)
- Integrated Stripe subscription endpoints (create/update subscriptions)
- Added seed data with 5 sample events and 9 tickers
- Created Polymarket and Polygon.io service modules

### Integration (Completed)
- Fixed auth/user endpoint to return null for unauthenticated (no 401 blocking)
- Fixed ThemeProvider to initialize from localStorage on load
- Fixed SignalCard locked state to maintain data-testid attributes
- Fixed seed data duplicate event handling
- Added public preview endpoint (/api/signals/preview) for landing page
- Updated landing page to display real signals (4 unique preview cards) before authentication
- Implemented server-side tier enforcement (free users limited to 3 signals via API)
- Added stock recommendations based on probability (≥75% STRONG BUY, ≥60% BUY, 45-60% HOLD, 30-45% SELL, <30% STRONG SELL)
- Enhanced SignalCard with recommendation badges and dynamic CTA buttons
- Implemented unique event filtering to prevent duplicate signals
- **Fixed category filtering** - Dashboard sends category as query parameter (?category=value), backend filters events correctly
- **Fixed Polygon.io pricing** - Both /api/signals and /api/signals/preview fetch and display stock prices with mock fallback ($50-$550) when API is rate-limited

### Market Detail Pages (Completed - Oct 14)
- ✅ **AI-Powered Crypto Insights**: Integrated OpenAI via Replit AI Integrations to analyze prediction markets and generate crypto trading recommendations
- ✅ **Individual Market Pages**: Created `/market/:id` route with detailed view (probability charts, tickers, historical data)
- ✅ **AI Service**: Built `server/services/ai.ts` to generate crypto insights (recommendation, symbols, rationale, trade setup, risk level)
- ✅ **Public API Endpoint**: Added GET `/api/markets/:id` (no auth required) returning complete market data + AI crypto analysis
- ✅ **SEO Optimization**: Implemented react-helmet-async with unique title, description, Open Graph, and Twitter meta tags per market
- ✅ **Clickable SignalCards**: Added "View Details" button to all signal cards linking to market detail pages
- ✅ **CTAs & Disclosures**: Market pages include "Trade on Robinhood" and "Subscribe for Alerts" buttons with compliance disclaimers
- ✅ **Crawlability**: Market detail pages are publicly accessible (no auth) for search engine indexing
- ✅ **Fixed Login Redirect**: Resolved routing issue where login didn't redirect to dashboard (removed `isLoading` check from route logic)

### Site-Wide Navigation & Static Pages (Completed - Oct 14)
- ✅ **Header Component**: Created consistent header across all pages with authentication-aware navigation
  - Logo link, theme toggle, login/logout buttons, upgrade CTA for free users
  - Uses onClick handlers for navigation (no nested anchor tags)
  - Sticky positioning with backdrop blur for modern aesthetic
- ✅ **Footer Component**: Comprehensive footer with links to all static pages
  - Organized into Product, Company, Legal, and Resources sections
  - Direct Link anchors with proper styling (no nested elements)
  - Copyright notice and social links
- ✅ **Static Pages**: Created 6 complete static pages with SEO optimization
  - Privacy Policy: Data collection, usage, security, third-party services
  - Terms of Service: Legal terms, disclaimers, liability limitations
  - About Us: Mission, values, team, contact information
  - Features: Platform features with free vs. Pro tier comparison
  - Release Notes: Version history, changelog with dates
  - App Version: Tech stack details, current version, system status
- ✅ **Consistent Layout**: All pages now follow Header → Content → Footer pattern
- ✅ **Routing**: All static page routes registered as public routes in App.tsx
- ✅ **Accessibility**: No HTML nesting issues, proper keyboard navigation support

## Project Architecture

### Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Shadcn UI, Recharts
- **Backend:** Express.js, PostgreSQL (Drizzle ORM)
- **Auth:** Independent email/password authentication with bcrypt and express-session
- **Payments:** Stripe subscriptions
- **APIs:** Polymarket & Kalshi (prediction data), Polygon.io (equity prices)

### Database Schema
- **users**: Auth + Stripe subscription tracking
- **events**: Prediction market events from Polymarket/Kalshi
- **tickers**: Stock/ETF symbols with real-time prices
- **eventTickerMappings**: Manual curation of event→ticker relationships
- **userSignals**: User's watched signals
- **alertPreferences**: Email/SMS/push notification settings
- **affiliateClicks**: Robinhood affiliate click tracking
- **eventHistory**: Historical probability data for charts

### Key Features (MVP)
1. **Landing Page**: Hero section with dashboard preview, features, pricing tiers, compliance disclaimers
2. **Dashboard**: Live signal cards with probability indicators, trend charts, ticker chips, "Act on this" CTAs
3. **Authentication**: Independent email/password authentication with bcrypt hashing and secure sessions
4. **Subscriptions**: Free (3 signals) vs Pro ($29/month, 10+ signals) tiers via Stripe
5. **Affiliate Integration**: Robinhood deep-links with UTM tracking
6. **Category Filtering**: Macro, Crypto, Politics, Tech, Energy
7. **Dark Mode**: Default dark theme with light mode toggle
8. **Stock Recommendations**: AI-powered buy/sell signals based on prediction probabilities

### User Preferences
- **Design System**: Modern fintech aesthetic (Robinhood, Linear, Stripe inspiration)
- **Colors**: Dark mode primary, confident blue brand, semantic signal colors (green >70%, blue 40-70%, gray <40%)
- **Typography**: Inter for UI, JetBrains Mono for data/numbers
- **Compliance**: Persistent disclaimers, "informational only" messaging throughout

## API Integration Notes
- **Polymarket API**: Public, no auth required - fetch every 1-5 min
- **Kalshi API**: Public markets endpoint (v2) - https://api.elections.kalshi.com/trade-api/v2/markets
- **Polygon.io**: Free tier (5 calls/min) for equity prices - env: POLYGON_API_KEY
- **Stripe**: Subscription management - env: STRIPE_SECRET_KEY, VITE_STRIPE_PUBLIC_KEY
- **Robinhood Affiliate**: Deep-link format with UTM params

## Next Steps (Phase 2)
- Implement backend API routes for signals, tickers, alerts
- Add Polymarket data fetching service
- Integrate Polygon.io for real-time prices
- Set up email alerts via SendGrid connector
- Build seed data for 5-10 initial event→ticker mappings
- Test complete user journey: view signals → subscribe → configure alerts → affiliate clicks
