import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from "react-helmet-async";
import { Calendar, Check } from "lucide-react";

export default function ReleaseNotes() {
  const releases = [
    {
      version: "1.1.0",
      date: "October 16, 2024",
      tag: "Latest",
      features: [
        "🔄 Dual prediction market integration - Added Kalshi API alongside Polymarket",
        "🏷️ Source badges - Visual indicators showing which platform each signal comes from",
        "🎨 Enhanced SignalCard design - Purple badges for Polymarket, blue for Kalshi",
        "📦 Unified prediction service - Aggregates data from both Polymarket and Kalshi",
        "📊 Expanded signal coverage - Now showing 8 events (5 Polymarket + 3 Kalshi)",
        "🌐 Public GitHub README - Complete documentation for open source community",
        "🔧 Improved data diversity - More prediction markets for better signals"
      ]
    },
    {
      version: "1.0.0",
      date: "October 14, 2024",
      tag: "Stable",
      features: [
        "🎉 Initial launch of PredictIQ platform",
        "✅ Independent email/password authentication with bcrypt encryption",
        "📊 Real-time prediction market signals from Polymarket",
        "💰 Live stock/ETF pricing via Polygon.io API",
        "🤖 AI-powered crypto trading insights using OpenAI",
        "📈 Individual market detail pages with SEO optimization",
        "🔔 Email alert system for probability changes",
        "💳 Stripe integration for Pro subscriptions ($29/month)",
        "🎨 Dark mode by default with light mode toggle",
        "📱 Fully responsive design for all devices",
        "🔗 Robinhood affiliate deep-links with UTM tracking",
        "📑 Category filtering: Macro, Crypto, Politics, Tech, Energy",
        "📊 Stock recommendations based on probability thresholds",
        "🔒 Secure session management with express-session",
        "📄 Static pages: Privacy Policy, Terms of Service, About Us, Features"
      ]
    },
    {
      version: "0.9.0",
      date: "October 10, 2024",
      tag: "Beta",
      features: [
        "🧪 Beta testing with limited users",
        "🔧 Database schema finalization",
        "📝 Event-ticker mapping implementation",
        "🎯 Free tier (3 signals) and Pro tier logic",
        "🔍 Dashboard with signal cards and filters",
        "📧 Basic email alert notifications"
      ]
    },
    {
      version: "0.5.0",
      date: "October 1, 2024",
      tag: "Alpha",
      features: [
        "🚀 Alpha release for internal testing",
        "🎨 Initial UI/UX design with Shadcn components",
        "🔐 Basic authentication setup",
        "📊 Polymarket API integration",
        "💾 PostgreSQL database setup with Drizzle ORM"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Release Notes | PredictIQ</title>
        <meta name="description" content="PredictIQ release notes - See what's new, feature updates, and improvements in each version." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">Release Notes</h1>
              <p className="text-xl text-muted-foreground">
                Track our journey and see what's new in each release
              </p>
            </div>
            
            <div className="space-y-8">
              {releases.map((release) => (
                <Card key={release.version} className="p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-2xl font-bold" data-testid={`text-version-${release.version}`}>
                          Version {release.version}
                        </h2>
                        {release.tag && (
                          <Badge variant={release.tag === "Latest" ? "default" : "secondary"}>
                            {release.tag}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{release.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {release.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground">
                Have a feature request or found a bug?{" "}
                <a href="mailto:support@predictiq.com" className="text-primary hover:underline">
                  Let us know
                </a>
              </p>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
