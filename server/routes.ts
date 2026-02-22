import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.ads.list.path, async (req, res) => {
    try {
      const allAds = await storage.getAds();
      res.status(200).json(allAds);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch ads" });
    }
  });

  app.get("/api/user", async (req, res) => {
    const username = "default_user"; // Simple demo user
    let user = await storage.getUser(username);
    if (!user) {
      user = await storage.createUser({ username, plan: "free" });
    }
    res.json(user);
  });

  app.post("/api/upgrade", async (req, res) => {
    const { plan } = req.body;
    const username = "default_user";
    const user = await storage.getUser(username);
    if (!user) return res.status(404).json({ message: "User not found" });
    
    const updatedUser = await storage.updateUserPlan(user.id, plan);
    res.json(updatedUser);
  });

  app.post(api.ads.generate.path, async (req, res) => {
    try {
      const username = "default_user";
      let user = await storage.getUser(username);
      if (!user) {
        user = await storage.createUser({ username, plan: "free" });
      }

      // Plan limits
      const limits: Record<string, number> = { free: 3, pro: 50, enterprise: 1000 };
      if (user.generationsCount >= limits[user.plan]) {
        return res.status(403).json({ 
          message: `Generation limit reached for ${user.plan} plan. Please upgrade to continue.`,
          limitReached: true
        });
      }

      const input = api.ads.generate.input.parse(req.body);
      
      const PLATFORMS = ["Instagram", "Facebook", "YouTube Shorts", "Pinterest", "Snapchat"];

      const systemPrompt = `You are an expert affiliate marketer AI.
You create high-converting ads for each platform.
Output clean JSON only with keys: "instagram", "facebook", "youtube", "pinterest", "snapchat".
Each value should include a headline, description/script, and hashtags where applicable.`;

      const userPrompt = `Product Link: ${input.productLink}

Generate promotional ad content for these platforms: ${PLATFORMS.join(", ")}.
Each platform ad must have:
- A compelling headline
- Engaging description or script
- Relevant hashtags (where applicable)

Format as a JSON object with keys exactly: "instagram", "facebook", "youtube", "pinterest", "snapchat".`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("No content generated");
      }

      const generatedAds = JSON.parse(content);

      const ad = await storage.createAd({
        productLink: input.productLink,
        instagram: generatedAds.instagram || "",
        facebook: generatedAds.facebook || "",
        youtube: generatedAds.youtube || "",
        pinterest: generatedAds.pinterest || "",
        snapchat: generatedAds.snapchat || "",
      });

      await storage.updateUserGenerations(user.id, user.generationsCount + 1);

      res.status(200).json(ad);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error generating ads:", err);
      res.status(500).json({ message: "Failed to generate ads" });
    }
  });

  return httpServer;
}
