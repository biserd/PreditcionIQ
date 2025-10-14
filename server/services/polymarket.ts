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
    return data.slice(0, 20); // Get top 20 events
  } catch (error) {
    console.error('Error fetching Polymarket events:', error);
    return [];
  }
}

export function mapPolymarketToEvent(polyEvent: any) {
  // Map Polymarket data to our Event schema
  const category = detectCategory(polyEvent.question || polyEvent.description);
  
  return {
    title: polyEvent.question || polyEvent.description || 'Untitled Event',
    description: polyEvent.description,
    category: category,
    source: 'polymarket' as const,
    externalId: polyEvent.condition_id || polyEvent.id,
    probability: parseFloat(polyEvent.outcomePrices?.[0] || '50') * 100,
    endDate: polyEvent.end_date_iso ? new Date(polyEvent.end_date_iso) : null,
    isActive: true,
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
