// Kalshi API service for fetching prediction market data
interface KalshiMarket {
  ticker: string;
  title: string;
  subtitle?: string;
  yes_bid?: number;
  yes_ask?: number;
  close_time?: string;
  category?: string;
  status?: string;
}

export async function fetchKalshiMarkets(): Promise<KalshiMarket[]> {
  try {
    // Kalshi public API endpoint - fetch more markets to filter  
    // Note: Kalshi doesn't support 'status' parameter, we'll filter manually
    const response = await fetch('https://api.elections.kalshi.com/trade-api/v2/markets?limit=200', {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Kalshi API error: ${response.statusText}`);
    }

    const data = await response.json();
    const markets = data.markets || [];
    
    // Log first market to understand structure
    if (markets.length > 0) {
      console.log('Kalshi market sample:', JSON.stringify(markets[0], null, 2));
    }
    
    // Filter out low-quality sports betting multivariate markets and inactive markets
    const qualityMarkets = markets.filter((market: any) => {
      // Only include active/open markets
      if (market.status && market.status !== 'active' && market.status !== 'open') {
        return false;
      }
      
      // Exclude obvious multivariate/parlay markets (usually sports betting combinations)
      if (market.ticker?.includes('KXMVEN')) {
        return false;
      }
      
      // Exclude markets with comma-separated "yes" lists (sports betting parlays)
      if (market.title?.includes(',yes ') || market.subtitle?.includes(',yes ')) {
        return false;
      }
      
      return true;
    });
    
    console.log(`Kalshi: ${markets.length} total markets, ${qualityMarkets.length} after quality filtering`);
    return qualityMarkets.slice(0, 50); // Return top 50 quality markets
  } catch (error) {
    console.error('Error fetching Kalshi markets:', error);
    return [];
  }
}

export function mapKalshiToEvent(kalshiMarket: any) {
  // Map Kalshi data to our Event schema
  const category = detectCategory(kalshiMarket.title || kalshiMarket.subtitle || '');
  
  // Kalshi prices are in cents (0-100)
  const yesBid = kalshiMarket.yes_bid || 0;
  const yesAsk = kalshiMarket.yes_ask || 0;
  const lastPrice = kalshiMarket.last_price || 0;
  
  // Use last price if available, otherwise average of bid/ask
  // If both bid and ask are 0, use last price or default to 50
  let probability = 50; // default
  if (lastPrice > 0) {
    probability = lastPrice; // Already in percentage (0-100)
  } else if (yesBid > 0 || yesAsk > 0) {
    probability = (yesBid + yesAsk) / 2;
  }
  
  return {
    title: kalshiMarket.title || 'Untitled Market',
    description: kalshiMarket.subtitle || kalshiMarket.title || '',
    category: category,
    source: 'kalshi' as const,
    externalId: kalshiMarket.ticker,
    probability: probability,
    endDate: kalshiMarket.close_time ? new Date(kalshiMarket.close_time) : null,
    isActive: kalshiMarket.status === 'active', // Changed from 'open' to 'active' based on API response
  };
}

function detectCategory(text: string): 'macro' | 'crypto' | 'politics' | 'tech' | 'energy' {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('bitcoin') || lowerText.includes('crypto') || lowerText.includes('ethereum') || lowerText.includes('btc')) {
    return 'crypto';
  }
  if (lowerText.includes('election') || lowerText.includes('president') || lowerText.includes('congress') || lowerText.includes('senate')) {
    return 'politics';
  }
  if (lowerText.includes('ai') || lowerText.includes('tech') || lowerText.includes('apple') || lowerText.includes('tesla') || lowerText.includes('nvidia')) {
    return 'tech';
  }
  if (lowerText.includes('oil') || lowerText.includes('energy') || lowerText.includes('solar') || lowerText.includes('gas')) {
    return 'energy';
  }
  
  return 'macro'; // Default category
}
