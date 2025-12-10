/* =============================================================================
   CHESTER COUNTY FOOD BANK - CONDITION FOODS DATA
   
   [PLACEHOLDER - ALL TEXT FOR RD REVIEW]
   This file contains food recommendations for each health condition.
   All content marked as placeholder until approved by CCFB dietitians.
   
   HOW TO EDIT THIS FILE:
   - Each condition has recommendedFoods (foods to eat more often)
   - Each condition has limitFoods (foods to eat less often)
   - Each food can have an optional "notes" field for extra tips
   - Keep language simple and easy to understand
   
   ============================================================================= */

// ============================================
// RD REVIEW SECTION - CONDITION FOODS
// Dietitians can update:
// - recommendedFoods lists
// - limitFoods lists
// Make changes carefully and keep the same structure.
// ============================================

export interface FoodItem {
  name: string;
  notes?: string;
}

export interface ConditionFoodData {
  condition: string;
  conditionId: string;
  description: string;
  recommendedFoods: FoodItem[];
  limitFoods: FoodItem[];
}

/* =============================================================================
   CONDITION FOOD DATA
   
   [PLACEHOLDER - FOR RD REVIEW]
   All foods and descriptions below are placeholder content.
   Please review and update before publishing.
   ============================================================================= */

export const conditionFoodsData: ConditionFoodData[] = [
  /* -------------------------------------------------------------------------
     DIABETES & PREDIABETES
     [PLACEHOLDER - FOR RD REVIEW]
     Focus: Blood sugar management, fiber, low glycemic foods
     ------------------------------------------------------------------------- */
  {
    condition: "Type 2 Diabetes & Prediabetes",
    conditionId: "diabetes",
    description: "Foods that help keep your blood sugar steady throughout the day.",
    recommendedFoods: [
      { name: "Non-starchy vegetables", notes: "Broccoli, spinach, peppers, tomatoes" },
      { name: "Whole grains", notes: "Brown rice, oatmeal, whole wheat bread" },
      { name: "Beans and lentils", notes: "Black beans, chickpeas, kidney beans" },
      { name: "Fish", notes: "Salmon, tuna, sardines - good for your heart too" },
      { name: "Berries", notes: "Blueberries, strawberries - lower in sugar than other fruits" },
      { name: "Nuts and seeds", notes: "Almonds, walnuts, chia seeds - small portions" },
      { name: "Leafy greens", notes: "Spinach, kale, collard greens" },
      { name: "Greek yogurt", notes: "Plain, unsweetened - add your own berries" },
    ],
    limitFoods: [
      { name: "Sugary drinks", notes: "Soda, sweet tea, fruit juice" },
      { name: "White bread and pasta", notes: "Choose whole grain versions instead" },
      { name: "Candy and sweets", notes: "Save for small treats on special occasions" },
      { name: "Fried foods", notes: "French fries, fried chicken - try baking instead" },
      { name: "Processed snacks", notes: "Chips, crackers, cookies" },
      { name: "Sweetened cereals", notes: "Look for cereals with less than 5g sugar" },
    ],
  },

  /* -------------------------------------------------------------------------
     HIGH BLOOD PRESSURE (HYPERTENSION)
     [PLACEHOLDER - FOR RD REVIEW]
     Focus: Low sodium, potassium-rich, heart-healthy
     ------------------------------------------------------------------------- */
  {
    condition: "High Blood Pressure",
    conditionId: "high-blood-pressure",
    description: "Foods that help lower blood pressure and are low in salt.",
    recommendedFoods: [
      { name: "Bananas", notes: "High in potassium which helps lower blood pressure" },
      { name: "Leafy greens", notes: "Spinach, kale - full of potassium and magnesium" },
      { name: "Sweet potatoes", notes: "Great source of potassium" },
      { name: "Beans and lentils", notes: "Fiber and potassium in one" },
      { name: "Fish", notes: "Salmon and other fatty fish are heart-healthy" },
      { name: "Berries", notes: "Blueberries may help lower blood pressure" },
      { name: "Oatmeal", notes: "Whole grain fiber is good for your heart" },
      { name: "Low-fat dairy", notes: "Low-fat milk and yogurt have calcium" },
    ],
    limitFoods: [
      { name: "Table salt", notes: "Use herbs and spices for flavor instead" },
      { name: "Canned soups", notes: "Very high in sodium - look for low-sodium versions" },
      { name: "Deli meats", notes: "Ham, bologna, salami are high in salt" },
      { name: "Fast food", notes: "Usually very high in sodium" },
      { name: "Pickles and olives", notes: "Packed in salt - rinse before eating" },
      { name: "Salty snacks", notes: "Chips, pretzels, salted nuts" },
    ],
  },

  /* -------------------------------------------------------------------------
     HEART & CHOLESTEROL
     [PLACEHOLDER - FOR RD REVIEW]
     Focus: Healthy fats, fiber, reducing saturated fat
     ------------------------------------------------------------------------- */
  {
    condition: "Heart & Cholesterol",
    conditionId: "heart-cholesterol",
    description: "Foods that help lower bad cholesterol and protect your heart.",
    recommendedFoods: [
      { name: "Oatmeal", notes: "Soluble fiber helps remove cholesterol from your body" },
      { name: "Fatty fish", notes: "Salmon, mackerel, sardines have omega-3 fats" },
      { name: "Olive oil", notes: "Use instead of butter for cooking" },
      { name: "Nuts", notes: "Walnuts and almonds have healthy fats - unsalted is best" },
      { name: "Avocados", notes: "Healthy fats that help lower bad cholesterol" },
      { name: "Beans", notes: "Fiber helps lower cholesterol" },
      { name: "Whole grains", notes: "Brown rice, whole wheat, quinoa" },
      { name: "Fruits and vegetables", notes: "Fiber and nutrients for heart health" },
    ],
    limitFoods: [
      { name: "Butter and lard", notes: "High in saturated fat - use olive oil instead" },
      { name: "Fatty meats", notes: "Bacon, sausage, fatty beef" },
      { name: "Fried foods", notes: "Fried chicken, french fries, doughnuts" },
      { name: "Full-fat dairy", notes: "Whole milk, cream, full-fat cheese" },
      { name: "Packaged baked goods", notes: "Cookies, cakes, pastries" },
      { name: "Processed meats", notes: "Hot dogs, deli meats" },
    ],
  },

  /* -------------------------------------------------------------------------
     WEIGHT & METABOLIC HEALTH
     [PLACEHOLDER - FOR RD REVIEW]
     Focus: Filling foods, portion control, nutrient density
     ------------------------------------------------------------------------- */
  {
    condition: "Weight & Metabolic Health",
    conditionId: "weight-metabolic",
    description: "Filling, nutritious foods that help you feel satisfied longer.",
    recommendedFoods: [
      { name: "Vegetables", notes: "Fill half your plate - low calorie, high nutrition" },
      { name: "Lean proteins", notes: "Chicken breast, fish, beans, eggs" },
      { name: "Whole grains", notes: "More filling than refined grains" },
      { name: "Water", notes: "Drink water instead of sugary drinks" },
      { name: "Berries", notes: "Sweet but lower in calories than many fruits" },
      { name: "Greek yogurt", notes: "High protein keeps you full" },
      { name: "Soup with vegetables", notes: "Filling and satisfying" },
      { name: "Eggs", notes: "Protein-packed and versatile" },
    ],
    limitFoods: [
      { name: "Sugary drinks", notes: "Soda, juice, sweetened coffee drinks" },
      { name: "Fried foods", notes: "High in calories - try baking instead" },
      { name: "Large portions", notes: "Use smaller plates to help control portions" },
      { name: "Candy and sweets", notes: "Easy to overeat" },
      { name: "Chips and snack foods", notes: "Hard to stop at one serving" },
      { name: "Fast food", notes: "Usually high in calories, fat, and sodium" },
    ],
  },

  /* -------------------------------------------------------------------------
     INFLAMMATION & JOINT PAIN
     [PLACEHOLDER - FOR RD REVIEW]
     Focus: Anti-inflammatory foods, omega-3s, antioxidants
     ------------------------------------------------------------------------- */
  {
    condition: "Inflammation & Joint Pain",
    conditionId: "inflammation-joint-pain",
    description: "Foods that may help reduce inflammation and ease joint discomfort.",
    recommendedFoods: [
      { name: "Fatty fish", notes: "Salmon, sardines - omega-3s reduce inflammation" },
      { name: "Olive oil", notes: "Contains compounds that calm inflammation" },
      { name: "Berries", notes: "Antioxidants that help fight inflammation" },
      { name: "Leafy greens", notes: "Spinach, kale - packed with anti-inflammatory nutrients" },
      { name: "Turmeric", notes: "Spice with natural anti-inflammatory properties" },
      { name: "Ginger", notes: "May help reduce joint stiffness" },
      { name: "Nuts", notes: "Walnuts especially have omega-3 fats" },
      { name: "Tomatoes", notes: "Contain lycopene which fights inflammation" },
    ],
    limitFoods: [
      { name: "Fried foods", notes: "Can increase inflammation" },
      { name: "Sugary foods and drinks", notes: "Sugar triggers inflammation" },
      { name: "Processed meats", notes: "Hot dogs, bacon, sausage" },
      { name: "Refined carbs", notes: "White bread, pastries, white rice" },
      { name: "Excess alcohol", notes: "Can worsen inflammation" },
      { name: "Red meat", notes: "Eat in moderation - choose lean cuts" },
    ],
  },
];

/* =============================================================================
   HELPER FUNCTIONS
   Use these to get data for specific conditions
   ============================================================================= */

export function getConditionFoods(conditionId: string): ConditionFoodData | undefined {
  return conditionFoodsData.find(c => c.conditionId === conditionId);
}

export function getAllConditions(): string[] {
  return conditionFoodsData.map(c => c.conditionId);
}

/* =============================================================================
   END OF CONDITION FOODS DATA
   
   [PLACEHOLDER - FOR RD REVIEW]
   All content in this file should be reviewed by Chester County Food Bank
   dietitians before publishing.
   ============================================================================= */
