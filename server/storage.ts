import { 
  type User, type InsertUser,
  type Recipe, type InsertRecipe,
  type Resource, type InsertResource,
  users, recipes, resources
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, sql, inArray, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Recipes
  getRecipes(filters?: RecipeFilters): Promise<Recipe[]>;
  getRecipeById(id: string): Promise<Recipe | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  createRecipeWithId(recipe: InsertRecipe & { id: string }): Promise<Recipe>;
  clearRecipes(): Promise<void>;
  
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
  condition?: string[];  // Filter by health conditions (e.g., "diabetes", "high-blood-pressure")
}

export interface ResourceFilters {
  search?: string;
  type?: string[];
  city?: string;
}

// Validate and sanitize array filter values
function sanitizeArrayFilter(values: string[] | undefined): string[] {
  if (!values || values.length === 0) return [];
  // Allow only alphanumeric, hyphens, and underscores
  const sanitized = values
    .map(v => v.trim().toLowerCase())
    .filter(v => /^[a-z0-9-_]+$/.test(v));
  return sanitized;
}

// Validate search string
function sanitizeSearch(search: string | undefined): string | undefined {
  if (!search) return undefined;
  // Basic sanitization - remove special chars that could cause issues
  return search.trim().slice(0, 100);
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
    const conditions: any[] = [];
    
    const search = sanitizeSearch(filters?.search);
    const mealType = sanitizeArrayFilter(filters?.mealType);
    const budgetLevel = sanitizeArrayFilter(filters?.budgetLevel);
    const dietary = sanitizeArrayFilter(filters?.dietary);
    const cookingStyle = sanitizeArrayFilter(filters?.cookingStyle);
    const nutrition = sanitizeArrayFilter(filters?.nutrition);
    const condition = sanitizeArrayFilter(filters?.condition);
    
    if (search) {
      conditions.push(
        or(
          ilike(recipes.title, `%${search}%`),
          ilike(recipes.tags, `%${search}%`)
        )
      );
    }
    
    if (mealType.length > 0) {
      conditions.push(inArray(recipes.mealType, mealType));
    }
    
    if (budgetLevel.length > 0) {
      conditions.push(inArray(recipes.budgetLevel, budgetLevel));
    }
    
    if (dietary.length > 0) {
      // Use parameterized query for array overlap
      // Build OR conditions for each dietary filter
      const dietaryConditions = dietary.map(d => 
        sql`${d} = ANY(${recipes.dietaryTags})`
      );
      conditions.push(or(...dietaryConditions));
    }
    
    if (cookingStyle.length > 0) {
      // Check timeCategory or tags array
      const styleConditions = [
        inArray(recipes.timeCategory, cookingStyle),
        ...cookingStyle.map(s => sql`${s} = ANY(${recipes.tags})`)
      ];
      conditions.push(or(...styleConditions));
    }
    
    if (nutrition.length > 0) {
      // Check tags array for nutrition filters
      const nutritionConditions = nutrition.map(n => 
        sql`${n} = ANY(${recipes.tags})`
      );
      conditions.push(or(...nutritionConditions));
    }
    
    if (condition.length > 0) {
      // Filter by health conditions (e.g., diabetes, high-blood-pressure)
      const conditionConditions = condition.map(c => 
        sql`${c} = ANY(${recipes.conditions})`
      );
      conditions.push(or(...conditionConditions));
    }
    
    if (conditions.length > 0) {
      return db.select().from(recipes).where(and(...conditions));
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

  async createRecipeWithId(recipe: InsertRecipe & { id: string }): Promise<Recipe> {
    // Upsert: insert new recipe or update if it already exists
    const [newRecipe] = await db.insert(recipes)
      .values(recipe)
      .onConflictDoUpdate({
        target: recipes.id,
        set: {
          title: recipe.title,
          shortDescription: recipe.shortDescription,
          image: recipe.image,
          prepTime: recipe.prepTime,
          cookTime: recipe.cookTime,
          totalTime: recipe.totalTime,
          servings: recipe.servings,
          baseServings: recipe.baseServings,
          tags: recipe.tags,
          mealType: recipe.mealType,
          budgetLevel: recipe.budgetLevel,
          dietaryTags: recipe.dietaryTags,
          timeCategory: recipe.timeCategory,
          isAntiInflammatory: recipe.isAntiInflammatory,
          conditions: recipe.conditions,
          ingredients: recipe.ingredients,
          ingredientsStructured: recipe.ingredientsStructured,
          instructions: recipe.instructions,
          equipment: recipe.equipment,
          benefits: recipe.benefits,
          antiInflammatoryBenefits: recipe.antiInflammatoryBenefits,
          tips: recipe.tips,
        }
      })
      .returning();
    return newRecipe;
  }

  async clearRecipes(): Promise<void> {
    await db.delete(recipes);
  }

  // Resources
  async getResources(filters?: ResourceFilters): Promise<Resource[]> {
    const conditions: any[] = [];
    
    const search = sanitizeSearch(filters?.search);
    const type = sanitizeArrayFilter(filters?.type);
    const city = sanitizeSearch(filters?.city);
    
    if (search) {
      conditions.push(
        or(
          ilike(resources.name, `%${search}%`),
          ilike(resources.city, `%${search}%`)
        )
      );
    }
    
    if (type.length > 0) {
      conditions.push(inArray(resources.type, type));
    }
    
    if (city) {
      conditions.push(ilike(resources.city, `%${city}%`));
    }
    
    if (conditions.length > 0) {
      return db.select().from(resources).where(and(...conditions));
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
