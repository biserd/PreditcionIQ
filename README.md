# PredictIQ Dashboard

> Transform prediction market probabilities into actionable equity signals

PredictIQ is a real-time prediction market dashboard that converts probabilities from Polymarket and Kalshi into actionable equity trading signals with affiliate broker deep-links and subscription-based alerts.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.1.0-green.svg)

## 🚀 Features

### Core Functionality
- **Dual Data Sources**: Aggregates prediction markets from both Polymarket and Kalshi
- **AI-Powered Insights**: OpenAI-generated crypto trading recommendations for each market
- **Stock Recommendations**: Automated buy/sell signals based on prediction probabilities
- **Real-time Pricing**: Live equity/ETF prices via Polygon.io API
- **Category Filtering**: Browse signals by Macro, Crypto, Politics, Tech, or Energy
- **Subscription Tiers**: Free (3 signals) and Pro ($29/month, 10+ signals) via Stripe

### Technical Features
- **Independent Authentication**: Email/password authentication with bcrypt and express-session
- **Market Detail Pages**: Individual pages for each prediction with AI analysis and SEO optimization
- **Affiliate Integration**: Robinhood deep-links with UTM tracking
- **Dark Mode**: Default dark theme with light mode toggle
- **Responsive Design**: Modern fintech aesthetic with Tailwind CSS and shadcn/ui

## 🛠️ Tech Stack

### Frontend
- **React** with TypeScript
- **Tailwind CSS** + shadcn/ui components
- **Recharts** for data visualization
- **Wouter** for routing
- **TanStack Query** for data fetching

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** (Drizzle ORM)
- **Stripe** for subscriptions
- **OpenAI** for AI insights

### APIs & Integrations
- **Polymarket** - Prediction market data
- **Kalshi** - Alternative prediction market data
- **Polygon.io** - Real-time equity prices
- **Stripe** - Payment processing
- **OpenAI** - AI-powered market analysis

## 📦 Installation

### Prerequisites
- Node.js 20+
- PostgreSQL database

### Environment Variables
Create a `.env` file with:
```bash
# Database
DATABASE_URL=postgresql://...

# Authentication
SESSION_SECRET=your_session_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...

# Polygon.io (optional - falls back to mock data)
POLYGON_API_KEY=your_polygon_api_key

# OpenAI (for AI insights)
AI_INTEGRATIONS_OPENAI_API_KEY=your_openai_api_key
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1
```

### Setup
```bash
# Install dependencies
npm install

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

The app will be available at `http://localhost:5000`

## 🗂️ Project Structure

```
.
├── client/src/           # Frontend React application
│   ├── components/       # Reusable UI components
│   ├── pages/           # Route pages
│   └── lib/             # Utilities and helpers
├── server/              # Backend Express application
│   ├── services/        # External API services
│   ├── routes.ts        # API routes
│   ├── auth.ts          # Authentication logic
│   └── storage.ts       # Database interface
├── shared/              # Shared TypeScript types
└── db/                  # Database schema and migrations
```

## 🎯 How It Works

1. **Data Aggregation**: Fetches prediction markets from Polymarket and Kalshi APIs
2. **Manual Curation**: Maps prediction events to relevant stock/ETF tickers
3. **AI Analysis**: Generates crypto trading insights using OpenAI
4. **Signal Generation**: Calculates stock recommendations based on probabilities:
   - ≥75% → STRONG BUY
   - ≥60% → BUY
   - 45-60% → HOLD
   - 30-45% → SELL
   - <30% → STRONG SELL
5. **Real-time Pricing**: Fetches current stock prices via Polygon.io
6. **Affiliate Conversion**: Provides Robinhood deep-links for trading

## 🔐 Authentication

PredictIQ uses independent email/password authentication:
- Passwords hashed with bcrypt (10 rounds)
- Sessions managed with express-session
- PostgreSQL session store for persistence

## 💳 Subscription Model

### Free Tier
- Access to 3 prediction signals
- Category filtering
- Public market detail pages

### Pro Tier ($29/month)
- Access to 10+ signals
- Priority signal updates
- Email/SMS alerts (coming soon)
- Advanced filtering

## 📊 Database Schema

- **users** - Authentication + subscription tracking
- **events** - Prediction market events
- **tickers** - Stock/ETF symbols with prices
- **eventTickerMappings** - Manual event→ticker relationships
- **userSignals** - User's watched signals
- **alertPreferences** - Notification settings
- **affiliateClicks** - Robinhood affiliate tracking
- **eventHistory** - Historical probability data

## 🚢 Deployment

Built for deployment on Replit with automatic:
- Database provisioning (PostgreSQL)
- Secret management
- SSL/TLS certificates
- Auto-scaling

## 📝 API Routes

### Public Endpoints
- `GET /api/signals/preview` - Preview signals (no auth)
- `GET /api/markets/:id` - Market detail with AI insights

### Protected Endpoints
- `GET /api/signals` - Get user signals (tier-based limit)
- `POST /api/user-signals` - Save a signal
- `POST /api/subscriptions` - Create Stripe subscription
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

## 🤝 Contributing

This is a portfolio/demo project. Feel free to fork and adapt for your own use.

## ⚖️ Legal & Compliance

**IMPORTANT**: PredictIQ provides informational signals only. This is NOT financial advice. All predictions are based on prediction market probabilities and should not be the sole basis for investment decisions. Always do your own research and consult with a licensed financial advisor.

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Links

- [Live Demo](https://your-replit-url.replit.app)
- [Privacy Policy](https://your-replit-url.replit.app/privacy)
- [Terms of Service](https://your-replit-url.replit.app/terms)

---

Built with ❤️ using Replit
