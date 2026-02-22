import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const ads = pgTable("ads", {
  id: serial("id").primaryKey(),
  productLink: text("product_link").notNull(),
  instagram: text("instagram").notNull(),
  facebook: text("facebook").notNull(),
  youtube: text("youtube").notNull(),
  pinterest: text("pinterest").notNull(),
  snapchat: text("snapchat").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  plan: text("plan").notNull().default("free"), // 'free', 'pro', 'enterprise'
  generationsCount: integer("generations_count").notNull().default(0),
});

export const insertAdSchema = createInsertSchema(ads).pick({
  productLink: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  generationsCount: true,
});

export type InsertAd = z.infer<typeof insertAdSchema>;
export type Ad = typeof ads.$inferSelect;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type GenerateAdRequest = InsertAd;
export type AdResponse = Ad;
