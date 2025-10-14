import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Bell, 
  ExternalLink, 
  BarChart3, 
  Shield, 
  Sparkles,
  Check,
  ArrowRight
} from "lucide-react";
import { ComplianceDisclaimer } from "@/components/ComplianceDisclaimer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SignalCard } from "@/components/SignalCard";
import { useQuery } from "@tanstack/react-query";

export default function Landing() {
  // Fetch preview signals (no auth required)
  const { data: previewSignals, isLoading } = useQuery({
    queryKey: ['/api/signals/preview'],
  });
  const features = [
    {
      icon: Activity,
      title: "Real-time Signals",
      description: "Live prediction market probabilities mapped to equities and ETFs with instant updates."
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified of significant probability changes via email, SMS, or push notifications."
    },
    {
      icon: ExternalLink,
      title: "Affiliate Execution",
      description: "One-click deep links to your preferred brokerage with full UTM tracking."
    }
  ];

  const steps = [
    { number: "1", text: "Browse live prediction market signals" },
    { number: "2", text: "Analyze probabilities and linked tickers" },
    { number: "3", text: "Execute trades via broker deep links" }
  ];

  const freeTier = [
    "Up to 3 active signals",
    "Basic email alerts",
    "Category filtering",
    "Affiliate broker links"
  ];

  const proTier = [
    "10+ active signals",
    "Advanced alert triggers",
    "SMS & push notifications",
    "Historical data & charts",
    "CSV/API export",
    "Quiet hours settings"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold" data-testid="text-logo">PredictIQ</span>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Button asChild variant="ghost" data-testid="button-login">
                <a href="/login">Sign In</a>
              </Button>
              <Button asChild data-testid="button-register">
                <a href="/register">Sign Up</a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center space-y-8">
            <Badge className="mx-auto" variant="secondary">
              <Sparkles className="w-3 h-3 mr-1" />
              Powered by Polymarket & Polygon.io
            </Badge>
            
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-hero-title">
              Turn Prediction Markets
              <br />
              <span className="text-primary">Into Equity Signals</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-subtitle">
              Real-time forecast signals that map prediction market probabilities to stocks and ETFs. 
              Make informed decisions with actionable insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="gap-2" asChild data-testid="button-start-free">
                <a href="/register">
                  Start Free
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2" asChild data-testid="button-view-demo">
                <a href="#features">
                  View Features
                </a>
              </Button>
            </div>

            {/* Live Signal Preview */}
            <div className="mt-16 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
              <div 
                className="mx-auto max-w-5xl rounded-lg border border-border/50 overflow-hidden shadow-2xl"
                style={{ transform: 'perspective(1000px) rotateX(3deg)' }}
              >
                <div className="bg-card p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold" data-testid="text-preview-title">Live Signals</h3>
                    <Badge variant="secondary">Real-time</Badge>
                  </div>
                  
                  {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-muted/50 rounded-lg p-6 space-y-4">
                          <div className="h-6 w-3/4 bg-muted rounded animate-pulse" />
                          <div className="h-12 w-20 bg-primary/20 rounded animate-pulse" />
                          <div className="h-16 bg-muted rounded animate-pulse" />
                          <div className="h-10 bg-primary/30 rounded animate-pulse" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {(previewSignals as any[])?.slice(0, 4).map((event: any) => (
                        <SignalCard
                          key={event.id}
                          event={event}
                          isLocked={false}
                          onAffiliateClick={() => {}}
                        />
                      ))}
                    </div>
                  )}
                  
                  <div className="text-center pt-4">
                    <Button asChild size="lg" data-testid="button-preview-cta">
                      <a href="/register">
                        Sign In to Access All Signals
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" data-testid="text-features-title">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to convert prediction market signals into actionable investment insights
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover-elevate">
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">How It Works</h2>
              <div className="space-y-6">
                {steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                      {step.number}
                    </div>
                    <div className="flex-1 pt-2">
                      <p className="text-lg">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-muted/50 rounded-lg p-8 space-y-4">
              <Shield className="w-12 h-12 text-primary" />
              <h3 className="text-2xl font-semibold">Compliance First</h3>
              <p className="text-muted-foreground">
                No custody, no execution. Strictly informational signals with transparent affiliate disclosure. 
                All trading occurs on external regulated platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" data-testid="text-pricing-title">
              Simple, Transparent Pricing
            </h2>
            <p className="text-muted-foreground">
              Start free, upgrade when you need more signals and alerts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {freeTier.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-chart-2" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="w-full" asChild data-testid="button-free-tier">
                <a href="/api/login">Get Started</a>
              </Button>
            </Card>

            {/* Pro Tier */}
            <Card className="p-8 border-primary relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {proTier.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-chart-2" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" asChild data-testid="button-pro-tier">
                <a href="/api/login">Upgrade to Pro</a>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ComplianceDisclaimer />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
                <li><a href="/api/login" className="hover:text-foreground">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground">Disclaimers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">API</a></li>
                <li><a href="#" className="hover:text-foreground">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Powered By</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Polymarket</li>
                <li>Polygon.io</li>
                <li>Stripe</li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            © 2024 PredictIQ. For informational purposes only. Not investment advice.
          </div>
        </div>
      </footer>
    </div>
  );
}
