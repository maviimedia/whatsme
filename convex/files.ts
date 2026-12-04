import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    return await ctx.storage.generateUploadUrl();
  },
});

export const remove = mutation({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const mine = await ctx.db
      .query("templates")
      .withIndex("by_user", (q) => q.eq("userId", identity.subject))
      .collect();
    const referenced = mine.some((t) =>
      t.attachments.some((a) => a.storageId === args.storageId)
    );
    if (!referenced) {
      await ctx.storage.delete(args.storageId);
    }
  },
});

export const getUrl = query({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});
