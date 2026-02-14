import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Log mood entry
export const logMood = mutation({
  args: {
    moodScore: v.number(),
    notes: v.optional(v.string()),
    triggers: v.optional(v.array(v.string())),
    activities: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Validate mood score (1-10)
    if (args.moodScore < 1 || args.moodScore > 10) {
      throw new Error("Mood score must be between 1 and 10");
    }

    // Check for crisis indicators
    if (args.moodScore <= 2) {
      // Create crisis alert for very low mood
      await ctx.db.insert("crisisAlerts", {
        userId,
        alertType: "self_harm",
        description: `Very low mood score: ${args.moodScore}. Notes: ${args.notes || "None"}`,
        status: "active",
        severity: "medium",
        resolved: false,
      });
    }

    return await ctx.db.insert("moodLogs", {
      userId,
      moodScore: args.moodScore,
      notes: args.notes,
      triggers: args.triggers,
      activities: args.activities,
    });
  },
});

// Get user's mood history
export const getMoodHistory = query({
  args: {
    days: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const days = args.days || 30;
    const cutoffDate = Date.now() - (days * 24 * 60 * 60 * 1000);

    return await ctx.db
      .query("moodLogs")
      .withIndex("by_user", (q) => 
        q.eq("userId", userId)
      )
      .filter((q) => q.gte(q.field("_creationTime"), cutoffDate))
      .order("desc")
      .collect();
  },
});

// Get mood statistics
export const getMoodStats = query({
  args: {
    days: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const days = args.days || 30;
    const cutoffDate = Date.now() - (days * 24 * 60 * 60 * 1000);

    const moodLogs = await ctx.db
      .query("moodLogs")
      .withIndex("by_user", (q) => 
        q.eq("userId", userId)
      )
      .filter((q) => q.gte(q.field("_creationTime"), cutoffDate))
      .collect();

    if (moodLogs.length === 0) {
      return {
        averageMood: 0,
        totalEntries: 0,
        highestMood: 0,
        lowestMood: 0,
        moodTrend: "stable",
      };
    }

    const scores = moodLogs.map(log => log.moodScore);
    const averageMood = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const highestMood = Math.max(...scores);
    const lowestMood = Math.min(...scores);

    // Calculate trend (comparing first half vs second half)
    const midpoint = Math.floor(moodLogs.length / 2);
    const firstHalf = moodLogs.slice(0, midpoint);
    const secondHalf = moodLogs.slice(midpoint);

    let moodTrend = "stable";
    if (firstHalf.length > 0 && secondHalf.length > 0) {
      const firstAvg = firstHalf.reduce((sum, log) => sum + log.moodScore, 0) / firstHalf.length;
      const secondAvg = secondHalf.reduce((sum, log) => sum + log.moodScore, 0) / secondHalf.length;
      
      if (secondAvg > firstAvg + 0.5) moodTrend = "improving";
      else if (secondAvg < firstAvg - 0.5) moodTrend = "declining";
    }

    return {
      averageMood: Math.round(averageMood * 10) / 10,
      totalEntries: moodLogs.length,
      highestMood,
      lowestMood,
      moodTrend,
    };
  },
});

// Create journal entry
export const createJournalEntry = mutation({
  args: {
    title: v.optional(v.string()),
    content: v.string(),
    mood: v.optional(v.number()),
    isPrivate: v.optional(v.boolean()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    return await ctx.db.insert("journalEntries", {
      userId,
      title: args.title,
      content: args.content,
      mood: args.mood,
      isPrivate: args.isPrivate ?? true,
      tags: args.tags,
    });
  },
});

// Get user's journal entries
export const getJournalEntries = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const limit = args.limit || 20;

    return await ctx.db
      .query("journalEntries")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .take(limit);
  },
});
