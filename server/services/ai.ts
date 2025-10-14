import OpenAI from 'openai';
import type { Event, Ticker } from '@shared/schema';

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export interface CryptoInsight {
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

export async function generateCryptoInsights(
  event: Event,
  tickers: Ticker[]
): Promise<CryptoInsight> {
  const tickerInfo = tickers.map(t => `${t.symbol} (${t.name}): $${t.currentPrice || 'N/A'}`).join(', ');
  
  const prompt = `You are a crypto trading analyst. Analyze this prediction market and provide crypto trading insights.

Prediction Market:
- Title: ${event.title}
- Description: ${event.description}
- Category: ${event.category}
- Current Probability: ${event.probability}%
- Related Tickers: ${tickerInfo}

Based on this prediction market, provide:
1. A specific crypto trading recommendation
2. Which crypto assets to trade (BTC, ETH, SOL, etc.)
3. Clear rationale connecting the prediction to crypto markets
4. Trade setup with entry, target, stop-loss levels
5. Risk level assessment
6. Recommended timeframe

Respond in JSON format:
{
  "recommendation": "brief summary",
  "cryptoSymbols": ["BTC", "ETH"],
  "rationale": "detailed explanation",
  "tradeSetup": {
    "entry": "price level or condition",
    "target": "price target",
    "stopLoss": "stop loss level",
    "position": "long" or "short"
  },
  "riskLevel": "low/medium/high",
  "timeframe": "short/medium/long term"
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an expert crypto trading analyst who connects prediction markets to cryptocurrency trading opportunities. Always respond with valid JSON only, no markdown or extra text.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const responseText = completion.choices[0].message.content || '{}';
    
    // Extract JSON from potential markdown code blocks
    const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || 
                      responseText.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : responseText;
    
    const insight = JSON.parse(jsonText.trim()) as CryptoInsight;
    
    return insight;
  } catch (error) {
    console.error('Error generating crypto insights:', error);
    
    // Return fallback insight based on probability
    const fallbackPosition = event.probability >= 60 ? 'long' : 'short';
    const fallbackSymbols = event.category === 'crypto' ? ['BTC', 'ETH'] : ['BTC'];
    
    return {
      recommendation: event.probability >= 60 
        ? 'Bullish crypto outlook based on prediction market sentiment'
        : 'Cautious crypto positioning recommended',
      cryptoSymbols: fallbackSymbols,
      rationale: `The ${event.probability}% probability in this prediction market suggests ${event.probability >= 60 ? 'positive' : 'negative'} macro sentiment, which typically correlates with crypto market movements.`,
      tradeSetup: {
        entry: 'Current market price',
        target: event.probability >= 60 ? '+10-15%' : '-5-10%',
        stopLoss: event.probability >= 60 ? '-5%' : '+3%',
        position: fallbackPosition,
      },
      riskLevel: 'medium',
      timeframe: 'medium term (2-4 weeks)',
    };
  }
}
