import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRecipeSchema, insertResourceSchema } from "@shared/schema";
import { recipesData, type Ingredient } from "@shared/recipesData";

/* -----------------------------------------------------------------------------
   HELPER: Format a numeric amount for display
   - Whole numbers shown without decimals (e.g., "2")
   - Values >= 1 shown with 1 decimal place (e.g., "1.5")
   - Values < 1 shown with 2 decimal places (e.g., "0.25")
   ----------------------------------------------------------------------------- */
function formatAmount(value: number): string {
  if (Number.isNaN(value)) return "";
  if (Math.abs(value - Math.round(value)) < 0.001) {
    return Math.round(value).toString();
  }
  if (value >= 1) {
    return value.toFixed(1);
  }
  return value.toFixed(2);
}

/* -----------------------------------------------------------------------------
   HELPER: Format structured ingredient to display string
   Converts { name: "broccoli", amount: 2, unit: "cups", notes: "fresh" }
   to "2 cups broccoli, fresh"
   ----------------------------------------------------------------------------- */
function formatIngredient(ingredient: Ingredient): string {
  let result = `${formatAmount(ingredient.amount)} ${ingredient.unit} ${ingredient.name}`;
  if (ingredient.notes) {
    result += `, ${ingredient.notes}`;
  }
  return result;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ============= RECIPES API =============
  
  // Get all recipes with optional filters
  app.get("/api/recipes", async (req, res) => {
    try {
      const filters = {
        search: req.query.search as string | undefined,
        mealType: req.query.mealType ? (req.query.mealType as string).split(",") : undefined,
        budgetLevel: req.query.budgetLevel ? (req.query.budgetLevel as string).split(",") : undefined,
        dietary: req.query.dietary ? (req.query.dietary as string).split(",") : undefined,
        cookingStyle: req.query.cookingStyle ? (req.query.cookingStyle as string).split(",") : undefined,
        nutrition: req.query.nutrition ? (req.query.nutrition as string).split(",") : undefined,
        condition: req.query.condition ? (req.query.condition as string).split(",") : undefined,
      };
      
      const recipes = await storage.getRecipes(filters);
      res.json(recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      res.status(500).json({ error: "Failed to fetch recipes" });
    }
  });
  
  // Get single recipe by ID
  app.get("/api/recipes/:id", async (req, res) => {
    try {
      const recipe = await storage.getRecipeById(req.params.id);
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }
      res.json(recipe);
    } catch (error) {
      console.error("Error fetching recipe:", error);
      res.status(500).json({ error: "Failed to fetch recipe" });
    }
  });
  
  // Create a new recipe (for admin seeding)
  app.post("/api/recipes", async (req, res) => {
    try {
      const validatedData = insertRecipeSchema.parse(req.body);
      const recipe = await storage.createRecipe(validatedData);
      res.status(201).json(recipe);
    } catch (error) {
      console.error("Error creating recipe:", error);
      res.status(400).json({ error: "Invalid recipe data" });
    }
  });
  
  // ============= RESOURCES API =============
  
  // Get all resources with optional filters
  app.get("/api/resources", async (req, res) => {
    try {
      const filters = {
        search: req.query.search as string | undefined,
        type: req.query.type ? (req.query.type as string).split(",") : undefined,
        city: req.query.city as string | undefined,
      };
      
      const resources = await storage.getResources(filters);
      res.json(resources);
    } catch (error) {
      console.error("Error fetching resources:", error);
      res.status(500).json({ error: "Failed to fetch resources" });
    }
  });
  
  // Get single resource by ID
  app.get("/api/resources/:id", async (req, res) => {
    try {
      const resource = await storage.getResourceById(req.params.id);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }
      res.json(resource);
    } catch (error) {
      console.error("Error fetching resource:", error);
      res.status(500).json({ error: "Failed to fetch resource" });
    }
  });
  
  // Create a new resource (for admin seeding)
  app.post("/api/resources", async (req, res) => {
    try {
      const validatedData = insertResourceSchema.parse(req.body);
      const resource = await storage.createResource(validatedData);
      res.status(201).json(resource);
    } catch (error) {
      console.error("Error creating resource:", error);
      res.status(400).json({ error: "Invalid resource data" });
    }
  });
  
  // ============= SEED DATA ENDPOINT =============
  // 
  // This endpoint seeds the database with recipes from shared/recipesData.ts
  // Non-developers can edit that file to add or update recipes.
  // After editing, run this seed endpoint to update the database.
  //
  
  app.post("/api/seed", async (req, res) => {
    try {
      /* -----------------------------------------------------------------------
         SEED RECIPES FROM DATA FILE
         
         The recipe data is imported from shared/recipesData.ts
         Each recipe is transformed to match the database schema:
         - Structured ingredients are formatted to readable strings
         - Steps become instructions
         - antiInflammatoryBenefits is stored as array
         ----------------------------------------------------------------------- */
      // Clear existing recipes to remove any that are no longer in the data file
      await storage.clearRecipes();
      
      for (const recipe of recipesData) {
        const dbRecipe = {
          id: recipe.id, // Use the ID from the data file for consistent routing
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
          isAntiInflammatory: true,
          conditions: recipe.conditions,
          ingredients: recipe.ingredients.map(formatIngredient),
          ingredientsStructured: recipe.ingredients, // Store structured data for scaling
          instructions: recipe.steps,
          equipment: recipe.equipment,
          benefits: recipe.antiInflammatoryBenefits.join(" "),
          antiInflammatoryBenefits: recipe.antiInflammatoryBenefits,
          tips: recipe.tips,
        };
        await storage.createRecipeWithId(dbRecipe);
      }
      
      // Seed resources
      const sampleResources = [
        {
          name: "Chester County Food Bank",
          type: "food-pantry",
          address: "650 Pennsylvania Dr",
          city: "Exton",
          phone: "(610) 873-6000",
          hours: "Mon-Fri: 8am-4pm",
          description: "Main distribution center for Chester County. Provides emergency food assistance and connects families with additional resources.",
          website: "https://chestercountyfoodbank.org"
        },
        {
          name: "West Chester Food Cupboard",
          type: "food-pantry",
          address: "431 W Market St",
          city: "West Chester",
          phone: "(610) 696-8558",
          hours: "Mon, Wed, Fri: 9am-12pm",
          description: "Serves residents of West Chester borough with emergency food assistance. Bring photo ID and proof of address.",
          website: ""
        },
        {
          name: "Phoenixville Area Community Services",
          type: "food-pantry",
          address: "257 Church St",
          city: "Phoenixville",
          phone: "(610) 933-1105",
          hours: "Mon-Thu: 9am-4pm, Fri: 9am-12pm",
          description: "Food pantry and emergency assistance for Phoenixville area residents.",
          website: "https://pacsphxville.org"
        },
        {
          name: "West Chester Growers Market",
          type: "farmers-market",
          address: "N Church St",
          city: "West Chester",
          phone: "",
          hours: "Saturdays: 9am-1pm (May-November)",
          description: "Fresh local produce, accepts SNAP/EBT with Double Dollars program - your benefits go twice as far on fruits and vegetables!",
          website: "https://wcgrowersmarket.com"
        },
        {
          name: "Kennett Square Farmers Market",
          type: "farmers-market",
          address: "E State St",
          city: "Kennett Square",
          phone: "",
          hours: "Fridays: 3pm-7pm (May-October)",
          description: "Local farms selling fresh produce. Participates in FMNP (Farmers Market Nutrition Program) for seniors and WIC families.",
          website: ""
        },
        {
          name: "Phoenixville Farmers Market",
          type: "farmers-market",
          address: "200 Mill St",
          city: "Phoenixville",
          phone: "",
          hours: "Saturdays: 9am-1pm (Year-round)",
          description: "Year-round farmers market with fresh produce, eggs, meat, and baked goods. SNAP accepted with matching program.",
          website: "https://phoenixvillefarmersmarket.org"
        },
        {
          name: "Coventry Community Garden",
          type: "community-garden",
          address: "Eagle Farms Rd",
          city: "Pottstown",
          phone: "(610) 326-9480",
          hours: "Open during daylight hours",
          description: "Community plots available for growing your own vegetables. Low-cost annual fee, water provided.",
          website: ""
        },
        {
          name: "West Chester Community Garden",
          type: "community-garden",
          address: "301 N Bradford Ave",
          city: "West Chester",
          phone: "",
          hours: "Open to plot holders",
          description: "Organic community garden with plots available to residents. Great way to grow healthy food affordably.",
          website: ""
        },
        {
          name: "Senior Center Hot Meals",
          type: "meal-program",
          address: "Multiple locations",
          city: "Chester County",
          phone: "(610) 344-5004",
          hours: "Mon-Fri: 11:30am-12:30pm",
          description: "Free hot lunches for adults 60+ at senior centers throughout the county. Nutritious, balanced meals served daily.",
          website: "https://chesco.org/seniors"
        },
        {
          name: "Salvation Army Coatesville",
          type: "meal-program",
          address: "101 S 1st Ave",
          city: "Coatesville",
          phone: "(610) 384-4231",
          hours: "Mon, Wed, Fri: 12pm-1pm",
          description: "Free community meals open to all. No requirements - everyone is welcome.",
          website: ""
        }
      ];
      
      for (const resource of sampleResources) {
        await storage.createResource(resource);
      }
      
      res.json({ message: "Database seeded successfully", recipes: recipesData.length, resources: sampleResources.length });
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ error: "Failed to seed database" });
    }
  });

  return httpServer;
}
