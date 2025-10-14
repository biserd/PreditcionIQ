import { useQuery } from '@tanstack/react-query';
import { useParams, useLocation, Link } from 'wouter';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, TrendingUp, TrendingDown, AlertCircle, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

interface CryptoInsight {
  recommendation: string;
  cryptoSymbols: string[];
  rationale: string;
  tradeSetup: {
    entry: string;
    target: string;
    stopLoss: string;
    position: 'long' | 'short';
  };
  riskLevel: 'low' | 'medium' | 'high';
  timeframe: string;
}

interface MarketDetailData {
  id: string;
  title: string;
  description: string;
  category: string;
  probability: number;
  source: string;
  tickers: Array<{
    id: string;
    symbol: string;
    name: string;
    currentPrice: number | null;
  }>;
  history: Array<{
    timestamp: string;
    probability: number;
    value: number;
  }>;
  recommendation: string;
  recommendationReason: string;
  cryptoInsights: CryptoInsight;
}

export default function MarketDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  const { data: market, isLoading, error } = useQuery<MarketDetailData>({
    queryKey: ['/api/markets', id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-16 w-full" />
          <div className="grid md:grid-cols-2 gap-6">
            <Skeleton className="h-96" />
            <Skeleton className="h-96" />
          </div>
        </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !market) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex items-center justify-center p-6">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-destructive" />
              Market Not Found
            </CardTitle>
            <CardDescription>
              The market you're looking for doesn't exist or has been removed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate('/')} data-testid="button-back-home">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    macro: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    crypto: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    tech: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    politics: 'bg-red-500/10 text-red-500 border-red-500/20',
    energy: 'bg-green-500/10 text-green-500 border-green-500/20',
  };

  const probabilityColor = market.probability >= 70 ? 'text-green-500' : 
                           market.probability >= 40 ? 'text-blue-500' : 
                           'text-gray-400';

  const recommendationColors: Record<string, string> = {
    'STRONG BUY': 'bg-green-500 text-white',
    'BUY': 'bg-green-600/80 text-white',
    'HOLD': 'bg-blue-500 text-white',
    'SELL': 'bg-orange-500 text-white',
    'STRONG SELL': 'bg-red-500 text-white',
  };

  const riskColors: Record<string, string> = {
    low: 'bg-green-500/10 text-green-500',
    medium: 'bg-yellow-500/10 text-yellow-500',
    high: 'bg-red-500/10 text-red-500',
  };

  return (
    <>
      <Helmet>
        <title>{market.title} | PredictIQ Market Analysis</title>
        <meta name="description" content={`${market.description} - Current probability: ${market.probability}%. Get AI-powered crypto trading insights and stock recommendations.`} />
        <meta property="og:title" content={`${market.title} | PredictIQ`} />
        <meta property="og:description" content={market.description} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={market.title} />
        <meta name="twitter:description" content={market.description} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1">
        <div className="max-w-6xl mx-auto p-6 space-y-6">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="gap-2"
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {/* Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="outline" className={categoryColors[market.category] || ''} data-testid="badge-category">
                {market.category.toUpperCase()}
              </Badge>
              <Badge variant="outline" data-testid="badge-source">
                Source: {market.source}
              </Badge>
            </div>
            
            <h1 className="text-4xl font-bold" data-testid="text-market-title">{market.title}</h1>
            <p className="text-lg text-muted-foreground" data-testid="text-market-description">{market.description}</p>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Current Probability:</span>
                <span className={`text-3xl font-mono font-bold ${probabilityColor}`} data-testid="text-probability">
                  {market.probability}%
                </span>
              </div>
              <Badge className={recommendationColors[market.recommendation] || 'bg-primary'} data-testid="badge-recommendation">
                {market.recommendation}
              </Badge>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Probability Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Probability Trend</CardTitle>
                <CardDescription>Historical probability changes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={market.history}>
                    <defs>
                      <linearGradient id="probabilityGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="timestamp" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString()}
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <YAxis 
                      domain={[0, 100]}
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      labelFormatter={(value) => new Date(value).toLocaleString()}
                    />
                    <Area
                      type="monotone"
                      dataKey="probability"
                      stroke="hsl(var(--primary))"
                      fill="url(#probabilityGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Related Tickers */}
            <Card>
              <CardHeader>
                <CardTitle>Related Assets</CardTitle>
                <CardDescription>Stock/ETF exposure to this market</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {market.tickers.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No related tickers</p>
                ) : (
                  market.tickers.map((ticker) => (
                    <div 
                      key={ticker.id} 
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      data-testid={`ticker-${ticker.symbol}`}
                    >
                      <div>
                        <div className="font-mono font-semibold">{ticker.symbol}</div>
                        <div className="text-sm text-muted-foreground">{ticker.name}</div>
                      </div>
                      <div className="text-right">
                        {ticker.currentPrice ? (
                          <div className="font-mono font-bold" data-testid={`price-${ticker.symbol}`}>
                            ${ticker.currentPrice.toFixed(2)}
                          </div>
                        ) : (
                          <div className="text-sm text-muted-foreground">Price N/A</div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* AI Crypto Insights */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                AI-Powered Crypto Trading Insights
              </CardTitle>
              <CardDescription>
                Automated analysis connecting this prediction market to cryptocurrency opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Recommendation</h3>
                    <p className="text-muted-foreground" data-testid="text-crypto-recommendation">
                      {market.cryptoInsights.recommendation}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Target Cryptocurrencies</h3>
                    <div className="flex flex-wrap gap-2">
                      {market.cryptoInsights.cryptoSymbols.map((symbol) => (
                        <Badge key={symbol} variant="outline" data-testid={`crypto-${symbol}`}>
                          {symbol}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Risk Level</h3>
                    <Badge className={riskColors[market.cryptoInsights.riskLevel]} data-testid="badge-risk">
                      {market.cryptoInsights.riskLevel.toUpperCase()}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Timeframe</h3>
                    <p className="text-muted-foreground" data-testid="text-timeframe">
                      {market.cryptoInsights.timeframe}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Rationale</h3>
                    <p className="text-sm text-muted-foreground" data-testid="text-rationale">
                      {market.cryptoInsights.rationale}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-semibold">Trade Setup</h3>
                    <div className="bg-muted/50 rounded-lg p-4 space-y-2 font-mono text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Position:</span>
                        <span className={market.cryptoInsights.tradeSetup.position === 'long' ? 'text-green-500' : 'text-red-500'}>
                          {market.cryptoInsights.tradeSetup.position.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Entry:</span>
                        <span data-testid="text-entry">{market.cryptoInsights.tradeSetup.entry}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Target:</span>
                        <span className="text-green-500" data-testid="text-target">{market.cryptoInsights.tradeSetup.target}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stop Loss:</span>
                        <span className="text-red-500" data-testid="text-stoploss">{market.cryptoInsights.tradeSetup.stopLoss}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTAs */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Act on This Signal</CardTitle>
                <CardDescription>Trade the related assets on Robinhood</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg" data-testid="button-trade-robinhood">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Trade on Robinhood
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Affiliate link - we may earn a commission
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Get Real-Time Alerts</CardTitle>
                <CardDescription>Never miss probability changes</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/subscribe">
                  <Button className="w-full" variant="outline" size="lg" data-testid="button-subscribe">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Subscribe for Alerts
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Disclosure */}
          <Card className="border-yellow-500/20 bg-yellow-500/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                <strong>Disclaimer:</strong> This information is for educational and informational purposes only. 
                Not financial advice. Prediction markets are speculative. Cryptocurrency trading carries significant risk. 
                Past performance doesn't guarantee future results. Do your own research and consult a financial advisor 
                before making investment decisions.
              </p>
            </CardContent>
          </Card>
        </div>
        </div>
        
        <Footer />
      </div>
    </>
  );
}
