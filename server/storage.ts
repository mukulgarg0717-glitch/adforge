import { db } from "./db";
import { ads, users, type Ad, type InsertAd, type User, type InsertUser } from "@shared/schema";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getAds(): Promise<Ad[]>;
  createAd(ad: Omit<Ad, "id" | "createdAt">): Promise<Ad>;
  getUser(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserGenerations(id: number, count: number): Promise<void>;
  updateUserPlan(id: number, plan: string): Promise<User>;
}

export class DatabaseStorage implements IStorage {
  async getAds(): Promise<Ad[]> {
    return await db.select().from(ads).orderBy(desc(ads.createdAt));
  }

  async createAd(ad: Omit<Ad, "id" | "createdAt">): Promise<Ad> {
    const [newAd] = await db.insert(ads).values(ad).returning();
    return newAd;
  }

  async getUser(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUserGenerations(id: number, count: number): Promise<void> {
    await db.update(users).set({ generationsCount: count }).where(eq(users.id, id));
  }

  async updateUserPlan(id: number, plan: string): Promise<User> {
    const [updatedUser] = await db.update(users).set({ plan }).where(eq(users.id, id)).returning();
    return updatedUser;
  }
}

export const storage = new DatabaseStorage();
