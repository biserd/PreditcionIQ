import {
  users,
  events,
  tickers,
  eventTickerMappings,
  userSignals,
  alertPreferences,
  affiliateClicks,
  eventHistory,
  type User,
  type UpsertUser,
  type Event,
  type InsertEvent,
  type Ticker,
  type InsertTicker,
  type EventTickerMapping,
  type InsertEventTickerMapping,
  type UserSignal,
  type InsertUserSignal,
  type AlertPreference,
  type InsertAlertPreference,
  type AffiliateClick,
  type InsertAffiliateClick,
  type EventHistory,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, gte } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Event operations
  getEvents(category?: string): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  
  // Ticker operations
  getTicker(symbol: string): Promise<Ticker | undefined>;
  createTicker(ticker: InsertTicker): Promise<Ticker>;
  updateTickerPrice(symbol: string, price: number): Promise<void>;
  
  // Event-Ticker mappings
  getEventMappings(eventId: string): Promise<(EventTickerMapping & { ticker: Ticker | null })[]>;
  createEventMapping(mapping: InsertEventTickerMapping): Promise<EventTickerMapping>;
  
  // User signals
  getUserSignals(userId: string): Promise<(UserSignal & { event: Event })[]>;
  createUserSignal(signal: InsertUserSignal): Promise<UserSignal>;
  deleteUserSignal(userId: string, eventId: string): Promise<void>;
  
  // Alert preferences
  getAlertPreference(userId: string): Promise<AlertPreference | undefined>;
  upsertAlertPreference(userId: string, prefs: InsertAlertPreference): Promise<AlertPreference>;
  
  // Affiliate tracking
  createAffiliateClick(click: InsertAffiliateClick): Promise<AffiliateClick>;
  
  // Event history
  getEventHistory(eventId: string, since?: Date): Promise<EventHistory[]>;
  createEventHistory(eventId: string, probability: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async updateUser(id: string, userData: Partial<UpsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...userData, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Event operations
  async getEvents(category?: string): Promise<Event[]> {
    if (category) {
      return await db.select().from(events)
        .where(and(eq(events.category, category), eq(events.isActive, true)))
        .orderBy(desc(events.probability));
    }
    return await db.select().from(events)
      .where(eq(events.isActive, true))
      .orderBy(desc(events.probability));
  }

  async getEvent(id: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(eventData: InsertEvent): Promise<Event> {
    const [event] = await db.insert(events).values(eventData).returning();
    return event;
  }

  async updateEvent(id: string, eventData: Partial<InsertEvent>): Promise<Event | undefined> {
    const [event] = await db
      .update(events)
      .set({ ...eventData, updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();
    return event;
  }

  // Ticker operations
  async getTicker(symbol: string): Promise<Ticker | undefined> {
    const [ticker] = await db.select().from(tickers).where(eq(tickers.symbol, symbol));
    return ticker;
  }

  async createTicker(tickerData: InsertTicker): Promise<Ticker> {
    const [ticker] = await db.insert(tickers).values(tickerData).returning();
    return ticker;
  }

  async updateTickerPrice(symbol: string, price: number): Promise<void> {
    const ticker = await this.getTicker(symbol);
    if (ticker) {
      await db
        .update(tickers)
        .set({ 
          previousPrice: ticker.currentPrice,
          currentPrice: price,
          updatedAt: new Date() 
        })
        .where(eq(tickers.symbol, symbol));
    }
  }

  // Event-Ticker mappings
  async getEventMappings(eventId: string): Promise<(EventTickerMapping & { ticker: Ticker | null })[]> {
    const results = await db
      .select()
      .from(eventTickerMappings)
      .leftJoin(tickers, eq(eventTickerMappings.tickerId, tickers.id))
      .where(eq(eventTickerMappings.eventId, eventId));
    
    // Transform joined result to expected format
    return results.map(row => ({
      ...row.event_ticker_mappings,
      ticker: row.tickers,
    }));
  }

  async createEventMapping(mappingData: InsertEventTickerMapping): Promise<EventTickerMapping> {
    const [mapping] = await db.insert(eventTickerMappings).values(mappingData).returning();
    return mapping;
  }

  // User signals
  async getUserSignals(userId: string): Promise<(UserSignal & { event: Event })[]> {
    return await db
      .select()
      .from(userSignals)
      .leftJoin(events, eq(userSignals.eventId, events.id))
      .where(eq(userSignals.userId, userId)) as any;
  }

  async createUserSignal(signalData: InsertUserSignal): Promise<UserSignal> {
    const [signal] = await db.insert(userSignals).values(signalData).returning();
    return signal;
  }

  async deleteUserSignal(userId: string, eventId: string): Promise<void> {
    await db.delete(userSignals)
      .where(and(eq(userSignals.userId, userId), eq(userSignals.eventId, eventId)));
  }

  // Alert preferences
  async getAlertPreference(userId: string): Promise<AlertPreference | undefined> {
    const [pref] = await db.select().from(alertPreferences).where(eq(alertPreferences.userId, userId));
    return pref;
  }

  async upsertAlertPreference(userId: string, prefsData: InsertAlertPreference): Promise<AlertPreference> {
    const [pref] = await db
      .insert(alertPreferences)
      .values({ ...prefsData, userId })
      .onConflictDoUpdate({
        target: alertPreferences.userId,
        set: {
          ...prefsData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return pref;
  }

  // Affiliate tracking
  async createAffiliateClick(clickData: InsertAffiliateClick): Promise<AffiliateClick> {
    const [click] = await db.insert(affiliateClicks).values(clickData).returning();
    return click;
  }

  // Event history
  async getEventHistory(eventId: string, since?: Date): Promise<EventHistory[]> {
    const query = db.select().from(eventHistory)
      .where(eq(eventHistory.eventId, eventId))
      .orderBy(desc(eventHistory.timestamp));
    
    if (since) {
      return await query.where(gte(eventHistory.timestamp, since));
    }
    
    return await query.limit(24); // Last 24 data points
  }

  async createEventHistory(eventId: string, probability: number): Promise<void> {
    await db.insert(eventHistory).values({ eventId, probability });
  }
}

export const storage = new DatabaseStorage();
