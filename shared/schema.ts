import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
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

export const insertAdSchema = createInsertSchema(ads).pick({
  productLink: true,
});

export type InsertAd = z.infer<typeof insertAdSchema>;
export type Ad = typeof ads.$inferSelect;

export type GenerateAdRequest = InsertAd;
export type AdResponse = Ad;
