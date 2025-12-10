/* =============================================================================
   CHESTER COUNTY FOOD BANK - RECIPE DATA FILE
   
   This file contains all recipes for the Chester County Food Bank app.
   Non-developers can safely edit this file following the instructions below.
   
   ============================================================================= */

/* -----------------------------------------------------------------------------
   HOW TO ADD A NEW RECIPE
   
   1. Copy an existing recipe block (everything between { and },)
   2. Paste it at the end of the recipes array (before the final ];)
   3. Change the id to something unique (use lowercase letters and hyphens)
   4. Update all the fields with your new recipe information
   5. Make sure each ingredient has: name, amount, unit
   6. Add 2-4 anti-inflammatory benefit notes in simple language
   
   Example of a complete recipe structure:
   
   {
     id: "my-new-recipe",
     title: "My Recipe Name",
     shortDescription: "A brief 1-2 sentence description",
     image: "https://images.unsplash.com/photo-...",
     prepTime: "10 min",
     cookTime: "20 min",
     servings: 4,
     ...see full example below...
   },
   
   ----------------------------------------------------------------------------- */

/* -----------------------------------------------------------------------------
   HOW TO EDIT INGREDIENTS
   
   Each ingredient is an object with these parts:
   - name: The ingredient name (required)
   - amount: How much to use, like "2" or "1/2" (required)
   - unit: The measurement, like "cups" or "tbsp" (required)
   - notes: Extra info like "fresh or frozen" (optional)
   
   Example:
   { name: "broccoli florets", amount: "2", unit: "cups", notes: "fresh or frozen" }
   
   Common units: cups, tbsp, tsp, oz, lbs, cloves, medium, large, small
   
   ----------------------------------------------------------------------------- */

/* -----------------------------------------------------------------------------
   HOW TO EDIT ANTI-INFLAMMATORY BENEFITS
   
   The antiInflammatoryBenefits field is a list of short, simple statements.
   Write in plain language that anyone can understand.
   Aim for 2-4 benefits per recipe.
   
   Good examples:
   - "Berries help reduce swelling in your body"
   - "Olive oil has healthy fats that calm inflammation"
   - "Leafy greens give you vitamins that help your body heal"
   
   Avoid:
   - Medical jargon (don't say "antioxidants" without explaining)
   - Long, complex sentences
   - Claims that sound like medical advice
   
   [CCFB DIETITIAN REVIEW] - All benefit statements should be reviewed
   by Chester County Food Bank dietitians before publishing.
   
   ----------------------------------------------------------------------------- */

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  notes?: string;
}

export interface RecipeData {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  budgetLevel: "budget-friendly" | "moderate";
  timeCategory: "quick" | "medium" | "batch-cooking" | "no-cook";
  dietaryTags: string[];
  tags: string[];
  conditions: string[];  // Health conditions this recipe is good for: "diabetes", "high-blood-pressure", etc.
  ingredients: Ingredient[];
  steps: string[];
  equipment: string[];
  antiInflammatoryBenefits: string[];
  tips?: string;
}

/* =============================================================================
   RECIPE DATA
   
   Add, edit, or remove recipes below. Each recipe follows the same structure.
   ============================================================================= */

