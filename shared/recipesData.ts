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
  amount: number;  // Numeric amount for scaling calculations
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
  baseServings: number;  // Reference serving size for ingredient scaling (default: 4)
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
     HIGH FIBER BLACK BEAN AND VEGGIE CHILI
     A simple vegetarian chili with beans and vegetables
     [CCFB DIETITIAN REVIEW] - Medically tailored for diabetes management
     ------------------------------------------------------------------------- */
  {
    id: "diabetes-black-bean-chili",
    title: "High Fiber Black Bean and Veggie Chili",
    shortDescription: "A simple vegetarian chili with beans and vegetables that supports steady blood sugars.",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400",
    prepTime: "10 min",
    cookTime: "30 min",
    servings: 4,
    baseServings: 4,
    mealType: "dinner",
    budgetLevel: "budget-friendly",
    timeCategory: "medium",
    dietaryTags: ["vegetarian", "gluten-free"],
    tags: ["chili", "beans", "fiber", "heart-healthy"],
    conditions: ["diabetes", "heart-cholesterol", "weight-metabolic"],
    ingredients: [
      { name: "olive oil", amount: 1, unit: "tbsp" },
      { name: "small yellow onion, diced", amount: 1, unit: "each" },
      { name: "bell pepper, diced", amount: 1, unit: "each" },
      { name: "garlic cloves, minced", amount: 2, unit: "each" },
      { name: "black beans, canned, rinsed and drained", amount: 15, unit: "oz can" },
      { name: "diced tomatoes, no salt added", amount: 14.5, unit: "oz can" },
      { name: "frozen corn", amount: 1, unit: "cup" },
      { name: "low sodium vegetable broth", amount: 1, unit: "cup" },
      { name: "ground cumin", amount: 1, unit: "tsp" },
      { name: "chili powder", amount: 1, unit: "tsp" },
      { name: "smoked paprika", amount: 0.5, unit: "tsp" },
      { name: "dried oregano", amount: 0.5, unit: "tsp" },
      { name: "salt", amount: 0.25, unit: "tsp", notes: "optional, to taste" },
      { name: "black pepper", amount: 0.25, unit: "tsp" },
      { name: "lime, juiced", amount: 0.5, unit: "each" },
      { name: "diced avocado", amount: 4, unit: "tbsp", notes: "optional, for serving" },
      { name: "chopped cilantro", amount: 4, unit: "tbsp", notes: "optional, for serving" },
      { name: "shredded reduced fat cheddar", amount: 4, unit: "tbsp", notes: "optional, for serving" }
    ],
    steps: [
      "Heat the olive oil in a medium pot over medium heat.",
      "Add the diced onion and bell pepper. Cook 5 to 7 minutes, stirring often, until softened.",
      "Add garlic, cumin, chili powder, smoked paprika, oregano, salt, and pepper. Cook about 1 minute, stirring, until fragrant.",
      "Stir in black beans, diced tomatoes, corn, and vegetable broth. Bring to a gentle simmer.",
      "Simmer uncovered 20 to 25 minutes, stirring occasionally, until the chili thickens slightly.",
      "Stir in lime juice, taste, and adjust seasoning.",
      "Serve hot. Top each serving with a small spoonful of avocado, cilantro, and cheese if desired."
    ],
    equipment: ["Medium pot", "Cutting board", "Knife", "Can opener"],
    antiInflammatoryBenefits: [
      "Beans provide fiber and plant protein that support steady blood sugars",
      "Cooking with olive oil instead of butter supports heart health",
      "Vegetables add vitamins, minerals, and fiber that support overall metabolic health",
      "[CCFB DIETITIAN REVIEW] High fiber meals help manage blood glucose levels after eating"
    ],
    tips: "This chili freezes well - make a double batch for easy meals later!"
  },

  /* -------------------------------------------------------------------------
     SHEET PAN LEMON HERB CHICKEN AND ROASTED VEGETABLES
     One pan chicken and vegetables with herbs and lemon
     [CCFB DIETITIAN REVIEW] - Medically tailored for diabetes management
     ------------------------------------------------------------------------- */
  {
    id: "diabetes-lemon-herb-chicken",
    title: "Sheet Pan Lemon Herb Chicken and Roasted Vegetables",
    shortDescription: "One pan chicken and vegetables with herbs and lemon, a simple meal that supports blood sugar and heart health.",
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 4,
    baseServings: 4,
    mealType: "dinner",
    budgetLevel: "moderate",
    timeCategory: "medium",
    dietaryTags: ["gluten-free"],
    tags: ["chicken", "one-pan", "vegetables", "heart-healthy"],
    conditions: ["diabetes", "high-blood-pressure", "heart-cholesterol"],
    ingredients: [
      { name: "boneless skinless chicken breasts", amount: 1, unit: "lb" },
      { name: "olive oil", amount: 2, unit: "tbsp" },
      { name: "lemon juice", amount: 2, unit: "tbsp" },
      { name: "dried thyme", amount: 1, unit: "tsp" },
      { name: "dried rosemary", amount: 1, unit: "tsp" },
      { name: "garlic powder", amount: 0.5, unit: "tsp" },
      { name: "black pepper", amount: 0.5, unit: "tsp" },
      { name: "salt", amount: 0.25, unit: "tsp", notes: "optional, to taste" },
      { name: "broccoli florets", amount: 2, unit: "cups" },
      { name: "medium zucchini, sliced into half moons", amount: 1, unit: "each" },
      { name: "medium carrot, sliced thin", amount: 1, unit: "each" },
      { name: "red onion, cut into wedges", amount: 0.5, unit: "each" }
    ],
    steps: [
      "Preheat the oven to 400°F (200°C). Line a sheet pan with parchment paper if available.",
      "In a small bowl, whisk together the olive oil, lemon juice, thyme, rosemary, garlic powder, black pepper, and salt if using.",
      "Place the chicken breasts on one side of the sheet pan. Spoon about half of the lemon herb mixture over the chicken and rub to coat.",
      "In a bowl, toss the broccoli, zucchini, carrot, and red onion with the remaining lemon herb mixture.",
      "Spread the vegetables on the other side of the sheet pan in an even layer.",
      "Roast 20 to 25 minutes, until the chicken reaches an internal temperature of 165°F and the vegetables are tender and lightly browned.",
      "Let the chicken rest 5 minutes, then slice and serve with the roasted vegetables."
    ],
    equipment: ["Sheet pan", "Parchment paper", "Small bowl", "Cutting board", "Knife"],
    antiInflammatoryBenefits: [
      "Uses olive oil and herbs instead of creamy or fried coatings",
      "Includes a variety of non starchy vegetables that provide fiber and antioxidants",
      "Lean chicken breast offers protein with little saturated fat",
      "[CCFB DIETITIAN REVIEW] Non-starchy vegetables have minimal impact on blood sugar"
    ],
    tips: "Cut vegetables into similar sizes so they cook evenly."
  },

  /* -------------------------------------------------------------------------
     CHICKPEA AND VEGGIE POWER BOWL WITH LEMON HERB DRESSING
     A grain bowl with chickpeas, vegetables, and a light lemon herb dressing
     [CCFB DIETITIAN REVIEW] - Medically tailored for hypertension management
     ------------------------------------------------------------------------- */
  {
    id: "htn-chickpea-veggie-power-bowl",
    title: "Chickpea and Veggie Power Bowl with Lemon Herb Dressing",
    shortDescription: "A grain bowl with chickpeas, vegetables, and a light lemon herb dressing that supports blood pressure and heart health.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    baseServings: 4,
    mealType: "lunch",
    budgetLevel: "moderate",
    timeCategory: "medium",
    dietaryTags: ["vegetarian", "gluten-free", "dairy-free"],
    tags: ["bowl", "chickpeas", "vegetables", "heart-healthy", "low-sodium"],
    conditions: ["high-blood-pressure", "heart-cholesterol", "weight-metabolic"],
    ingredients: [
      { name: "dry brown rice or quinoa", amount: 1, unit: "cup" },
      { name: "low sodium chickpeas, rinsed and drained", amount: 15, unit: "oz can" },
      { name: "cherry tomatoes, halved", amount: 1, unit: "cup" },
      { name: "medium cucumber, diced", amount: 1, unit: "each" },
      { name: "medium red bell pepper, diced", amount: 1, unit: "each" },
      { name: "chopped fresh spinach or mixed greens", amount: 2, unit: "cups" },
      { name: "red onion, very thinly sliced", amount: 0.25, unit: "cup" },
      { name: "olive oil", amount: 3, unit: "tbsp" },
      { name: "lemon juice", amount: 3, unit: "tbsp" },
      { name: "Dijon mustard", amount: 1, unit: "tsp" },
      { name: "garlic clove, minced", amount: 1, unit: "each" },
      { name: "dried oregano", amount: 1, unit: "tsp" },
      { name: "black pepper", amount: 0.25, unit: "tsp" },
      { name: "salt", amount: 0.125, unit: "tsp", notes: "optional, to taste" }
    ],
    steps: [
      "Cook the brown rice or quinoa according to package directions. You should have about 2½ to 3 cups cooked. Let it cool slightly.",
      "While the grain cooks, chop cherry tomatoes, cucumber, bell pepper, spinach or greens, and red onion.",
      "In a small bowl or jar, whisk together olive oil, lemon juice, Dijon mustard, garlic, oregano, black pepper, and a small pinch of salt if using.",
      "Divide cooked grain evenly among 4 bowls.",
      "Top each bowl with chickpeas, tomatoes, cucumber, bell pepper, spinach, and a small amount of red onion.",
      "Drizzle each bowl with the dressing just before serving and toss gently to coat."
    ],
    equipment: ["Medium pot", "Cutting board", "Knife", "Small bowl or jar", "Can opener"],
    antiInflammatoryBenefits: [
      "Uses olive oil as the main fat instead of creamy or fried toppings",
      "Includes high fiber plant foods like chickpeas, vegetables, and whole grains",
      "Emphasizes herbs, lemon, and mustard instead of salty sauces",
      "[CCFB DIETITIAN REVIEW] Low sodium meals help support healthy blood pressure"
    ],
    tips: "Make extra dressing and store in the fridge for up to a week."
  },

  /* -------------------------------------------------------------------------
     ONE-POT HERB LENTIL AND VEGETABLE STEW
     A hearty lentil and vegetable stew with herbs and low sodium broth
     [CCFB DIETITIAN REVIEW] - Medically tailored for hypertension management
     ------------------------------------------------------------------------- */
  {
    id: "htn-herb-lentil-vegetable-stew",
    title: "One-Pot Herb Lentil and Vegetable Stew",
    shortDescription: "A hearty lentil and vegetable stew with herbs and low sodium broth that supports blood pressure and heart health.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
    prepTime: "10 min",
    cookTime: "35 min",
    servings: 4,
    baseServings: 4,
    mealType: "dinner",
    budgetLevel: "budget-friendly",
    timeCategory: "medium",
    dietaryTags: ["vegetarian", "gluten-free", "dairy-free"],
    tags: ["stew", "lentils", "one-pot", "heart-healthy", "low-sodium"],
    conditions: ["high-blood-pressure", "heart-cholesterol", "diabetes", "weight-metabolic"],
    ingredients: [
      { name: "olive oil", amount: 1, unit: "tbsp" },
      { name: "small yellow onion, diced", amount: 1, unit: "each" },
      { name: "medium carrots, diced", amount: 2, unit: "each" },
      { name: "celery stalks, diced", amount: 2, unit: "each" },
      { name: "garlic cloves, minced", amount: 2, unit: "each" },
      { name: "dry brown or green lentils, rinsed", amount: 1, unit: "cup" },
      { name: "no salt added diced tomatoes", amount: 14.5, unit: "oz can" },
      { name: "low sodium vegetable broth", amount: 4, unit: "cups" },
      { name: "dried thyme", amount: 1, unit: "tsp" },
      { name: "dried basil or Italian seasoning", amount: 1, unit: "tsp" },
      { name: "smoked paprika", amount: 0.5, unit: "tsp" },
      { name: "black pepper", amount: 0.25, unit: "tsp" },
      { name: "salt", amount: 0.25, unit: "tsp", notes: "optional, to taste" },
      { name: "chopped fresh spinach or kale", amount: 2, unit: "cups" }
    ],
    steps: [
      "In a large pot, heat the olive oil over medium heat.",
      "Add the diced onion, carrots, and celery. Cook 5 to 7 minutes, stirring often, until the vegetables begin to soften.",
      "Stir in the garlic, thyme, basil or Italian seasoning, smoked paprika if using, and black pepper. Cook about 1 minute until fragrant.",
      "Add the lentils, no salt added diced tomatoes, and low sodium vegetable broth. Stir to combine.",
      "Bring the mixture to a boil, then reduce the heat to low, cover, and simmer 25 to 30 minutes, stirring occasionally, until the lentils are tender.",
      "Stir in the chopped spinach or kale and cook another 3 to 5 minutes, until the greens are wilted and tender.",
      "Taste and add a small amount of salt only if needed. Serve warm."
    ],
    equipment: ["Large pot with lid", "Cutting board", "Knife", "Can opener"],
    antiInflammatoryBenefits: [
      "Lentils provide fiber, plant protein, and minerals that support heart and blood vessel health",
      "Relies on herbs, garlic, and vegetables for flavor instead of heavy salt",
      "Includes leafy greens that provide antioxidants and potassium",
      "[CCFB DIETITIAN REVIEW] Potassium-rich foods help balance sodium and support healthy blood pressure"
    ],
    tips: "This stew thickens as it cools. Add a splash of broth when reheating."
  }
];

/* =============================================================================
   END OF RECIPE DATA
   
   Remember to save this file after making changes.
   Test your changes by refreshing the app to make sure nothing is broken.
   ============================================================================= */
