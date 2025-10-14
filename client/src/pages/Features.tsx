import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from "react-helmet-async";
import { 
  Activity, 
  Bell, 
  ExternalLink, 
  BarChart3, 
  Filter,
  TrendingUp,
  Zap,
  Globe,
  Lock,
  Moon
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Activity,
      title: "Real-Time Signals",
      description: "Live prediction market probabilities updated every 1-5 minutes, giving you the latest edge on market movements.",
      tier: "Free & Pro"
    },
    {
      icon: BarChart3,
      title: "Event-Ticker Mapping",
      description: "Expertly curated connections between prediction market events and relevant stocks/ETFs across multiple categories.",
      tier: "Free & Pro"
    },
    {
      icon: TrendingUp,
      title: "Stock Recommendations",
      description: "AI-powered buy/sell signals based on probability thresholds (Strong Buy ≥75%, Buy ≥60%, Hold, Sell).",
      tier: "Free & Pro"
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified via email, SMS, or push when probabilities cross your custom thresholds. Pro users get advanced triggers.",
      tier: "Pro Only"
    },
    {
      icon: Filter,
      title: "Category Filtering",
      description: "Focus on what matters to you: Macro, Crypto, Politics, Tech, or Energy. Filter signals by your trading interests.",
      tier: "Free & Pro"
    },
    {
      icon: ExternalLink,
      title: "Affiliate Broker Links",
      description: "One-click deep links to Robinhood and other major brokerages with pre-filled tickers for instant execution.",
      tier: "Free & Pro"
    },
    {
      icon: BarChart3,
      title: "Historical Charts",
      description: "Track probability trends over time with interactive charts. See how market sentiment evolves.",
      tier: "Pro Only"
    },
    {
      icon: Zap,
      title: "Live Stock Prices",
      description: "Real-time equity and ETF pricing from Polygon.io API, updated continuously throughout market hours.",
      tier: "Free & Pro"
    },
    {
      icon: Globe,
      title: "Multi-Source Data",
      description: "Aggregates data from Polymarket, Kalshi, and other leading prediction market platforms.",
      tier: "Pro Only"
    },
    {
      icon: Lock,
      title: "Secure Authentication",
      description: "Industry-standard bcrypt password hashing with secure session management. Your data is protected.",
      tier: "Free & Pro"
    },
    {
      icon: Moon,
      title: "Dark Mode",
      description: "Easy on the eyes with a beautiful dark theme optimized for late-night trading sessions. Light mode also available.",
      tier: "Free & Pro"
    }
  ];

  const tiers = [
    {
      name: "Free",
      features: [
        "Up to 3 active signals",
        "Basic email alerts",
        "Category filtering",
        "Affiliate broker links",
        "Real-time stock prices",
        "Stock recommendations"
      ]
    },
    {
      name: "Pro - $29/month",
      features: [
        "10+ active signals",
        "Advanced alert triggers",
        "SMS & push notifications",
        "Historical data & charts",
        "CSV/API export",
        "Quiet hours settings",
        "Priority support"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Features | PredictIQ</title>
        <meta name="description" content="Explore PredictIQ's powerful features - real-time signals, smart alerts, stock recommendations, and more." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">Platform Features</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Everything you need to turn prediction market probabilities into profitable trades
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {features.map((feature) => (
                <Card key={feature.title} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold">{feature.title}</h3>
                        <Badge variant="secondary" className="text-xs whitespace-nowrap">
                          {feature.tier}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Pricing Tiers</h2>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {tiers.map((tier) => (
                  <Card key={tier.name} className="p-8">
                    <h3 className="text-2xl font-bold mb-6">{tier.name}</h3>
                    <ul className="space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </section>

            <section className="text-center bg-muted/30 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join traders who are already using PredictIQ to spot opportunities before they become headlines.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/register">
                  <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover-elevate active-elevate-2" data-testid="button-get-started">
                    Get Started Free
                  </button>
                </a>
                <a href="/">
                  <button className="px-6 py-3 border border-border rounded-lg font-semibold hover-elevate active-elevate-2" data-testid="button-view-signals">
                    View Live Signals
                  </button>
                </a>
              </div>
            </section>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
