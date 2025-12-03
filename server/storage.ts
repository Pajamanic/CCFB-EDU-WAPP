import { 
  type User, type InsertUser,
  type Recipe, type InsertRecipe,
  type Resource, type InsertResource,
  users, recipes, resources
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Recipes
  getRecipes(filters?: RecipeFilters): Promise<Recipe[]>;
  getRecipeById(id: string): Promise<Recipe | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  
  // Resources
  getResources(filters?: ResourceFilters): Promise<Resource[]>;
  getResourceById(id: string): Promise<Resource | undefined>;
  createResource(resource: InsertResource): Promise<Resource>;
}

export interface RecipeFilters {
  search?: string;
  mealType?: string[];
  budgetLevel?: string[];
  dietary?: string[];
  cookingStyle?: string[];
  nutrition?: string[];
}

export interface ResourceFilters {
  search?: string;
  type?: string[];
  city?: string;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Recipes
  async getRecipes(filters?: RecipeFilters): Promise<Recipe[]> {
    let query = db.select().from(recipes);
    
    // Build conditions array
    const conditions: any[] = [];
    
    if (filters?.search) {
      conditions.push(
        or(
          ilike(recipes.title, `%${filters.search}%`),
          sql`${filters.search} = ANY(${recipes.tags})`
        )
      );
    }
    
    if (filters?.mealType && filters.mealType.length > 0) {
      conditions.push(
        sql`${recipes.mealType} = ANY(${filters.mealType})`
      );
    }
    
    if (filters?.budgetLevel && filters.budgetLevel.length > 0) {
      conditions.push(
        sql`${recipes.budgetLevel} = ANY(${filters.budgetLevel})`
      );
    }
    
    if (filters?.dietary && filters.dietary.length > 0) {
      conditions.push(
        sql`${recipes.dietaryTags} && ${filters.dietary}`
      );
    }
    
    if (filters?.cookingStyle && filters.cookingStyle.length > 0) {
      conditions.push(
        or(
          sql`${recipes.timeCategory} = ANY(${filters.cookingStyle})`,
          sql`${recipes.tags} && ${filters.cookingStyle}`
        )
      );
    }
    
    if (filters?.nutrition && filters.nutrition.length > 0) {
      conditions.push(
        sql`${recipes.tags} && ${filters.nutrition}`
      );
    }
    
    if (conditions.length > 0) {
      // Combine all conditions with AND
      const combinedCondition = conditions.reduce((acc, cond) => 
        acc ? sql`${acc} AND ${cond}` : cond
      );
      return db.select().from(recipes).where(combinedCondition);
    }
    
    return db.select().from(recipes);
  }

  async getRecipeById(id: string): Promise<Recipe | undefined> {
    const [recipe] = await db.select().from(recipes).where(eq(recipes.id, id));
    return recipe;
  }

  async createRecipe(recipe: InsertRecipe): Promise<Recipe> {
    const [newRecipe] = await db.insert(recipes).values(recipe).returning();
    return newRecipe;
  }

  // Resources
  async getResources(filters?: ResourceFilters): Promise<Resource[]> {
    const conditions: any[] = [];
    
    if (filters?.search) {
      conditions.push(
        or(
          ilike(resources.name, `%${filters.search}%`),
          ilike(resources.city, `%${filters.search}%`)
        )
      );
    }
    
    if (filters?.type && filters.type.length > 0) {
      conditions.push(
        sql`${resources.type} = ANY(${filters.type})`
      );
    }
    
    if (filters?.city) {
      conditions.push(ilike(resources.city, `%${filters.city}%`));
    }
    
    if (conditions.length > 0) {
      const combinedCondition = conditions.reduce((acc, cond) => 
        acc ? sql`${acc} AND ${cond}` : cond
      );
      return db.select().from(resources).where(combinedCondition);
    }
    
    return db.select().from(resources);
  }

  async getResourceById(id: string): Promise<Resource | undefined> {
    const [resource] = await db.select().from(resources).where(eq(resources.id, id));
    return resource;
  }

  async createResource(resource: InsertResource): Promise<Resource> {
    const [newResource] = await db.insert(resources).values(resource).returning();
    return newResource;
  }
}

export const storage = new DatabaseStorage();
