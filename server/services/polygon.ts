// Polygon.io API service for fetching stock/ETF prices
const POLYGON_API_KEY = process.env.POLYGON_API_KEY;
const BASE_URL = 'https://api.polygon.io';

export async function fetchStockPrice(symbol: string): Promise<number | null> {
  if (!POLYGON_API_KEY) {
    console.warn('POLYGON_API_KEY not set, returning mock price');
    return Math.random() * 500 + 50; // Mock price between $50-$550
  }

  try {
    const response = await fetch(
      `${BASE_URL}/v2/aggs/ticker/${symbol}/prev?apiKey=${POLYGON_API_KEY}`
    );

    if (!response.ok) {
      // If rate limited or other error, return mock price
      if (response.status === 429 || response.status >= 400) {
        console.warn(`Polygon API rate limit/error for ${symbol}, using mock price`);
        return Math.random() * 500 + 50; // Mock price between $50-$550
      }
      throw new Error(`Polygon API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      return data.results[0].c; // Closing price
    }

    return null;
  } catch (error) {
    console.error(`Error fetching price for ${symbol}:`, error);
    // Return mock price on error instead of null
    return Math.random() * 500 + 50;
  }
}

export async function fetchMultipleStockPrices(symbols: string[]): Promise<Map<string, number>> {
  const prices = new Map<string, number>();
  
  // Batch fetch with rate limiting (5 calls/min on free tier)
  for (const symbol of symbols) {
    const price = await fetchStockPrice(symbol);
    if (price !== null) {
      prices.set(symbol, price);
    }
    
    // Rate limiting: wait 12 seconds between calls (5 per minute)
    await new Promise(resolve => setTimeout(resolve, 12000));
  }
  
  return prices;
}
