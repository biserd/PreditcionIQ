// Unified prediction market service combining Polymarket and Kalshi data
import { fetchPolymarketEvents, mapPolymarketToEvent } from './polymarket';
import { fetchKalshiMarkets, mapKalshiToEvent } from './kalshi';

export interface PredictionEvent {
  title: string;
  description: string;
  category: 'macro' | 'crypto' | 'politics' | 'tech' | 'energy';
  source: 'polymarket' | 'kalshi';
  externalId: string;
  probability: number;
  endDate: Date | null;
  isActive: boolean;
}

export async function fetchAllPredictionEvents(): Promise<PredictionEvent[]> {
  try {
    // Fetch from both sources in parallel
    const [polymarketEvents, kalshiMarkets] = await Promise.all([
      fetchPolymarketEvents(),
      fetchKalshiMarkets(),
    ]);

    // Map Polymarket events
    const polymarketMapped = polymarketEvents.map(mapPolymarketToEvent);
    
    // Map Kalshi markets
    const kalshiMapped = kalshiMarkets.map(mapKalshiToEvent);

    // Combine and filter active events
    const allEvents = [...polymarketMapped, ...kalshiMapped]
      .filter(event => event.isActive)
      .filter(event => event.probability > 0 && event.probability <= 100);

    console.log(`Live prediction events: ${allEvents.length} total (${polymarketMapped.filter(e => e.isActive).length} Polymarket, ${kalshiMapped.filter(e => e.isActive).length} Kalshi)`);

    // Sort by probability (highest first) and limit results
    return allEvents
      .sort((a, b) => b.probability - a.probability)
      .slice(0, 30); // Return top 30 combined events
  } catch (error) {
    console.error('Error fetching prediction events:', error);
    return [];
  }
}

export function filterEventsByCategory(
  events: PredictionEvent[], 
  category?: string
): PredictionEvent[] {
  if (!category || category === 'all') {
    return events;
  }
  
  return events.filter(event => event.category === category);
}

export function filterEventsBySource(
  events: PredictionEvent[], 
  source?: 'polymarket' | 'kalshi'
): PredictionEvent[] {
  if (!source) {
    return events;
  }
  
  return events.filter(event => event.source === source);
}
