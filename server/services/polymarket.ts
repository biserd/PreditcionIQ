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
    // Polymarket CLOB API endpoint
    const response = await fetch('https://clob.polymarket.com/markets', {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Polymarket API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Handle different response formats
    if (Array.isArray(data)) {
      return data.slice(0, 20); // Get top 20 events
    } else if (data.data && Array.isArray(data.data)) {
      return data.data.slice(0, 20);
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
  const category = detectCategory(polyEvent.question || polyEvent.description);
  
  // Polymarket prices come as strings in different formats
  // Try parsing as decimal first (0-1), then as percentage (0-100)
  let probability = 50; // default
  const priceStr = polyEvent.outcomePrices?.[0] || polyEvent.outcome_prices?.[0];
  if (priceStr) {
    const price = parseFloat(priceStr);
    // If price is between 0-1, it's a decimal, multiply by 100
    // If price is between 1-100, it's already a percentage
    probability = price <= 1 ? price * 100 : price;
  }
  
  return {
    title: polyEvent.question || polyEvent.description || 'Untitled Event',
    description: polyEvent.description || polyEvent.question || '',
    category: category,
    source: 'polymarket' as const,
    externalId: polyEvent.condition_id || polyEvent.id,
    probability: probability,
    endDate: polyEvent.end_date_iso ? new Date(polyEvent.end_date_iso) : null,
    isActive: polyEvent.active !== false && polyEvent.closed !== true, // Only active and open markets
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
