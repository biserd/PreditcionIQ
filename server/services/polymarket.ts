// Polymarket API service for fetching prediction market data
interface PolymarketEvent {
  condition_id: string;
  question: string;
  description: string;
  outcomes: string[];
  outcomePrices: string[];
  end_date_iso: string;
  category?: string;
}

export async function fetchPolymarketEvents(): Promise<PolymarketEvent[]> {
  try {
    // Use Gamma API /events endpoint with closed=false to get only active markets
    const response = await fetch('https://gamma-api.polymarket.com/events?closed=false&limit=100', {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Polymarket API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // API returns array of events directly
    if (Array.isArray(data)) {
      return data.slice(0, 50); // Get top 50 active events
    } else {
      console.error('Unexpected Polymarket API response format');
      return [];
    }
  } catch (error) {
    console.error('Error fetching Polymarket events:', error);
    return [];
  }
}

export function mapPolymarketToEvent(polyEvent: any) {
  // Map Polymarket data to our Event schema
  // Note: Gamma API returns 'title' field, not 'question'
  const title = polyEvent.title || polyEvent.question || 'Untitled Event';
  const category = detectCategory(title);
  
  // Get probability - Gamma API has multiple sources
  let probability = 50; // default
  
  // Try markets array first (has numeric price fields)
  if (polyEvent.markets && polyEvent.markets.length > 0) {
    const market = polyEvent.markets[0];
    
    // Try numeric price fields first (easier to parse)
    if (market.lastTradePrice !== undefined) {
      probability = market.lastTradePrice * 100;
    } else if (market.bestAsk !== undefined) {
      probability = market.bestAsk * 100;
    } else if (market.outcomePrices) {
      // outcomePrices is a STRING containing JSON array, parse it
      try {
        const prices = JSON.parse(market.outcomePrices);
        if (Array.isArray(prices) && prices.length > 0) {
          const price = parseFloat(prices[0]);
          probability = price <= 1 ? price * 100 : price;
        }
      } catch (e) {
        console.error('Failed to parse outcomePrices:', market.outcomePrices);
      }
    }
  }
  
  // Fallback to event-level outcomePrices (also a string)
  if (probability === 50 && polyEvent.outcomePrices) {
    try {
      const prices = JSON.parse(polyEvent.outcomePrices);
      if (Array.isArray(prices) && prices.length > 0) {
        const price = parseFloat(prices[0]);
        probability = price <= 1 ? price * 100 : price;
      }
    } catch (e) {
      console.error('Failed to parse event outcomePrices:', polyEvent.outcomePrices);
    }
  }
  
  return {
    title: title,
    description: polyEvent.description || '',
    category: category,
    source: 'polymarket' as const,
    externalId: polyEvent.id || polyEvent.condition_id,
    probability: probability,
    endDate: polyEvent.endDate || polyEvent.end_date_iso ? new Date(polyEvent.endDate || polyEvent.end_date_iso) : null,
    isActive: polyEvent.active !== false && polyEvent.closed !== true,
  };
}

function detectCategory(text: string): 'macro' | 'crypto' | 'politics' | 'tech' | 'energy' {
  const lowerText = text.toLowerCase();
  
  if (lowerText.includes('bitcoin') || lowerText.includes('crypto') || lowerText.includes('ethereum')) {
    return 'crypto';
  }
  if (lowerText.includes('election') || lowerText.includes('president') || lowerText.includes('congress')) {
    return 'politics';
  }
  if (lowerText.includes('ai') || lowerText.includes('tech') || lowerText.includes('apple') || lowerText.includes('tesla')) {
    return 'tech';
  }
  if (lowerText.includes('oil') || lowerText.includes('energy') || lowerText.includes('solar')) {
    return 'energy';
  }
  
  return 'macro'; // Default category
}
