import { db } from "./db";
import { ads, type Ad, type InsertAd } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getAds(): Promise<Ad[]>;
  createAd(ad: Omit<Ad, "id" | "createdAt">): Promise<Ad>;
}

export class DatabaseStorage implements IStorage {
  async getAds(): Promise<Ad[]> {
    return await db.select().from(ads).orderBy(desc(ads.createdAt));
  }

  async createAd(ad: Omit<Ad, "id" | "createdAt">): Promise<Ad> {
    const [newAd] = await db.insert(ads).values(ad).returning();
    return newAd;
  }
}

export const storage = new DatabaseStorage();
