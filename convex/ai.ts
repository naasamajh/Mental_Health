import { query, mutation } from "./_generated/server";
import { action } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import OpenAI from "openai";
import { api } from "./_generated/api";

const openai = new OpenAI({
  baseURL: process.env.CONVEX_OPENAI_BASE_URL,
  apiKey: process.env.CONVEX_OPENAI_API_KEY,
});

// AI Chat support
export const chatWithAI = action({
  args: {
    message: v.string(),
    sessionId: v.optional(v.string()),
  },
  handler: async (ctx, args): Promise<{ response: string; sessionId: string }> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Get or create session
    const sessionId = args.sessionId || `session_${Date.now()}_${userId}`;

    // Get existing conversation
    const existingChat = await ctx.runQuery(api.ai.getAIChat, { sessionId });

    const messages = existingChat?.messages || [];
    
    // Add system prompt for mental health support
    const systemPrompt = {
      role: "system" as const,
      content: `You are a compassionate AI mental health support assistant. You provide:
      - Emotional support and validation
      - Coping strategies and techniques
      - Mindfulness and breathing exercises
      - Encouragement to seek professional help when needed
      
      IMPORTANT: You are NOT a replacement for professional therapy. Always encourage users to seek professional help for serious concerns. If someone expresses suicidal thoughts or self-harm, immediately encourage them to contact crisis services.
      
      Be warm, empathetic, and supportive. Keep responses concise but meaningful.`,
    };

    // Prepare conversation history
    const conversationMessages = [
      systemPrompt,
      ...messages.map((m: any) => ({
        role: m.role,
        content: m.content,
      })),
      {
        role: "user" as const,
        content: args.message,
      },
    ];

    // Get AI response
    const response = await openai.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: conversationMessages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const aiResponse = response.choices[0].message.content || "I'm here to help. Could you tell me more about what's on your mind?";

    // Update conversation
    const updatedMessages = [
      ...messages,
      {
        role: "user" as const,
        content: args.message,
        timestamp: Date.now(),
      },
      {
        role: "assistant" as const,
        content: aiResponse,
        timestamp: Date.now(),
      },
    ];

    // Save conversation
    await ctx.runMutation(api.ai.saveAIChat, {
      sessionId,
      messages: updatedMessages,
    });

    return {
      response: aiResponse,
      sessionId,
    };
  },
});

// Get AI chat history
export const getAIChat = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    return await ctx.db
      .query("aiChats")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .filter((q) => q.eq(q.field("userId"), userId))
      .unique();
  },
});

// Save AI chat
export const saveAIChat = mutation({
  args: {
    sessionId: v.string(),
    messages: v.array(v.object({
      role: v.union(v.literal("user"), v.literal("assistant")),
      content: v.string(),
      timestamp: v.number(),
    })),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const existingChat = await ctx.db
      .query("aiChats")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .filter((q) => q.eq(q.field("userId"), userId))
      .unique();

    if (existingChat) {
      return await ctx.db.patch(existingChat._id, {
        messages: args.messages,
      });
    } else {
      return await ctx.db.insert("aiChats", {
        userId,
        sessionId: args.sessionId,
        messages: args.messages,
        isActive: true,
      });
    }
  },
});

// Get user's AI chat sessions
export const getUserAIChats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    return await ctx.db
      .query("aiChats")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});
