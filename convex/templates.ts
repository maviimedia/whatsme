import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
  args: { trash: v.optional(v.boolean()) },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const all = await ctx.db
      .query("templates")
      .withIndex("by_user", (q) => q.eq("userId", identity.subject))
      .order("desc")
      .collect();
    const filtered = all.filter((t) =>
      args.trash ? t.deletedAt !== undefined : t.deletedAt === undefined
    );
    return filtered.sort(
      (a, b) => (b.updatedAt ?? b._creationTime) - (a.updatedAt ?? a._creationTime)
    );
  },
});

export const create = mutation({
  args: {
    name: v.string(),
    body: v.string(),
    category: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    return await ctx.db.insert("templates", {
      userId: identity.subject,
      name: args.name,
      body: args.body,
      category: args.category,
      favorite: false,
      attachments: [],
      updatedAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("templates"),
    name: v.optional(v.string()),
    body: v.optional(v.string()),
    category: v.optional(v.string()),
    attachments: v.optional(
      v.array(
        v.object({
          storageId: v.id("_storage"),
          name: v.string(),
          type: v.string(),
          size: v.number(),
        })
      )
    ),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    const { id, ...patch } = args;
    await ctx.db.patch(id, { ...patch, updatedAt: Date.now() });
  },
});

export const toggleFavorite = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    await ctx.db.patch(args.id, { favorite: !doc.favorite });
  },
});

export const moveToTrash = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    await ctx.db.patch(args.id, { deletedAt: Date.now() });
  },
});

export const restore = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    await ctx.db.patch(args.id, { deletedAt: undefined });
  },
});

export const removeForever = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    const all = await ctx.db
      .query("templates")
      .withIndex("by_user", (q) => q.eq("userId", identity.subject))
      .collect();
    const stillUsed = new Set(
      all
        .filter((t) => t._id !== args.id)
        .flatMap((t) => t.attachments.map((a) => a.storageId))
    );
    for (const file of doc.attachments) {
      if (!stillUsed.has(file.storageId)) {
        await ctx.storage.delete(file.storageId);
      }
    }
    await ctx.db.delete(args.id);
  },
});

export const duplicate = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    return await ctx.db.insert("templates", {
      userId: identity.subject,
      name: `${doc.name} copy`,
      body: doc.body,
      category: doc.category,
      favorite: doc.favorite,
      attachments: doc.attachments,
      updatedAt: Date.now(),
    });
  },
});

export const emptyTrash = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const all = await ctx.db
      .query("templates")
      .withIndex("by_user", (q) => q.eq("userId", identity.subject))
      .collect();
    const trashed = all.filter((t) => t.deletedAt !== undefined);
    const trashedIds = new Set(trashed.map((t) => t._id));
    const stillUsed = new Set(
      all
        .filter((t) => !trashedIds.has(t._id))
        .flatMap((t) => t.attachments.map((a) => a.storageId))
    );
    for (const t of trashed) {
      for (const file of t.attachments) {
        if (!stillUsed.has(file.storageId)) {
          await ctx.storage.delete(file.storageId);
        }
      }
      await ctx.db.delete(t._id);
    }
  },
});
export const getShareCode = mutation({
  args: { id: v.id("templates") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const doc = await ctx.db.get(args.id);
    if (!doc || doc.userId !== identity.subject)
      throw new ConvexError("Template not found");
    if (doc.shareCode) return doc.shareCode;
    const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
    for (let attempt = 0; attempt < 5; attempt++) {
      let code = "";
      for (let i = 0; i < 6; i++) {
        code += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      const existing = await ctx.db
        .query("templates")
        .withIndex("by_share_code", (q) => q.eq("shareCode", code))
        .first();
      if (!existing) {
        await ctx.db.patch(args.id, { shareCode: code });
        return code;
      }
    }
    throw new ConvexError("Could not create a share link. Try again.");
  },
});

export const getSharedTemplate = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query("templates")
      .withIndex("by_share_code", (q) => q.eq("shareCode", args.code))
      .first();
    if (!doc || doc.deletedAt !== undefined) return null;
    const files: {
      name: string;
      type: string;
      size: number;
      url: string | null;
    }[] = [];
    for (const a of doc.attachments) {
      files.push({
        name: a.name,
        type: a.type,
        size: a.size,
        url: await ctx.storage.getUrl(a.storageId),
      });
    }
    return { name: doc.name, files };
  },
});

const EXAMPLE_TEMPLATES = [
  {
    name: "Payment Reminder",
    category: "Reminder",
    favorite: true,
    body: "Namaste 🙏\nThis is a gentle reminder that a payment of *Rs. 4,500* for Invoice No. 1042 is still pending.\n\nPlease complete the payment by *tomorrow* so that your service continues without any break.\n\nIf you have already paid, please ignore this message. Thank you!",
  },
  {
    name: "Order Confirmation",
    category: "Receipt",
    favorite: false,
    body: "Hello 👋\nThank you for your order!\n\nYour order *#WM-2317* has been confirmed and is being packed. It will reach you in *3 to 4 working days*.\n\nTotal amount: *Rs. 1,299* (Cash on Delivery)\n\nWe will message you again when your order is dispatched. Thank you for shopping with us! 🛍️",
  },
  {
    name: "Festive Greeting",
    category: "Greeting",
    favorite: false,
    body: "🪔 *Happy Diwali* 🪔\n\nWishing you and your family health, happiness and prosperity this Diwali.\n\nMay your home be filled with light and your year with success.\n\nWarm wishes,\n*Team Shree Collection*",
  },
  {
    name: "Weekend Offer",
    category: "Offer",
    favorite: false,
    body: "🎉 *Weekend Sale is LIVE!* 🎉\n\nGet *flat 20% OFF* on all products, only this Saturday and Sunday.\n\nUse code: *WEEKEND20*\n\nVisit our store or reply to this message to place your order. Offer valid till stock lasts — hurry! 🏃",
  },
  {
    name: "Appointment Reminder",
    category: "Reminder",
    favorite: false,
    body: "Hello,\nThis is a reminder about your appointment *tomorrow at 11:00 AM*.\n\nPlease reach 10 minutes early. If you need to reschedule, just reply to this message.\n\nSee you soon! 😊",
  },
  {
    name: "Invoice Details",
    category: "Invoice",
    favorite: false,
    body: "Hello,\nYour invoice for this month is ready.\n\nInvoice No: *INV-2026-087*\nAmount: *Rs. 12,750*\nDue date: *10 December 2026*\n\nPlease make the payment before the due date. If you have any question about this invoice, reply to this message and we will help you.",
  },
  {
    name: "Thank You for Your Order",
    category: "Support",
    favorite: false,
    body: "Thank you for your order! 🙏\n\nWe hope you loved your purchase. Your feedback means a lot to us — it helps us serve you better.\n\nPlease take a moment to *rate your experience* by replying to this message.\n\nThank you for choosing us! ❤️",
  },
];

export const seedExamples = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError("Not signed in");
    const userId = identity.subject;
    const meta = await ctx.db
      .query("userMeta")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (meta) return { seeded: false };
    const existing = await ctx.db
      .query("templates")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();
    if (!existing) {
      for (const t of [...EXAMPLE_TEMPLATES].reverse()) {
        await ctx.db.insert("templates", {
          userId,
          name: t.name,
          body: t.body,
          category: t.category,
          favorite: t.favorite,
          attachments: [],
          updatedAt: Date.now(),
        });
      }
    }
    await ctx.db.insert("userMeta", { userId, seededAt: Date.now() });
    return { seeded: !existing };
  },
});
