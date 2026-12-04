import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  templates: defineTable({
    userId: v.string(),
    name: v.string(),
    body: v.string(),
    category: v.string(),
    favorite: v.boolean(),
    attachments: v.array(
      v.object({
        storageId: v.id("_storage"),
        name: v.string(),
        type: v.string(),
        size: v.number(),
      })
    ),
    deletedAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
    shareCode: v.optional(v.string()),
  })
    .index("by_user", ["userId"])
    .index("by_share_code", ["shareCode"]),
  userMeta: defineTable({
    userId: v.string(),
    seededAt: v.number(),
  }).index("by_user", ["userId"]),
});
