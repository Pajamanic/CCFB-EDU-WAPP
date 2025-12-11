import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table (keeping existing)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Recipes table
export const recipes = pgTable("recipes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  shortDescription: text("short_description"),
  image: text("image"),
  prepTime: text("prep_time").notNull(),
  cookTime: text("cook_time"),
  totalTime: text("total_time"),
  servings: integer("servings").notNull(),
  baseServings: integer("base_servings").notNull().default(4), // Reference serving size for ingredient scaling
  tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
  mealType: text("meal_type"),
  budgetLevel: text("budget_level"),
  dietaryTags: text("dietary_tags").array().default(sql`'{}'::text[]`),
  timeCategory: text("time_category"),
  isAntiInflammatory: boolean("is_anti_inflammatory").default(true),
  conditions: text("conditions").array().default(sql`'{}'::text[]`), // e.g., ["diabetes", "high-blood-pressure"]
  ingredients: text("ingredients").array().notNull().default(sql`'{}'::text[]`),
  ingredientsStructured: jsonb("ingredients_structured"), // Structured data for scaling: [{name, amount, unit, notes}]
  instructions: text("instructions").array().notNull().default(sql`'{}'::text[]`),
  equipment: text("equipment").array().default(sql`'{}'::text[]`),
  benefits: text("benefits"),
  antiInflammatoryBenefits: text("anti_inflammatory_benefits").array().default(sql`'{}'::text[]`),
  tips: text("tips"),
});

export const insertRecipeSchema = createInsertSchema(recipes).omit({
  id: true,
});

export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type Recipe = typeof recipes.$inferSelect;

// Food Resources table
export const resources = pgTable("resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // food-pantry, farmers-market, community-garden, meal-program
  address: text("address").notNull(),
  city: text("city").notNull(),
  phone: text("phone"),
  hours: text("hours"),
  description: text("description"),
  website: text("website"),
  latitude: text("latitude"),
  longitude: text("longitude"),
});

export const insertResourceSchema = createInsertSchema(resources).omit({
  id: true,
});

export type InsertResource = z.infer<typeof insertResourceSchema>;
export type Resource = typeof resources.$inferSelect;
