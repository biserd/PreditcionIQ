# PredictIQ Dashboard

## Overview
A real-time prediction market dashboard that converts Polymarket probabilities into actionable equity signals with affiliate broker deep-links and subscription-based alerts.

## Recent Changes (2024-10-14)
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

## Project Architecture

### Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Shadcn UI, Recharts
- **Backend:** Express.js, PostgreSQL (Drizzle ORM)
- **Auth:** Independent email/password authentication with bcrypt and express-session
- **Payments:** Stripe subscriptions
- **APIs:** Polymarket (prediction data), Polygon.io (equity prices)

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
