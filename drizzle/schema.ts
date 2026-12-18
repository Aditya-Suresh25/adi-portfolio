import { boolean, index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const projectCurations = pgTable("project_curations", {
  repoId: integer("repo_id").primaryKey(),
  repoName: text("repo_name").notNull(),
  featured: boolean("featured").notNull().default(false),
  featuredOrder: integer("featured_order"),
  hidden: boolean("hidden").notNull().default(false),
  summaryOverride: text("summary_override"),
  imageOverride: text("image_override"),
  category: text("category"),
  demoUrl: text("demo_url"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  updatedBy: text("updated_by").notNull(),
});

export const authRateLimits = pgTable("auth_rate_limits", {
  key: text("key").primaryKey(),
  attempts: integer("attempts").notNull().default(1),
  resetAt: timestamp("reset_at", { withTimezone: true }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [index("auth_rate_limits_reset_at_idx").on(table.resetAt)]);
