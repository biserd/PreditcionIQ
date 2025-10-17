import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, hashPassword, comparePassword } from "./auth";
import { registerUserSchema, loginUserSchema, type RegisterUser, type LoginUser } from "@shared/schema";
import { fetchStockPrice } from "./services/polygon";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Public preview endpoint (no auth required) - MUST be before other routes
  app.get('/api/signals/preview', async (req, res) => {
    try {
      const events = await storage.getEvents();
      
      // Get unique events by externalId to avoid duplicates
      const uniqueEvents = events.reduce((acc, event) => {
        if (!acc.some(e => e.externalId === event.externalId)) {
          acc.push(event);
        }
        return acc;
      }, [] as typeof events);
      
      const previewEvents = uniqueEvents.slice(0, 4); // Show 4 unique preview signals
      
      // Enrich with tickers, history, and recommendations
      const enrichedEvents = await Promise.all(
        previewEvents.map(async (event) => {
          const mappings = await storage.getEventMappings(event.id);
          const history = await storage.getEventHistory(event.id);
          
          // Fetch current prices for tickers
          const tickersWithPrices = await Promise.all(
            mappings.map(async (m) => {
              if (!m.ticker) return null;
              const currentPrice = await fetchStockPrice(m.ticker.symbol);
              return {
                ...m.ticker,
                currentPrice,
              };
            })
          );
          
          // Generate stock recommendation based on probability
          let recommendation = 'HOLD';
          let recommendationReason = '';
          
          if (event.probability >= 75) {
            recommendation = 'STRONG BUY';
            recommendationReason = 'High confidence signal';
          } else if (event.probability >= 60) {
            recommendation = 'BUY';
            recommendationReason = 'Favorable probability';
          } else if (event.probability >= 45) {
            recommendation = 'HOLD';
            recommendationReason = 'Neutral signal';
          } else if (event.probability >= 30) {
            recommendation = 'SELL';
            recommendationReason = 'Declining confidence';
          } else {
            recommendation = 'STRONG SELL';
            recommendationReason = 'Low probability';
          }
          
          return {
            ...event,
            tickers: tickersWithPrices.filter(Boolean),
            history: history.map(h => ({
              timestamp: h.timestamp,
              probability: h.probability,
              value: h.probability,
            })),
            recommendation,
            recommendationReason,
          };
        })
      );

      res.json(enrichedEvents);
    } catch (error) {
      console.error("Error fetching preview signals:", error);
      res.status(500).json({ message: "Failed to fetch preview signals" });
    }
  });

  // Auth routes
  app.post('/api/auth/register', async (req: any, res) => {
    try {
      const validatedData = registerUserSchema.parse(req.body) as RegisterUser;
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      // Hash password and create user
      const passwordHash = await hashPassword(validatedData.password);
      const user = await storage.createUser({
        email: validatedData.email,
        passwordHash,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        subscriptionTier: 'free',
      });

      // Create session
      req.session.userId = user.id;
      
      // Return user without password hash
      const { passwordHash: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      console.error("Registration error:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.errors[0].message });
      }
      res.status(500).json({ message: "Registration failed" });
    }
  });

  app.post('/api/auth/login', async (req: any, res) => {
    try {
      const validatedData = loginUserSchema.parse(req.body) as LoginUser;
      
      // Find user by email
      const user = await storage.getUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Verify password
      const isValid = await comparePassword(validatedData.password, user.passwordHash);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Create session
      req.session.userId = user.id;
      
      // Return user without password hash
      const { passwordHash: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      console.error("Login error:", error);
      if (error.name === 'ZodError') {
        return res.status(400).json({ message: error.errors[0].message });
      }
      res.status(500).json({ message: "Login failed" });
    }
  });

  app.post('/api/auth/logout', async (req: any, res) => {
    req.session.destroy((err: any) => {
      if (err) {
        console.error("Logout error:", err);
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get('/api/auth/user', async (req: any, res) => {
    try {
      if (!req.session.userId) {
        return res.json(null);
      }
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.json(null);
      }
      // Return user without password hash
      const { passwordHash: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Stripe subscription routes
  app.post('/api/get-or-create-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const user = await storage.getUser(userId);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // If user already has active subscription, return existing
      if (user.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
        
        if (subscription.latest_invoice && typeof subscription.latest_invoice !== 'string') {
          const invoice = subscription.latest_invoice;
          if (invoice.payment_intent && typeof invoice.payment_intent !== 'string') {
            return res.json({
              subscriptionId: subscription.id,
              clientSecret: invoice.payment_intent.client_secret,
            });
          }
        }
      }

      // Create new Stripe customer if needed
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email || undefined,
          metadata: { userId: user.id },
        });
        customerId = customer.id;
        
        await storage.updateUser(user.id, {
          stripeCustomerId: customerId,
        });
      }

      // Create subscription
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: process.env.STRIPE_PRICE_ID || 'price_1234' }], // Replace with actual price ID
        payment_behavior: 'default_incomplete',
        payment_settings: { save_default_payment_method: 'on_subscription' },
        expand: ['latest_invoice.payment_intent'],
      });

      // Update user with subscription ID
      await storage.updateUser(user.id, {
        stripeSubscriptionId: subscription.id,
        subscriptionTier: 'pro',
        subscriptionStatus: 'active',
      });

      const invoice = subscription.latest_invoice as any;
      res.json({
        subscriptionId: subscription.id,
        clientSecret: invoice.payment_intent.client_secret,
      });
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      res.status(500).json({ message: "Error creating subscription: " + error.message });
    }
  });

  // Stripe webhook for subscription updates
  app.post('/api/stripe-webhook', async (req, res) => {
    const sig = req.headers['stripe-signature'];
    
    try {
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig!,
        process.env.STRIPE_WEBHOOK_SECRET!
      );

      if (event.type === 'customer.subscription.updated' || event.type === 'customer.subscription.deleted') {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        
        // Find user by Stripe customer ID
        const users = await storage.getEvents(); // Need to add query by stripeCustomerId
        // Update user subscription status
        // ... implementation
      }

      res.json({ received: true });
    } catch (error: any) {
      console.error("Webhook error:", error);
      res.status(400).send(`Webhook Error: ${error.message}`);
    }
  });

  // Market detail route (public, no auth required for SEO)
  app.get('/api/markets/:id', async (req, res) => {
    try {
      const { id } = req.params;
      
      // Try to find in database first (seed data)
      let event = await storage.getEvent(id);
      let isLiveEvent = false;
      
      // If not in database, try to fetch from Polymarket API
      if (!event) {
        try {
          const polymarketResponse = await fetch(`https://gamma-api.polymarket.com/events/${id}`);
          if (polymarketResponse.ok) {
            const polymarketEvent = await polymarketResponse.json();
            const { mapPolymarketToEvent } = await import('./services/polymarket');
            event = mapPolymarketToEvent(polymarketEvent);
            isLiveEvent = true;
          }
        } catch (error) {
          console.error('Error fetching from Polymarket:', error);
        }
      }
      
      if (!event) {
        return res.status(404).json({ message: 'Market not found' });
      }
      
      // Get tickers and history (only for database events)
      const mappings = isLiveEvent ? [] : await storage.getEventMappings(event.id);
      const history = isLiveEvent ? [] : await storage.getEventHistory(event.id);
      
      // Fetch current prices for tickers
      const tickersWithPrices = await Promise.all(
        mappings.map(async (m) => {
          if (!m.ticker) return null;
          const currentPrice = await fetchStockPrice(m.ticker.symbol);
          return {
            ...m.ticker,
            currentPrice,
          };
        })
      );
      
      const tickers = tickersWithPrices.filter(Boolean);
      
      // Generate stock recommendation based on probability
      let recommendation = 'HOLD';
      let recommendationReason = '';
      
      if (event.probability >= 75) {
        recommendation = 'STRONG BUY';
        recommendationReason = 'High confidence signal';
      } else if (event.probability >= 60) {
        recommendation = 'BUY';
        recommendationReason = 'Favorable probability';
      } else if (event.probability >= 45) {
        recommendation = 'HOLD';
        recommendationReason = 'Neutral signal';
      } else if (event.probability >= 30) {
        recommendation = 'SELL';
        recommendationReason = 'Declining confidence';
      } else {
        recommendation = 'STRONG SELL';
        recommendationReason = 'Low probability';
      }
      
      // Generate AI crypto insights
      const { generateCryptoInsights } = await import('./services/ai');
      const cryptoInsights = await generateCryptoInsights(event, tickers);
      
      // For live events, generate mock history data based on current probability
      const historyData = isLiveEvent ? [
        { time: 0, value: event.probability - 5, timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), probability: event.probability - 5 },
        { time: 1, value: event.probability - 3, timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), probability: event.probability - 3 },
        { time: 2, value: event.probability - 1, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), probability: event.probability - 1 },
        { time: 3, value: event.probability, timestamp: new Date(), probability: event.probability },
      ] : history.map(h => ({
        timestamp: h.timestamp,
        probability: h.probability,
        value: h.probability,
      }));
      
      res.json({
        ...event,
        tickers,
        history: historyData,
        recommendation,
        recommendationReason,
        cryptoInsights,
      });
    } catch (error) {
      console.error("Error fetching market details:", error);
      res.status(500).json({ message: "Failed to fetch market details" });
    }
  });

  // Live data endpoint - fetches real-time markets from Kalshi and Polymarket
  app.get('/api/signals/live', isAuthenticated, async (req: any, res) => {
    try {
      const category = req.query.category as string | undefined;
      
      // Fetch real-time data from both APIs
      const { fetchAllPredictionEvents, filterEventsByCategory } = await import('./services/predictions');
      let liveEvents = await fetchAllPredictionEvents();
      
      // Filter by category if provided
      if (category && category !== 'all') {
        liveEvents = filterEventsByCategory(liveEvents, category);
      }
      
      // Map to enriched format with recommendations
      const enrichedEvents = liveEvents.map((event) => {
        // Generate stock recommendation based on probability
        let recommendation = 'HOLD';
        let recommendationReason = '';
        
        if (event.probability >= 75) {
          recommendation = 'STRONG BUY';
          recommendationReason = 'High confidence signal';
        } else if (event.probability >= 60) {
          recommendation = 'BUY';
          recommendationReason = 'Favorable probability';
        } else if (event.probability >= 45) {
          recommendation = 'HOLD';
          recommendationReason = 'Neutral signal';
        } else if (event.probability >= 30) {
          recommendation = 'SELL';
          recommendationReason = 'Declining confidence';
        } else {
          recommendation = 'STRONG SELL';
          recommendationReason = 'Low probability';
        }
        
        // Generate mock chart data based on current probability
        const history = [
          { time: 0, value: event.probability - 5, timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), probability: event.probability - 5 },
          { time: 1, value: event.probability - 3, timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), probability: event.probability - 3 },
          { time: 2, value: event.probability - 1, timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), probability: event.probability - 1 },
          { time: 3, value: event.probability, timestamp: new Date(), probability: event.probability },
        ];
        
        return {
          id: event.externalId,
          title: event.title,
          description: event.description,
          category: event.category,
          source: event.source,
          externalId: event.externalId,
          probability: event.probability,
          endDate: event.endDate,
          isActive: event.isActive,
          tickers: [], // TODO: Auto-map tickers based on event content
          history,
          recommendation,
          recommendationReason,
        };
      });
      
      res.json(enrichedEvents);
    } catch (error) {
      console.error("Error fetching live signals:", error);
      res.status(500).json({ message: "Failed to fetch live signals" });
    }
  });

  // Signal/Event routes (database-backed)
  app.get('/api/signals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const user = await storage.getUser(userId);
      const category = req.query.category as string | undefined;
      const events = await storage.getEvents(category);
      
      // Get unique events by externalId
      const uniqueEvents = events.reduce((acc, event) => {
        if (!acc.some(e => e.externalId === event.externalId)) {
          acc.push(event);
        }
        return acc;
      }, [] as typeof events);
      
      // Show all events (tier enforcement removed for now)
      const limitedEvents = uniqueEvents;
      
      // Enrich with tickers, history, and recommendations
      const enrichedEvents = await Promise.all(
        limitedEvents.map(async (event) => {
          const mappings = await storage.getEventMappings(event.id);
          const history = await storage.getEventHistory(event.id);
          
          // Fetch current prices for tickers
          const tickersWithPrices = await Promise.all(
            mappings.map(async (m) => {
              if (!m.ticker) return null;
              const currentPrice = await fetchStockPrice(m.ticker.symbol);
              return {
                ...m.ticker,
                currentPrice,
              };
            })
          );
          
          // Generate stock recommendation based on probability
          let recommendation = 'HOLD';
          let recommendationReason = '';
          
          if (event.probability >= 75) {
            recommendation = 'STRONG BUY';
            recommendationReason = 'High confidence signal';
          } else if (event.probability >= 60) {
            recommendation = 'BUY';
            recommendationReason = 'Favorable probability';
          } else if (event.probability >= 45) {
            recommendation = 'HOLD';
            recommendationReason = 'Neutral signal';
          } else if (event.probability >= 30) {
            recommendation = 'SELL';
            recommendationReason = 'Declining confidence';
          } else {
            recommendation = 'STRONG SELL';
            recommendationReason = 'Low probability';
          }
          
          return {
            ...event,
            tickers: tickersWithPrices.filter(Boolean),
            history: history.map(h => ({
              timestamp: h.timestamp,
              probability: h.probability,
              value: h.probability,
            })),
            recommendation,
            recommendationReason,
          };
        })
      );

      res.json(enrichedEvents);
    } catch (error) {
      console.error("Error fetching signals:", error);
      res.status(500).json({ message: "Failed to fetch signals" });
    }
  });

  app.get('/api/signals/:id', isAuthenticated, async (req: any, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      if (!event) {
        return res.status(404).json({ message: "Signal not found" });
      }

      const mappings = await storage.getEventMappings(event.id);
      const history = await storage.getEventHistory(event.id);

      res.json({
        ...event,
        tickers: mappings.map(m => m.ticker),
        history,
      });
    } catch (error) {
      console.error("Error fetching signal:", error);
      res.status(500).json({ message: "Failed to fetch signal" });
    }
  });

  // User signals (watchlist)
  app.get('/api/user-signals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const signals = await storage.getUserSignals(userId);
      res.json(signals);
    } catch (error) {
      console.error("Error fetching user signals:", error);
      res.status(500).json({ message: "Failed to fetch user signals" });
    }
  });

  app.post('/api/user-signals', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const { eventId } = req.body;
      
      const signal = await storage.createUserSignal({ userId, eventId });
      res.json(signal);
    } catch (error) {
      console.error("Error creating user signal:", error);
      res.status(500).json({ message: "Failed to create user signal" });
    }
  });

  app.delete('/api/user-signals/:eventId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      await storage.deleteUserSignal(userId, req.params.eventId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting user signal:", error);
      res.status(500).json({ message: "Failed to delete user signal" });
    }
  });

  // Affiliate click tracking
  app.post('/api/affiliate-click', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const { eventId, broker } = req.body;
      
      const click = await storage.createAffiliateClick({
        userId,
        eventId,
        broker,
        utmSource: 'predictiq',
        utmMedium: 'signal',
        utmCampaign: eventId,
      });
      
      res.json(click);
    } catch (error) {
      console.error("Error tracking affiliate click:", error);
      res.status(500).json({ message: "Failed to track click" });
    }
  });

  // Alert preferences
  app.get('/api/alert-preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const prefs = await storage.getAlertPreference(userId);
      res.json(prefs || {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: false,
        probabilityThreshold: 10,
        quietHoursStart: 22,
        quietHoursEnd: 7,
      });
    } catch (error) {
      console.error("Error fetching alert preferences:", error);
      res.status(500).json({ message: "Failed to fetch preferences" });
    }
  });

  app.post('/api/alert-preferences', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.session.userId;
      const prefs = await storage.upsertAlertPreference(userId, req.body);
      res.json(prefs);
    } catch (error) {
      console.error("Error updating alert preferences:", error);
      res.status(500).json({ message: "Failed to update preferences" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
