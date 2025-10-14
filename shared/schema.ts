import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  real,
  unique,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table - Required for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table - Independent email/password authentication + Stripe subscription
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").notNull().unique(),
  passwordHash: varchar("password_hash").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  // Stripe fields
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  subscriptionTier: varchar("subscription_tier").default('free'), // 'free' or 'pro'
  subscriptionStatus: varchar("subscription_status"), // 'active', 'canceled', 'past_due'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const registerUserSchema = insertUserSchema.extend({
  password: z.string().min(8, "Password must be at least 8 characters"),
}).omit({ passwordHash: true });

export const loginUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type RegisterUser = z.infer<typeof registerUserSchema>;
export type LoginUser = z.infer<typeof loginUserSchema>;

// Prediction market events from Polymarket/Kalshi
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  category: varchar("category").notNull(), // 'macro', 'crypto', 'politics', 'tech', 'energy'
  source: varchar("source").notNull(), // 'polymarket' or 'kalshi'
  externalId: varchar("external_id").notNull(),
  probability: real("probability").notNull(), // 0-100
  previousProbability: real("previous_probability"),
  endDate: timestamp("end_date"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;

// Stock/ETF tickers
export const tickers = pgTable("tickers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  symbol: varchar("symbol").notNull().unique(),
  name: text("name").notNull(),
  currentPrice: real("current_price"),
  previousPrice: real("previous_price"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertTickerSchema = createInsertSchema(tickers).omit({
  id: true,
  updatedAt: true,
});

export type InsertTicker = z.infer<typeof insertTickerSchema>;
export type Ticker = typeof tickers.$inferSelect;

// Event to Ticker mappings (manual curation initially)
export const eventTickerMappings = pgTable("event_ticker_mappings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull().references(() => events.id, { onDelete: 'cascade' }),
  tickerId: varchar("ticker_id").notNull().references(() => tickers.id, { onDelete: 'cascade' }),
  relevanceScore: real("relevance_score").default(1.0), // 0-1, for future ranking
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  unique().on(table.eventId, table.tickerId),
]);

export const insertEventTickerMappingSchema = createInsertSchema(eventTickerMappings).omit({
  id: true,
  createdAt: true,
});

export type InsertEventTickerMapping = z.infer<typeof insertEventTickerMappingSchema>;
export type EventTickerMapping = typeof eventTickerMappings.$inferSelect;

// User's watched signals
export const userSignals = pgTable("user_signals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  eventId: varchar("event_id").notNull().references(() => events.id, { onDelete: 'cascade' }),
  isPinned: boolean("is_pinned").default(false),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => [
  unique().on(table.userId, table.eventId),
]);

export const insertUserSignalSchema = createInsertSchema(userSignals).omit({
  id: true,
  createdAt: true,
});

export type InsertUserSignal = z.infer<typeof insertUserSignalSchema>;
export type UserSignal = typeof userSignals.$inferSelect;

// Alert preferences
export const alertPreferences = pgTable("alert_preferences", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }).unique(),
  emailEnabled: boolean("email_enabled").default(true),
  smsEnabled: boolean("sms_enabled").default(false),
  pushEnabled: boolean("push_enabled").default(false),
  probabilityThreshold: integer("probability_threshold").default(10), // Trigger alert on X% change
  quietHoursStart: integer("quiet_hours_start").default(22), // 10 PM
  quietHoursEnd: integer("quiet_hours_end").default(7), // 7 AM
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAlertPreferenceSchema = createInsertSchema(alertPreferences).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertAlertPreference = z.infer<typeof insertAlertPreferenceSchema>;
export type AlertPreference = typeof alertPreferences.$inferSelect;

// Affiliate click tracking
export const affiliateClicks = pgTable("affiliate_clicks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: 'set null' }),
  eventId: varchar("event_id").references(() => events.id, { onDelete: 'set null' }),
  broker: varchar("broker").notNull(), // 'robinhood', etc.
  utmSource: varchar("utm_source"),
  utmMedium: varchar("utm_medium"),
  utmCampaign: varchar("utm_campaign"),
  clickedAt: timestamp("clicked_at").defaultNow(),
});

export const insertAffiliateClickSchema = createInsertSchema(affiliateClicks).omit({
  id: true,
  clickedAt: true,
});

export type InsertAffiliateClick = z.infer<typeof insertAffiliateClickSchema>;
export type AffiliateClick = typeof affiliateClicks.$inferSelect;

// Historical probability data for charts
export const eventHistory = pgTable("event_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  eventId: varchar("event_id").notNull().references(() => events.id, { onDelete: 'cascade' }),
  probability: real("probability").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
}, (table) => [
  index("idx_event_history_event_id").on(table.eventId),
  index("idx_event_history_timestamp").on(table.timestamp),
]);

export type EventHistory = typeof eventHistory.$inferSelect;

// Relations
export const eventsRelations = relations(events, ({ many }) => ({
  mappings: many(eventTickerMappings),
  userSignals: many(userSignals),
  history: many(eventHistory),
}));

export const tickersRelations = relations(tickers, ({ many }) => ({
  mappings: many(eventTickerMappings),
}));

export const eventTickerMappingsRelations = relations(eventTickerMappings, ({ one }) => ({
  event: one(events, {
    fields: [eventTickerMappings.eventId],
    references: [events.id],
  }),
  ticker: one(tickers, {
    fields: [eventTickerMappings.tickerId],
    references: [tickers.id],
  }),
}));

export const usersRelations = relations(users, ({ many, one }) => ({
  signals: many(userSignals),
  alertPreference: one(alertPreferences),
}));

export const userSignalsRelations = relations(userSignals, ({ one }) => ({
  user: one(users, {
    fields: [userSignals.userId],
    references: [users.id],
  }),
  event: one(events, {
    fields: [userSignals.eventId],
    references: [events.id],
  }),
}));

export const eventHistoryRelations = relations(eventHistory, ({ one }) => ({
  event: one(events, {
    fields: [eventHistory.eventId],
    references: [events.id],
  }),
}));