export const recipesData: RecipeData[] = [
  /* -------------------------------------------------------------------------
     RAINBOW VEGGIE STIR-FRY
     A colorful, quick dinner full of vegetables
     ------------------------------------------------------------------------- */
  {
    id: "rainbow-veggie-stir-fry",
    title: "Rainbow Veggie Stir-Fry",
    shortDescription: "A colorful mix of fresh vegetables cooked quickly in a pan. Ready in under 30 minutes and full of flavor.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 4,
    mealType: "dinner",
    budgetLevel: "budget-friendly",
    timeCategory: "quick",
    dietaryTags: ["vegetarian", "vegan", "gluten-free"],
    tags: ["vegetables", "quick", "colorful", "heart-healthy"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic", "inflammation-joint-pain"],  // Low-carb vegetables, low sodium, heart-healthy, filling, anti-inflammatory
    ingredients: [
      { name: "broccoli florets", amount: "2", unit: "cups", notes: "fresh or frozen" },
      { name: "red bell pepper", amount: "1", unit: "medium", notes: "sliced" },
      { name: "yellow bell pepper", amount: "1", unit: "medium", notes: "sliced" },
      { name: "carrots", amount: "2", unit: "medium", notes: "sliced thin" },
      { name: "snap peas", amount: "1", unit: "cup" },
      { name: "garlic", amount: "3", unit: "cloves", notes: "minced" },
      { name: "olive oil", amount: "2", unit: "tbsp" },
      { name: "low-sodium soy sauce", amount: "2", unit: "tbsp" },
      { name: "fresh ginger", amount: "1", unit: "tbsp", notes: "grated" }
    ],
    steps: [
      "Cut all vegetables into bite-sized pieces.",
      "Heat olive oil in a large pan over medium-high heat.",
      "Add garlic and ginger, cook 30 seconds until fragrant.",
      "Add carrots and broccoli, stir-fry 3 minutes.",
      "Add peppers and snap peas, cook 3 more minutes.",
      "Add soy sauce and toss everything together.",
      "Serve over brown rice or quinoa."
    ],
    equipment: ["Large pan or wok", "Cutting board", "Knife"],
    antiInflammatoryBenefits: [
      "Colorful vegetables have special nutrients that help calm swelling in your body",
      "Ginger is a natural ingredient that helps reduce aches and pains",
      "Olive oil has healthy fats that are good for your heart",
      "[CCFB DIETITIAN REVIEW] Broccoli contains compounds that support your immune system"
    ],
    tips: "Prep all vegetables before you start cooking - stir-frying goes fast!"
  },

  /* -------------------------------------------------------------------------
     CREAMY OATMEAL WITH BERRIES
     A warm, filling breakfast that's easy on the budget
     ------------------------------------------------------------------------- */
  {
    id: "creamy-oatmeal-with-berries",
    title: "Creamy Oatmeal with Berries",
    shortDescription: "A warm and filling breakfast topped with sweet berries. Great for busy mornings and easy to make ahead.",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400",
    prepTime: "5 min",
    cookTime: "10 min",
    servings: 2,
    mealType: "breakfast",
    budgetLevel: "budget-friendly",
    timeCategory: "quick",
    dietaryTags: ["vegetarian", "gluten-free"],
    tags: ["breakfast", "berries", "heart-healthy", "fiber"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic"],  // Fiber-rich, potassium from berries, heart-healthy, filling
    ingredients: [
      { name: "old-fashioned oats", amount: "1", unit: "cup" },
      { name: "water or milk", amount: "2", unit: "cups" },
      { name: "mixed berries", amount: "1", unit: "cup", notes: "fresh or frozen" },
      { name: "honey or maple syrup", amount: "1", unit: "tbsp" },
      { name: "cinnamon", amount: "1/4", unit: "tsp" },
      { name: "salt", amount: "1", unit: "pinch" },
      { name: "chopped walnuts", amount: "2", unit: "tbsp", notes: "optional" }
    ],
    steps: [
      "Bring water or milk to a boil in a pot.",
      "Add oats, reduce heat to medium-low.",
      "Cook 5-7 minutes, stirring occasionally.",
      "Add cinnamon and a pinch of salt.",
      "Top with berries, honey, and walnuts.",
      "Serve warm."
    ],
    equipment: ["Medium pot", "Measuring cups", "Spoon"],
    antiInflammatoryBenefits: [
      "Berries help reduce swelling in your body and keep your brain healthy",
      "Oats are full of fiber that keeps your heart strong",
      "Walnuts have healthy fats that help calm inflammation",
      "[CCFB DIETITIAN REVIEW] Cinnamon may help control blood sugar levels"
    ],
    tips: "Make extra oatmeal and refrigerate for quick breakfasts all week."
  },

  /* -------------------------------------------------------------------------
     SIMPLE SALMON AND GREENS
     A protein-rich dinner with omega-3 fatty acids
     ------------------------------------------------------------------------- */
  {
    id: "simple-salmon-and-greens",
    title: "Simple Salmon and Greens",
    shortDescription: "Pan-cooked salmon served over fresh leafy greens. A great source of omega-3s that help reduce inflammation.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    mealType: "dinner",
    budgetLevel: "moderate",
    timeCategory: "quick",
    dietaryTags: ["gluten-free"],
    tags: ["fish", "omega-3", "protein", "heart-healthy"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "inflammation-joint-pain"],  // Omega-3s, lean protein, low carb, heart-healthy, anti-inflammatory
    ingredients: [
      { name: "salmon fillets", amount: "2", unit: "pieces", notes: "about 6 oz each" },
      { name: "mixed leafy greens", amount: "4", unit: "cups" },
      { name: "lemon", amount: "1", unit: "whole", notes: "juiced" },
      { name: "olive oil", amount: "2", unit: "tbsp" },
      { name: "garlic", amount: "2", unit: "cloves", notes: "minced" },
      { name: "salt and pepper", amount: "1", unit: "to taste" },
      { name: "fresh dill or parsley", amount: "2", unit: "tbsp", notes: "chopped" }
    ],
    steps: [
      "Pat salmon dry and season with salt and pepper.",
      "Heat 1 tbsp olive oil in a pan over medium-high heat.",
      "Place salmon skin-side up, cook 4 minutes.",
      "Flip and cook 3-4 more minutes until done.",
      "In another pan, sauté garlic in remaining oil.",
      "Add greens and cook until just wilted.",
      "Serve salmon over greens with lemon juice."
    ],
    equipment: ["Two pans", "Spatula", "Cutting board"],
    antiInflammatoryBenefits: [
      "Salmon is one of the best foods for reducing inflammation in your body",
      "The omega-3 fats in salmon help keep your joints and heart healthy",
      "Leafy greens give you vitamins that help your body fight swelling",
      "[CCFB DIETITIAN REVIEW] Lemon adds vitamin C which helps your body absorb nutrients"
    ],
    tips: "Look for sales on frozen salmon - it's just as nutritious and more budget-friendly."
  },

  /* -------------------------------------------------------------------------
     CHICKPEA AND VEGETABLE SOUP
     A hearty soup perfect for meal prep
     ------------------------------------------------------------------------- */
  {
    id: "chickpea-vegetable-soup",
    title: "Chickpea and Vegetable Soup",
    shortDescription: "A filling soup with beans and vegetables that makes great leftovers. Perfect for batch cooking.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 6,
    mealType: "lunch",
    budgetLevel: "budget-friendly",
    timeCategory: "batch-cooking",
    dietaryTags: ["vegetarian", "vegan", "gluten-free"],
    tags: ["soup", "legumes", "batch-cooking", "fiber"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic", "inflammation-joint-pain"],  // Fiber-rich legumes, low sodium if using low-sodium broth, heart-healthy, filling, anti-inflammatory (turmeric)
    ingredients: [
      { name: "chickpeas", amount: "2", unit: "cans", notes: "drained and rinsed" },
      { name: "diced tomatoes", amount: "1", unit: "can" },
      { name: "vegetable broth", amount: "4", unit: "cups" },
      { name: "carrots", amount: "2", unit: "medium", notes: "diced" },
      { name: "celery stalks", amount: "2", unit: "stalks", notes: "diced" },
      { name: "onion", amount: "1", unit: "medium", notes: "diced" },
      { name: "garlic", amount: "3", unit: "cloves", notes: "minced" },
      { name: "cumin", amount: "1", unit: "tsp" },
      { name: "turmeric", amount: "1", unit: "tsp" },
      { name: "spinach", amount: "2", unit: "cups" }
    ],
    steps: [
      "Heat olive oil in a large pot over medium heat.",
      "Add onion, carrots, and celery. Cook 5 minutes.",
      "Add garlic, cumin, and turmeric. Cook 1 minute.",
      "Add chickpeas, tomatoes, and broth.",
      "Bring to a boil, then reduce heat and simmer 20 minutes.",
      "Stir in spinach until wilted.",
      "Season with salt and pepper to taste."
    ],
    equipment: ["Large pot", "Cutting board", "Knife", "Can opener"],
    antiInflammatoryBenefits: [
      "Turmeric is a yellow spice that helps calm inflammation throughout your body",
      "Chickpeas are full of fiber and protein that keep you feeling full",
      "Spinach has vitamins that help your body heal and stay strong",
      "[CCFB DIETITIAN REVIEW] The combination of turmeric and black pepper helps your body absorb nutrients better"
    ],
    tips: "This soup freezes well - make a big batch for easy meals later!"
  },

  /* -------------------------------------------------------------------------
     BANANA NUT ENERGY BITES
     A no-cook snack that's great for on-the-go
     ------------------------------------------------------------------------- */
  {
    id: "banana-nut-energy-bites",
    title: "Banana Nut Energy Bites",
    shortDescription: "Easy no-bake snack balls made with oats, bananas, and nuts. Kids love helping make these!",
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: 12,
    mealType: "snack",
    budgetLevel: "budget-friendly",
    timeCategory: "no-cook",
    dietaryTags: ["vegetarian", "gluten-free"],
    tags: ["snack", "no-cook", "portable", "fiber"],
    conditions: ["high-blood-pressure", "heart-cholesterol", "inflammation-joint-pain"],  // Potassium from banana, healthy fats, omega-3 from walnuts
    ingredients: [
      { name: "ripe banana", amount: "1", unit: "large", notes: "mashed" },
      { name: "old-fashioned oats", amount: "1", unit: "cup" },
      { name: "peanut butter or almond butter", amount: "1/4", unit: "cup" },
      { name: "honey", amount: "2", unit: "tbsp" },
      { name: "chopped walnuts", amount: "1/4", unit: "cup" },
      { name: "cinnamon", amount: "1", unit: "tsp" },
      { name: "ground flaxseed", amount: "2", unit: "tbsp", notes: "optional" }
    ],
    steps: [
      "Mash banana in a large bowl.",
      "Add oats, nut butter, honey, and cinnamon.",
      "Mix in walnuts and flaxseed.",
      "Stir until well combined.",
      "Roll into 12 small balls.",
      "Refrigerate for 30 minutes to firm up.",
      "Store in fridge for up to 1 week."
    ],
    equipment: ["Large bowl", "Fork or potato masher", "Measuring cups"],
    antiInflammatoryBenefits: [
      "Walnuts have omega-3 fats that help reduce swelling in your joints",
      "Oats give you energy that lasts without making you feel tired later",
      "Bananas have potassium which helps your muscles work properly",
      "[CCFB DIETITIAN REVIEW] Flaxseed adds extra fiber and healthy fats"
    ],
    tips: "Great for kids! Let them help roll the balls."
  },

  /* -------------------------------------------------------------------------
     MEDITERRANEAN QUINOA BOWL
     A protein-packed grain bowl with fresh vegetables
     ------------------------------------------------------------------------- */
  {
    id: "mediterranean-quinoa-bowl",
    title: "Mediterranean Quinoa Bowl",
    shortDescription: "A fresh and filling grain bowl with cucumbers, tomatoes, olives, and feta cheese. Perfect for meal prep.",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    mealType: "lunch",
    budgetLevel: "moderate",
    timeCategory: "batch-cooking",
    dietaryTags: ["vegetarian", "gluten-free"],
    tags: ["grain-bowl", "mediterranean", "protein", "heart-healthy"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic", "inflammation-joint-pain"],  // Whole grains, vegetables, healthy fats - Mediterranean style
    ingredients: [
      { name: "quinoa", amount: "1", unit: "cup", notes: "rinsed" },
      { name: "water", amount: "2", unit: "cups" },
      { name: "cucumber", amount: "1", unit: "medium", notes: "diced" },
      { name: "cherry tomatoes", amount: "1", unit: "cup", notes: "halved" },
      { name: "red onion", amount: "1/2", unit: "medium", notes: "diced" },
      { name: "kalamata olives", amount: "1/2", unit: "cup" },
      { name: "feta cheese", amount: "1/4", unit: "cup", notes: "crumbled" },
      { name: "olive oil", amount: "3", unit: "tbsp" },
      { name: "lemon juice", amount: "2", unit: "tbsp" },
      { name: "dried oregano", amount: "1", unit: "tsp" }
    ],
    steps: [
      "Cook quinoa: bring water to boil, add quinoa, reduce heat, cover and simmer 15 minutes.",
      "Fluff quinoa with fork and let cool slightly.",
      "Chop all vegetables.",
      "Whisk together olive oil, lemon juice, and oregano for dressing.",
      "Combine quinoa with vegetables.",
      "Drizzle with dressing and top with feta and olives.",
      "Serve at room temperature or cold."
    ],
    equipment: ["Medium pot with lid", "Cutting board", "Knife", "Small bowl for dressing"],
    antiInflammatoryBenefits: [
      "Olive oil has healthy fats that help reduce inflammation",
      "Quinoa is a complete protein that keeps you full and satisfied",
      "Fresh vegetables add vitamins and fiber your body needs",
      "[CCFB DIETITIAN REVIEW] The Mediterranean diet is one of the healthiest eating patterns"
    ],
    tips: "Prep on Sunday for easy lunches all week."
  },

  /* -------------------------------------------------------------------------
     SWEET POTATO AND BLACK BEAN TACOS
     A filling vegetarian dinner full of fiber
     ------------------------------------------------------------------------- */
  {
    id: "sweet-potato-black-bean-tacos",
    title: "Sweet Potato and Black Bean Tacos",
    shortDescription: "Roasted sweet potatoes and seasoned black beans in corn tortillas. A hearty meat-free dinner everyone will love.",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 4,
    mealType: "dinner",
    budgetLevel: "budget-friendly",
    timeCategory: "medium",
    dietaryTags: ["vegetarian", "vegan"],
    tags: ["tacos", "legumes", "fiber", "colorful"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic", "inflammation-joint-pain"],  // Fiber from beans, potassium from sweet potatoes, anti-inflammatory
    ingredients: [
      { name: "sweet potatoes", amount: "2", unit: "medium", notes: "cubed" },
      { name: "black beans", amount: "1", unit: "can", notes: "drained and rinsed" },
      { name: "cumin", amount: "1", unit: "tsp" },
      { name: "chili powder", amount: "1", unit: "tsp" },
      { name: "olive oil", amount: "2", unit: "tbsp" },
      { name: "corn tortillas", amount: "8", unit: "small" },
      { name: "avocado", amount: "1", unit: "medium", notes: "sliced" },
      { name: "fresh cilantro", amount: "1/4", unit: "cup" },
      { name: "lime wedges", amount: "1", unit: "lime" },
      { name: "salsa", amount: "1/4", unit: "cup" }
    ],
    steps: [
      "Preheat oven to 400°F.",
      "Toss sweet potato cubes with olive oil, cumin, and chili powder.",
      "Spread on baking sheet and roast 20-25 minutes until tender.",
      "Warm black beans in a small pot.",
      "Heat tortillas in a dry pan.",
      "Fill tortillas with sweet potatoes and beans.",
      "Top with avocado, cilantro, and a squeeze of lime."
    ],
    equipment: ["Baking sheet", "Small pot", "Pan for tortillas"],
    antiInflammatoryBenefits: [
      "Sweet potatoes are rich in vitamin A which helps your immune system",
      "Black beans are full of fiber and protein that keep you healthy",
      "Avocados have healthy fats that help reduce inflammation",
      "[CCFB DIETITIAN REVIEW] The orange color of sweet potatoes comes from beta-carotene, a powerful antioxidant"
    ],
    tips: "Double the sweet potatoes - they're great in salads and bowls too!"
  },

  /* -------------------------------------------------------------------------
     GREEN SMOOTHIE BOWL
     A quick no-cook breakfast packed with fruits and vegetables
     ------------------------------------------------------------------------- */
  {
    id: "green-smoothie-bowl",
    title: "Green Smoothie Bowl",
    shortDescription: "A thick, creamy smoothie you eat with a spoon. Packed with spinach but tastes like a sweet treat!",
    image: "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400",
    prepTime: "5 min",
    cookTime: "0 min",
    servings: 1,
    mealType: "breakfast",
    budgetLevel: "budget-friendly",
    timeCategory: "no-cook",
    dietaryTags: ["vegetarian", "vegan", "gluten-free"],
    tags: ["smoothie", "breakfast", "greens", "quick"],
    conditions: ["diabetes", "high-blood-pressure", "weight-metabolic", "inflammation-joint-pain"],  // Leafy greens, berries, no added sugar, anti-inflammatory
    ingredients: [
      { name: "spinach", amount: "1", unit: "cup" },
      { name: "frozen banana", amount: "1", unit: "medium" },
      { name: "frozen mango", amount: "1/2", unit: "cup" },
      { name: "unsweetened almond milk", amount: "1/2", unit: "cup" },
      { name: "almond butter", amount: "1", unit: "tbsp" },
      { name: "toppings: sliced banana, berries, granola, chia seeds", amount: "1", unit: "as desired" }
    ],
    steps: [
      "Add spinach and almond milk to blender first.",
      "Blend until spinach is broken down.",
      "Add frozen banana, mango, and almond butter.",
      "Blend until thick and smooth.",
      "Pour into a bowl.",
      "Add your favorite toppings.",
      "Eat with a spoon!"
    ],
    equipment: ["Blender", "Bowl", "Spoon"],
    antiInflammatoryBenefits: [
      "Spinach is full of vitamins that help your body stay strong",
      "Frozen fruit gives natural sweetness without added sugar",
      "Almond butter adds protein and healthy fats to keep you full",
      "[CCFB DIETITIAN REVIEW] The green color comes from spinach but you can't taste it"
    ],
    tips: "Freeze ripe bananas to always have them ready for smoothies."
  }
];

/* =============================================================================
   END OF RECIPE DATA
   
   Remember to save this file after making changes.
   Test your changes by refreshing the app to make sure nothing is broken.
   ============================================================================= */
