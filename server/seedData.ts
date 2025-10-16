// Seed data for initial event-ticker mappings
import { storage } from "./storage";

export async function seedDatabase() {
  console.log('Seeding database with initial data...');

  // Create sample tickers
  const tickers = [
    { symbol: 'TSLA', name: 'Tesla Inc.' },
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'BTC-USD', name: 'Bitcoin USD' },
    { symbol: 'ETH-USD', name: 'Ethereum USD' },
    { symbol: 'SPY', name: 'SPDR S&P 500 ETF' },
    { symbol: 'QQQ', name: 'Invesco QQQ Trust' },
    { symbol: 'XLE', name: 'Energy Select Sector SPDR Fund' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation' },
    { symbol: 'MSFT', name: 'Microsoft Corporation' },
  ];

  for (const ticker of tickers) {
    const existing = await storage.getTicker(ticker.symbol);
    if (!existing) {
      await storage.createTicker(ticker);
      console.log(`Created ticker: ${ticker.symbol}`);
    }
  }

  // Create sample events with mappings (from both Polymarket and Kalshi)
  const sampleEvents = [
    {
      title: 'Will Bitcoin reach $100,000 by end of 2024?',
      description: 'Market prediction on Bitcoin price target',
      category: 'crypto' as const,
      source: 'polymarket' as const,
      externalId: 'btc-100k-2024',
      probability: 65,
      tickers: ['BTC-USD', 'TSLA'],
    },
    {
      title: 'Will the S&P 500 hit new all-time high this quarter?',
      description: 'Prediction market for S&P 500 performance',
      category: 'macro' as const,
      source: 'polymarket' as const,
      externalId: 'sp500-ath-q4',
      probability: 72,
      tickers: ['SPY', 'QQQ'],
    },
    {
      title: 'Will NVIDIA stock split in 2024?',
      description: 'Corporate action prediction for NVIDIA',
      category: 'tech' as const,
      source: 'polymarket' as const,
      externalId: 'nvda-split-2024',
      probability: 45,
      tickers: ['NVDA', 'QQQ'],
    },
    {
      title: 'Will oil prices exceed $100/barrel this year?',
      description: 'Energy market price prediction',
      category: 'energy' as const,
      source: 'polymarket' as const,
      externalId: 'oil-100-2024',
      probability: 38,
      tickers: ['XLE'],
    },
    {
      title: 'Will Apple announce AR glasses in 2024?',
      description: 'Tech product launch prediction',
      category: 'tech' as const,
      source: 'polymarket' as const,
      externalId: 'aapl-ar-2024',
      probability: 55,
      tickers: ['AAPL'],
    },
    // Kalshi events
    {
      title: 'Will Ethereum reach $5,000 by year end?',
      description: 'Kalshi market on ETH price milestone',
      category: 'crypto' as const,
      source: 'kalshi' as const,
      externalId: 'KXETH-5K-2024',
      probability: 58,
      tickers: ['ETH-USD', 'QQQ'],
    },
    {
      title: 'Will Tesla stock close above $300 this quarter?',
      description: 'Kalshi prediction on Tesla stock price',
      category: 'tech' as const,
      source: 'kalshi' as const,
      externalId: 'KXTSLA-300-Q4',
      probability: 48,
      tickers: ['TSLA', 'QQQ'],
    },
    {
      title: 'Will Microsoft acquire a major AI company in 2024?',
      description: 'Kalshi market on tech M&A activity',
      category: 'tech' as const,
      source: 'kalshi' as const,
      externalId: 'KXMSFT-AI-2024',
      probability: 42,
      tickers: ['MSFT', 'QQQ'],
    },
  ];

  for (const eventData of sampleEvents) {
    const { tickers: tickerSymbols, ...event } = eventData;
    
    // Check if event with this externalId already exists (we don't have a direct query for this, so we'll try to create and handle conflicts)
    let createdEvent;
    try {
      createdEvent = await storage.createEvent(event);
      console.log(`Created event: ${event.title}`);

      // Create event history (for chart)
      const historyPoints = 5;
      for (let i = historyPoints; i >= 0; i--) {
        const daysAgo = i * 2; // Every 2 days
        const variability = (Math.random() - 0.5) * 10;
        await storage.createEventHistory(
          createdEvent.id,
          event.probability + variability
        );
      }

      // Map to tickers
      for (const symbol of tickerSymbols) {
        const ticker = await storage.getTicker(symbol);
        if (ticker) {
          try {
            await storage.createEventMapping({
              eventId: createdEvent.id,
              tickerId: ticker.id,
              relevanceScore: 0.8,
            });
            console.log(`Mapped ${event.title} to ${symbol}`);
          } catch (error) {
            // Mapping might already exist
          }
        }
      }
    } catch (error) {
      // Event already exists, skip
      console.log(`Event already exists (skipping): ${event.title}`);
    }
  }

  console.log('Database seeding complete!');
}
