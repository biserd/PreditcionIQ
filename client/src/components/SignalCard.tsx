import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp, TrendingDown, Minus, Eye } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";
import { Link } from "wouter";
import type { Event, Ticker } from "@shared/schema";

interface SignalCardProps {
  event: Event & { 
    tickers?: Ticker[];
    history?: { timestamp: Date; probability: number }[];
    recommendation?: string;
    recommendationReason?: string;
  };
  onAffiliateClick?: (eventId: string) => void;
  isLocked?: boolean;
}

export function SignalCard({ event, onAffiliateClick, isLocked = false }: SignalCardProps) {
  const probabilityColor = 
    event.probability > 70 ? "text-chart-2" : 
    event.probability >= 40 ? "text-primary" : 
    "text-muted-foreground";

  const probabilityBg = 
    event.probability > 70 ? "bg-chart-2/10" : 
    event.probability >= 40 ? "bg-primary/10" : 
    "bg-muted/10";

  const trend = event.previousProbability 
    ? event.probability - event.previousProbability 
    : 0;

  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;

  const chartData = event.history || [
    { time: 0, value: event.probability - 5 },
    { time: 1, value: event.probability - 3 },
    { time: 2, value: event.probability - 1 },
    { time: 3, value: event.probability },
  ];

  const handleAffiliateClick = () => {
    if (!isLocked && onAffiliateClick) {
      onAffiliateClick(event.id);
    }
    // Open Robinhood with affiliate tag
    window.open(`https://robinhood.com?utm_source=predictiq&utm_medium=signal&utm_campaign=${event.id}`, '_blank');
  };

  return (
    <Card className={`overflow-hidden transition-all duration-200 hover-elevate ${isLocked ? 'opacity-60 blur-sm' : ''}`}>
      <div className={`p-6 space-y-4 ${isLocked ? 'pointer-events-none' : ''}`}>
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold line-clamp-2 mb-2" data-testid={`text-event-title-${event.id}`}>
              {event.title}
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" className="capitalize text-xs" data-testid={`badge-category-${event.id}`}>
                {event.category}
              </Badge>
              <Badge 
                variant="outline" 
                className={`text-xs font-medium ${
                  event.source === 'polymarket' 
                    ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30' 
                    : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30'
                }`}
                data-testid={`badge-source-${event.id}`}
              >
                {event.source === 'polymarket' ? 'Polymarket' : 'Kalshi'}
              </Badge>
            </div>
          </div>
          
          {/* Probability Badge */}
          <div className={`${probabilityBg} rounded-md px-3 py-2 text-center min-w-[80px]`}>
            <div className={`text-2xl font-mono font-bold ${probabilityColor}`} data-testid={`text-probability-${event.id}`}>
              {event.probability.toFixed(0)}%
            </div>
            {trend !== 0 && (
              <div className="flex items-center justify-center gap-1 text-xs mt-1">
                <TrendIcon className="w-3 h-3" />
                <span className="font-mono">{Math.abs(trend).toFixed(1)}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Mini Chart */}
        <div className="h-16 -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id={`gradient-${event.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                fill={`url(#gradient-${event.id})`}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Linked Tickers */}
        {event.tickers && event.tickers.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {event.tickers.map((ticker) => (
              <Badge 
                key={ticker.id} 
                variant="outline" 
                className="font-mono text-xs hover-elevate cursor-pointer"
                data-testid={`badge-ticker-${ticker.symbol}`}
              >
                {ticker.symbol}
                {ticker.currentPrice && (
                  <span className="ml-1 text-muted-foreground">
                    ${ticker.currentPrice.toFixed(2)}
                  </span>
                )}
              </Badge>
            ))}
          </div>
        )}

        {/* Stock Recommendation */}
        {event.recommendation && (
          <div className="border border-border rounded-md p-3 space-y-1" data-testid={`recommendation-${event.id}`}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Recommended Action</span>
              <Badge 
                variant={
                  event.recommendation.includes('BUY') ? 'default' : 
                  event.recommendation === 'HOLD' ? 'secondary' : 
                  'outline'
                }
                className={`font-bold ${
                  event.recommendation === 'STRONG BUY' ? 'bg-chart-2 text-white hover:bg-chart-2' :
                  event.recommendation === 'BUY' ? 'bg-primary text-primary-foreground' :
                  event.recommendation === 'STRONG SELL' ? 'bg-destructive text-destructive-foreground' :
                  event.recommendation === 'SELL' ? 'bg-orange-500 text-white hover:bg-orange-500' :
                  ''
                }`}
                data-testid={`badge-recommendation-${event.id}`}
              >
                {event.recommendation}
              </Badge>
            </div>
            {event.recommendationReason && (
              <p className="text-xs text-muted-foreground" data-testid={`text-recommendation-reason-${event.id}`}>
                {event.recommendationReason}
              </p>
            )}
          </div>
        )}

        {/* CTA Buttons */}
        <div className="flex gap-2">
          <Link href={`/market/${event.id}`} className="flex-1">
            <Button 
              variant="outline"
              className="w-full gap-2" 
              disabled={isLocked}
              data-testid={`button-view-details-${event.id}`}
            >
              <Eye className="w-4 h-4" />
              View Details
            </Button>
          </Link>
          <Button 
            className="flex-1 gap-2" 
            onClick={handleAffiliateClick}
            disabled={isLocked}
            data-testid={`button-act-${event.id}`}
          >
            <ExternalLink className="w-4 h-4" />
            {event.recommendation?.includes('BUY') ? 'Buy Now' : 
             event.recommendation?.includes('SELL') ? 'Sell Now' : 
             'Trade Now'}
          </Button>
        </div>

        {/* Compliance Note */}
        <p className="text-xs text-muted-foreground text-center">
          For informational purposes only
        </p>
      </div>
    </Card>
  );
}
