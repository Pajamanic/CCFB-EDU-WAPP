import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRecipeSchema, insertResourceSchema } from "@shared/schema";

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
  
  app.post("/api/seed", async (req, res) => {
    try {
      // Seed recipes
      const sampleRecipes = [
        {
          title: "Rainbow Veggie Stir-Fry",
          image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
          prepTime: "15 min",
          cookTime: "10 min",
          servings: 4,
          tags: ["vegetables", "quick", "colorful", "heart-healthy"],
          mealType: "dinner",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "vegan", "gluten-free"],
          timeCategory: "quick",
          isAntiInflammatory: true,
          ingredients: [
            "2 cups broccoli florets",
            "1 red bell pepper, sliced",
            "1 yellow bell pepper, sliced",
            "2 carrots, sliced thin",
            "1 cup snap peas",
            "3 cloves garlic, minced",
            "2 tbsp olive oil",
            "2 tbsp low-sodium soy sauce",
            "1 tbsp fresh ginger, grated"
          ],
          instructions: [
            "Cut all vegetables into bite-sized pieces.",
            "Heat olive oil in a large pan over medium-high heat.",
            "Add garlic and ginger, cook 30 seconds until fragrant.",
            "Add carrots and broccoli, stir-fry 3 minutes.",
            "Add peppers and snap peas, cook 3 more minutes.",
            "Add soy sauce and toss everything together.",
            "Serve over brown rice or quinoa."
          ],
          equipment: ["Large pan or wok", "Cutting board", "Knife"],
          benefits: "Packed with vitamins A, C, and fiber. The colorful vegetables contain antioxidants that help reduce inflammation.",
          tips: "Prep all vegetables before you start cooking - stir-frying goes fast!"
        },
        {
          title: "Creamy Oatmeal with Berries",
          image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400",
          prepTime: "5 min",
          cookTime: "10 min",
          servings: 2,
          tags: ["breakfast", "berries", "heart-healthy", "fiber"],
          mealType: "breakfast",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "gluten-free"],
          timeCategory: "quick",
          isAntiInflammatory: true,
          ingredients: [
            "1 cup old-fashioned oats",
            "2 cups water or milk",
            "1 cup mixed berries (fresh or frozen)",
            "1 tbsp honey or maple syrup",
            "1/4 tsp cinnamon",
            "Pinch of salt",
            "2 tbsp chopped walnuts (optional)"
          ],
          instructions: [
            "Bring water or milk to a boil in a pot.",
            "Add oats, reduce heat to medium-low.",
            "Cook 5-7 minutes, stirring occasionally.",
            "Add cinnamon and a pinch of salt.",
            "Top with berries, honey, and walnuts.",
            "Serve warm."
          ],
          equipment: ["Medium pot", "Measuring cups", "Spoon"],
          benefits: "Oats provide heart-healthy fiber. Berries are rich in antioxidants that fight inflammation.",
          tips: "Make extra oatmeal and refrigerate for quick breakfasts all week."
        },
        {
          title: "Simple Salmon and Greens",
          image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
          prepTime: "10 min",
          cookTime: "15 min",
          servings: 2,
          tags: ["fish", "omega-3", "protein", "heart-healthy"],
          mealType: "dinner",
          budgetLevel: "moderate",
          dietaryTags: ["gluten-free"],
          timeCategory: "quick",
          isAntiInflammatory: true,
          ingredients: [
            "2 salmon fillets (about 6 oz each)",
            "4 cups mixed leafy greens",
            "1 lemon, juiced",
            "2 tbsp olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Fresh dill or parsley"
          ],
          instructions: [
            "Pat salmon dry and season with salt and pepper.",
            "Heat 1 tbsp olive oil in a pan over medium-high heat.",
            "Place salmon skin-side up, cook 4 minutes.",
            "Flip and cook 3-4 more minutes until done.",
            "In another pan, sauté garlic in remaining oil.",
            "Add greens and cook until just wilted.",
            "Serve salmon over greens with lemon juice."
          ],
          equipment: ["Two pans", "Spatula", "Cutting board"],
          benefits: "Salmon is rich in omega-3 fatty acids, one of the best anti-inflammatory foods. Leafy greens add vitamins and minerals.",
          tips: "Look for sales on frozen salmon - it's just as nutritious and more budget-friendly."
        },
        {
          title: "Chickpea and Vegetable Soup",
          image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
          prepTime: "10 min",
          cookTime: "25 min",
          servings: 6,
          tags: ["soup", "legumes", "batch-cooking", "fiber"],
          mealType: "lunch",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "vegan", "gluten-free"],
          timeCategory: "batch-cooking",
          isAntiInflammatory: true,
          ingredients: [
            "2 cans chickpeas, drained and rinsed",
            "1 can diced tomatoes",
            "4 cups vegetable broth",
            "2 carrots, diced",
            "2 celery stalks, diced",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "1 tsp cumin",
            "1 tsp turmeric",
            "2 cups spinach"
          ],
          instructions: [
            "Heat olive oil in a large pot over medium heat.",
            "Add onion, carrots, and celery. Cook 5 minutes.",
            "Add garlic, cumin, and turmeric. Cook 1 minute.",
            "Add chickpeas, tomatoes, and broth.",
            "Bring to a boil, then reduce heat and simmer 20 minutes.",
            "Stir in spinach until wilted.",
            "Season with salt and pepper to taste."
          ],
          equipment: ["Large pot", "Cutting board", "Knife", "Can opener"],
          benefits: "Chickpeas are high in fiber and protein. Turmeric is a powerful anti-inflammatory spice.",
          tips: "This soup freezes well - make a big batch for easy meals later!"
        },
        {
          title: "Banana Nut Energy Bites",
          image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400",
          prepTime: "15 min",
          cookTime: "0 min",
          servings: 12,
          tags: ["snack", "no-cook", "portable", "fiber"],
          mealType: "snack",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "gluten-free"],
          timeCategory: "no-cook",
          isAntiInflammatory: true,
          ingredients: [
            "1 ripe banana, mashed",
            "1 cup old-fashioned oats",
            "1/4 cup peanut butter or almond butter",
            "2 tbsp honey",
            "1/4 cup chopped walnuts",
            "1 tsp cinnamon",
            "2 tbsp ground flaxseed (optional)"
          ],
          instructions: [
            "Mash banana in a large bowl.",
            "Add oats, nut butter, honey, and cinnamon.",
            "Mix in walnuts and flaxseed.",
            "Stir until well combined.",
            "Roll into 12 small balls.",
            "Refrigerate for 30 minutes to firm up.",
            "Store in fridge for up to 1 week."
          ],
          equipment: ["Large bowl", "Fork or potato masher", "Measuring cups"],
          benefits: "Walnuts provide omega-3s and healthy fats. Oats give sustained energy without sugar spikes.",
          tips: "Great for kids! Let them help roll the balls."
        },
        {
          title: "Mediterranean Quinoa Bowl",
          image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
          prepTime: "15 min",
          cookTime: "20 min",
          servings: 4,
          tags: ["grain-bowl", "mediterranean", "protein", "heart-healthy"],
          mealType: "lunch",
          budgetLevel: "moderate",
          dietaryTags: ["vegetarian", "gluten-free"],
          timeCategory: "batch-cooking",
          isAntiInflammatory: true,
          ingredients: [
            "1 cup quinoa, rinsed",
            "2 cups water",
            "1 cucumber, diced",
            "1 cup cherry tomatoes, halved",
            "1/2 red onion, diced",
            "1/2 cup kalamata olives",
            "1/4 cup feta cheese, crumbled",
            "3 tbsp olive oil",
            "2 tbsp lemon juice",
            "1 tsp dried oregano"
          ],
          instructions: [
            "Cook quinoa: bring water to boil, add quinoa, reduce heat, cover and simmer 15 minutes.",
            "Fluff quinoa with fork and let cool slightly.",
            "Chop all vegetables.",
            "Whisk together olive oil, lemon juice, and oregano for dressing.",
            "Combine quinoa with vegetables.",
            "Drizzle with dressing and top with feta and olives.",
            "Serve at room temperature or cold."
          ],
          equipment: ["Medium pot with lid", "Cutting board", "Knife", "Small bowl for dressing"],
          benefits: "Quinoa is a complete protein with all essential amino acids. Olive oil provides healthy anti-inflammatory fats.",
          tips: "Prep on Sunday for easy lunches all week."
        },
        {
          title: "Sweet Potato and Black Bean Tacos",
          image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400",
          prepTime: "15 min",
          cookTime: "25 min",
          servings: 4,
          tags: ["tacos", "legumes", "fiber", "colorful"],
          mealType: "dinner",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "vegan"],
          timeCategory: "medium",
          isAntiInflammatory: true,
          ingredients: [
            "2 medium sweet potatoes, cubed",
            "1 can black beans, drained and rinsed",
            "1 tsp cumin",
            "1 tsp chili powder",
            "2 tbsp olive oil",
            "8 corn tortillas",
            "1 avocado, sliced",
            "Fresh cilantro",
            "Lime wedges",
            "1/4 cup salsa"
          ],
          instructions: [
            "Preheat oven to 400°F.",
            "Toss sweet potato cubes with olive oil, cumin, and chili powder.",
            "Spread on baking sheet and roast 20-25 minutes until tender.",
            "Warm black beans in a small pot.",
            "Heat tortillas in a dry pan.",
            "Fill tortillas with sweet potatoes and beans.",
            "Top with avocado, cilantro, and a squeeze of lime."
          ],
          equipment: ["Baking sheet", "Small pot", "Pan for tortillas"],
          benefits: "Sweet potatoes are rich in beta-carotene and fiber. Black beans add protein and more fiber.",
          tips: "Double the sweet potatoes - they're great in salads and bowls too!"
        },
        {
          title: "Green Smoothie Bowl",
          image: "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400",
          prepTime: "5 min",
          cookTime: "0 min",
          servings: 1,
          tags: ["smoothie", "breakfast", "greens", "quick"],
          mealType: "breakfast",
          budgetLevel: "budget-friendly",
          dietaryTags: ["vegetarian", "vegan", "gluten-free"],
          timeCategory: "no-cook",
          isAntiInflammatory: true,
          ingredients: [
            "1 cup spinach",
            "1 frozen banana",
            "1/2 cup frozen mango",
            "1/2 cup unsweetened almond milk",
            "1 tbsp almond butter",
            "Toppings: sliced banana, berries, granola, chia seeds"
          ],
          instructions: [
            "Add spinach and almond milk to blender first.",
            "Blend until spinach is broken down.",
            "Add frozen banana, mango, and almond butter.",
            "Blend until thick and smooth.",
            "Pour into a bowl.",
            "Add your favorite toppings.",
            "Eat with a spoon!"
          ],
          equipment: ["Blender", "Bowl", "Spoon"],
          benefits: "Spinach provides iron and vitamins without affecting the sweet taste. Frozen fruit makes it thick and creamy without added sugar.",
          tips: "Freeze ripe bananas to always have them ready for smoothies."
        }
      ];
      
      for (const recipe of sampleRecipes) {
        await storage.createRecipe(recipe);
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
      
      res.json({ message: "Database seeded successfully", recipes: sampleRecipes.length, resources: sampleResources.length });
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ error: "Failed to seed database" });
    }
  });

  return httpServer;
}
