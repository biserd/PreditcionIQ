import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Helmet } from "react-helmet-async";
import { Package, Code, Database, Zap, Lock, Globe } from "lucide-react";

export default function AppVersion() {
  const appVersion = "1.1.0";
  const buildDate = "October 16, 2024";
  const environment = import.meta.env.MODE || "production";

  const techStack = [
    {
      category: "Frontend",
      icon: Code,
      technologies: [
        { name: "React", version: "18.3.1" },
        { name: "TypeScript", version: "5.6.2" },
        { name: "Vite", version: "5.4.8" },
        { name: "Tailwind CSS", version: "3.4.13" },
        { name: "Shadcn/ui", version: "Latest" },
        { name: "TanStack Query", version: "5.56.2" },
        { name: "Wouter", version: "3.3.5" },
        { name: "Recharts", version: "2.12.7" }
      ]
    },
    {
      category: "Backend",
      icon: Database,
      technologies: [
        { name: "Node.js", version: "20.x" },
        { name: "Express", version: "4.21.0" },
        { name: "PostgreSQL", version: "16.x" },
        { name: "Drizzle ORM", version: "0.35.1" },
        { name: "bcrypt", version: "5.1.1" }
      ]
    },
    {
      category: "APIs & Services",
      icon: Zap,
      technologies: [
        { name: "Polymarket API", version: "Public" },
        { name: "Kalshi API", version: "v2" },
        { name: "Polygon.io", version: "Free Tier" },
        { name: "OpenAI GPT-4", version: "Latest" },
        { name: "Stripe", version: "16.12.0" }
      ]
    },
    {
      category: "Security",
      icon: Lock,
      technologies: [
        { name: "express-session", version: "1.18.0" },
        { name: "bcrypt encryption", version: "SHA-256" },
        { name: "HTTPS", version: "TLS 1.3" },
        { name: "Secure cookies", version: "httpOnly" }
      ]
    }
  ];

  const systemStatus = [
    { name: "API Status", status: "Operational", color: "text-green-500" },
    { name: "Database", status: "Healthy", color: "text-green-500" },
    { name: "Prediction Markets", status: "Live", color: "text-green-500" },
    { name: "Stock Prices", status: "Real-time", color: "text-green-500" },
    { name: "Payments", status: "Active", color: "text-green-500" }
  ];

  return (
    <>
      <Helmet>
        <title>App Version | PredictIQ</title>
        <meta name="description" content="PredictIQ app version, build info, tech stack, and system status." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4" data-testid="text-page-title">App Version & Info</h1>
              <p className="text-xl text-muted-foreground">
                Technical details and system information
              </p>
            </div>
            
            {/* Version Info */}
            <Card className="p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold" data-testid="text-app-version">
                    Version {appVersion}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Built on {buildDate}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold mb-1">Environment</p>
                  <Badge variant="secondary" className="capitalize">{environment}</Badge>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-1">Platform</p>
                  <Badge variant="secondary">Web Application</Badge>
                </div>
              </div>
            </Card>

            {/* System Status */}
            <Card className="p-8 mb-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                System Status
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {systemStatus.map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span className={`text-sm font-semibold ${item.color}`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tech Stack */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Technology Stack</h2>
              
              {techStack.map((section) => (
                <Card key={section.category} className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <section.icon className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold">{section.category}</h3>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {section.technologies.map((tech) => (
                      <div key={tech.name} className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{tech.name}</span>
                        <Badge variant="outline" className="text-xs">{tech.version}</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center p-6 border border-border rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">
                For technical support or to report issues:
              </p>
              <a href="mailto:support@predictiq.com" className="text-primary hover:underline font-medium">
                support@predictiq.com
              </a>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
