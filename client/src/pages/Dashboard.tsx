import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import { SignalCard } from "@/components/SignalCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ComplianceDisclaimer } from "@/components/ComplianceDisclaimer";
import { 
  BarChart3, 
  Bell, 
  Filter, 
  Crown,
  LogOut,
  Settings,
  TrendingUp
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Event, Ticker, User } from "@shared/schema";

interface SignalWithDetails extends Event {
  tickers?: Ticker[];
  history?: { timestamp: Date; probability: number }[];
}

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/login";
      }, 500);
    }
  }, [user, authLoading, toast]);

  // Fetch signals
  const { data: signals = [], isLoading: signalsLoading } = useQuery<SignalWithDetails[]>({
    queryKey: ["/api/signals", selectedCategory],
    queryFn: async () => {
      const url = selectedCategory 
        ? `/api/signals?category=${selectedCategory}` 
        : '/api/signals';
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
      return res.json();
    },
    enabled: !!user,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 2;
    },
  });

  // Track affiliate click
  const affiliateClickMutation = useMutation({
    mutationFn: async (eventId: string) => {
      return apiRequest("POST", "/api/affiliate-click", { eventId, broker: "robinhood" });
    },
  });

  const handleAffiliateClick = (eventId: string) => {
    affiliateClickMutation.mutate(eventId);
  };

  const categories = ["macro", "crypto", "politics", "tech", "energy"];

  // Free tier limit
  const isFreeUser = user?.subscriptionTier === 'free';
  const visibleSignals = isFreeUser ? signals.slice(0, 3) : signals;
  const lockedSignals = isFreeUser ? signals.slice(3) : [];

  if (authLoading || !user) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading"/>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-primary" />
                <span className="text-xl font-bold" data-testid="text-dashboard-logo">PredictIQ</span>
              </div>
              
              <Badge 
                variant={isFreeUser ? "secondary" : "default"} 
                className="gap-1"
                data-testid="badge-subscription-tier"
              >
                {isFreeUser ? "Free" : <><Crown className="w-3 h-3" /> Pro</>}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" data-testid="button-notifications">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-settings">
                <Settings className="w-5 h-5" />
              </Button>
              <ThemeToggle />
              <Button 
                variant="ghost" 
                size="icon" 
                data-testid="button-logout"
                onClick={async () => {
                  await apiRequest("POST", "/api/auth/logout");
                  queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
                  window.location.href = "/";
                }}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" data-testid="text-dashboard-title">
            Live Signals
          </h1>
          <p className="text-muted-foreground">
            Real-time prediction market probabilities mapped to equities
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">Category</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              data-testid="button-filter-all"
            >
              All
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="capitalize"
                data-testid={`button-filter-${cat}`}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Upgrade CTA for Free Users */}
        {isFreeUser && signals.length > 3 && (
          <Card className="p-6 mb-8 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-semibold">Unlock More Signals</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  You're viewing 3 of {signals.length} available signals. Upgrade to Pro for unlimited access, 
                  advanced alerts, and historical data.
                </p>
                <Button data-testid="button-upgrade">
                  Upgrade to Pro - $29/month
                </Button>
              </div>
              <TrendingUp className="w-12 h-12 text-primary/30" />
            </div>
          </Card>
        )}

        {/* Signal Grid */}
        {signalsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="p-6 space-y-4">
                <div className="h-6 bg-muted rounded animate-pulse" />
                <div className="h-16 bg-muted rounded animate-pulse" />
                <div className="h-20 bg-muted rounded animate-pulse" />
                <div className="h-10 bg-muted rounded animate-pulse" />
              </Card>
            ))}
          </div>
        ) : signals.length === 0 ? (
          <Card className="p-12 text-center">
            <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Signals Available</h3>
            <p className="text-muted-foreground">
              {selectedCategory 
                ? `No signals found in the ${selectedCategory} category. Try selecting a different filter.`
                : "Check back soon for new prediction market signals."}
            </p>
            {selectedCategory && (
              <Button 
                variant="outline" 
                className="mt-4" 
                onClick={() => setSelectedCategory(null)}
                data-testid="button-clear-filter"
              >
                Clear Filter
              </Button>
            )}
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {visibleSignals.map((signal) => (
                <SignalCard 
                  key={signal.id} 
                  event={signal} 
                  onAffiliateClick={handleAffiliateClick}
                />
              ))}
            </div>
            
            {/* Locked Signals for Free Users */}
            {lockedSignals.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lockedSignals.slice(0, 3).map((signal) => (
                  <SignalCard 
                    key={signal.id} 
                    event={signal} 
                    isLocked={true}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Disclaimer */}
        <div className="mt-12">
          <ComplianceDisclaimer />
        </div>
      </div>
    </div>
  );
}
