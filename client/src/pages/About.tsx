import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Helmet } from "react-helmet-async";
import { Target, Users, Lightbulb, Shield } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We believe prediction markets contain valuable signals that can inform better investment decisions."
    },
    {
      icon: Users,
      title: "User-Focused",
      description: "Built for traders and investors who want actionable insights from prediction market data."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering the connection between prediction markets and traditional equity markets."
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Clear disclaimers, honest data sources, and straightforward pricing with no hidden fees."
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | PredictIQ</title>
        <meta name="description" content="Learn about PredictIQ - our mission to transform prediction market data into actionable equity trading signals." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-8" data-testid="text-page-title">About PredictIQ</h1>
            
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  PredictIQ was founded on a simple insight: prediction markets like Polymarket contain valuable signals 
                  about future events that can inform smarter equity trading decisions. We bridge the gap between 
                  decentralized forecasting platforms and traditional stock markets, giving traders a unique edge.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We aggregate real-time data from prediction markets and map them to relevant stocks, ETFs, and other 
                  tradable securities. Our platform delivers:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li>Live probability updates from major prediction markets</li>
                  <li>Curated event-to-ticker mappings by category (Crypto, Macro, Politics, Tech, Energy)</li>
                  <li>Real-time stock/ETF pricing from Polygon.io</li>
                  <li>Smart alerts when probabilities cross key thresholds</li>
                  <li>One-click affiliate links to execute trades on major brokerages</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  {values.map((value) => (
                    <Card key={value.title} className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <value.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{value.title}</h3>
                          <p className="text-sm text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Why Prediction Markets?</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Prediction markets aggregate the collective wisdom of thousands of participants who have real money 
                  at stake. Studies show they often outperform traditional polls and expert forecasts for event outcomes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  By connecting these probabilistic forecasts to equity markets, we help traders spot opportunities 
                  before they become mainstream news. Whether it's a crypto milestone, a political decision, or a 
                  tech breakthrough, our signals turn predictions into actionable trades.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Important Disclaimer</h2>
                <div className="p-4 border border-destructive/50 bg-destructive/5 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    PredictIQ provides informational signals and data visualizations for educational purposes only. 
                    We are not a registered investment advisor or broker-dealer. All content on this platform should 
                    not be construed as investment advice. You are solely responsible for your own investment decisions 
                    and should conduct your own research or consult with a licensed financial advisor before making 
                    any trades.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Have questions, feedback, or partnership inquiries? We'd love to hear from you at{" "}
                  <a href="mailto:hello@predictiq.com" className="text-primary hover:underline">
                    hello@predictiq.com
                  </a>
                </p>
              </section>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
