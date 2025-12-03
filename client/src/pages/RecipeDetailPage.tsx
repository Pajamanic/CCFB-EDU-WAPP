import { useLocation, useRoute } from "wouter";
import RecipeDetail, { RecipeDetailData } from "@/components/RecipeDetail";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";
import soupImage from "@assets/generated_images/hearty_vegetable_soup_dish.png";
import stirFryImage from "@assets/generated_images/colorful_vegetable_stir-fry.png";
import oatsImage from "@assets/generated_images/overnight_oats_breakfast_jar.png";

// todo: remove mock functionality
const recipesData: Record<string, RecipeDetailData> = {
  "1": {
    id: "1",
    title: "Mediterranean Grain Bowl",
    image: grainBowl,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 4,
    tags: ["Budget-Friendly", "High Fiber", "Vegetarian"],
    ingredients: [
      "1 cup quinoa, rinsed",
      "1 can (15 oz) chickpeas, drained and rinsed",
      "2 cups mixed greens",
      "1 cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1/4 cup olive oil",
      "2 tablespoons lemon juice",
      "Salt and pepper to taste",
    ],
    instructions: [
      "Cook quinoa according to package directions. Let cool slightly.",
      "In a small bowl, whisk together olive oil, lemon juice, salt, and pepper to make the dressing.",
      "Divide mixed greens among 4 bowls. Top with quinoa, chickpeas, cucumber, and tomatoes.",
      "Drizzle with dressing and serve immediately.",
    ],
    equipment: ["Medium pot", "Mixing bowl", "Whisk"],
    benefits:
      "This bowl is packed with anti-inflammatory ingredients. Olive oil contains oleocanthal, which has effects similar to ibuprofen. Chickpeas provide fiber that supports gut health, and leafy greens are rich in antioxidants.",
    tips:
      "Make the quinoa ahead of time and store in the fridge for up to 5 days. You can substitute any grains you have on hand, like rice or bulgur.",
  },
  "2": {
    id: "2",
    title: "Hearty Vegetable Soup",
    image: soupImage,
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 6,
    tags: ["One Pot", "Freezer-Friendly", "Budget-Friendly"],
    ingredients: [
      "2 tablespoons olive oil",
      "1 onion, diced",
      "3 carrots, sliced",
      "3 celery stalks, sliced",
      "4 cloves garlic, minced",
      "6 cups vegetable broth",
      "1 can (14 oz) diced tomatoes",
      "2 cups chopped kale or spinach",
      "1 can (15 oz) white beans, drained",
      "Salt, pepper, and Italian herbs to taste",
    ],
    instructions: [
      "Heat olive oil in a large pot over medium heat. Add onion, carrots, and celery. Cook for 5 minutes until softened.",
      "Add garlic and cook for 1 minute until fragrant.",
      "Pour in broth and diced tomatoes. Bring to a boil, then reduce heat and simmer for 15 minutes.",
      "Add kale and white beans. Cook for 5 more minutes until greens are wilted.",
      "Season with salt, pepper, and herbs. Serve warm with crusty bread.",
    ],
    equipment: ["Large pot", "Cutting board", "Knife"],
    benefits:
      "This soup is loaded with vegetables that fight inflammation. Garlic and onions contain sulfur compounds that support your immune system. Leafy greens provide vitamins A, C, and K.",
    tips:
      "This soup freezes beautifully! Make a double batch and freeze portions for quick weeknight meals.",
  },
  "3": {
    id: "3",
    title: "Quick Vegetable Stir-Fry",
    image: stirFryImage,
    prepTime: "10 min",
    cookTime: "10 min",
    servings: 4,
    tags: ["Quick", "Dairy-Free", "High Fiber"],
    ingredients: [
      "2 tablespoons sesame oil",
      "1 bell pepper, sliced",
      "2 cups broccoli florets",
      "1 cup snap peas",
      "2 carrots, julienned",
      "3 cloves garlic, minced",
      "1 inch ginger, grated",
      "3 tablespoons low-sodium soy sauce",
      "1 tablespoon honey or maple syrup",
      "Cooked rice for serving",
    ],
    instructions: [
      "Heat sesame oil in a large skillet or wok over high heat.",
      "Add bell pepper, broccoli, snap peas, and carrots. Stir-fry for 5 minutes until crisp-tender.",
      "Add garlic and ginger. Cook for 1 minute.",
      "Mix soy sauce and honey together. Pour over vegetables and toss to coat.",
      "Serve immediately over rice.",
    ],
    equipment: ["Large skillet or wok", "Cutting board"],
    benefits:
      "Colorful vegetables provide a variety of antioxidants that reduce inflammation. Ginger and garlic have powerful anti-inflammatory compounds. Sesame oil adds healthy fats.",
  },
  "4": {
    id: "4",
    title: "Overnight Oats with Berries",
    image: oatsImage,
    prepTime: "5 min",
    cookTime: "0 min",
    servings: 1,
    tags: ["Breakfast", "No-Cook", "Quick"],
    ingredients: [
      "1/2 cup rolled oats",
      "1/2 cup milk (any kind)",
      "1/4 cup Greek yogurt",
      "1 tablespoon chia seeds",
      "1 tablespoon honey or maple syrup",
      "1/2 cup mixed berries",
      "Pinch of cinnamon",
    ],
    instructions: [
      "In a jar or container, combine oats, milk, yogurt, chia seeds, and honey.",
      "Stir well to combine. Cover and refrigerate overnight (or at least 4 hours).",
      "In the morning, top with berries and a sprinkle of cinnamon.",
      "Enjoy cold or heat in the microwave for 1-2 minutes if you prefer warm oats.",
    ],
    equipment: ["Mason jar or container with lid", "Spoon"],
    benefits:
      "Oats contain beta-glucan, a fiber that reduces inflammation. Berries are rich in antioxidants called anthocyanins. Chia seeds provide omega-3 fatty acids.",
    tips:
      "Prepare 3-4 jars on Sunday night for easy breakfasts all week. Try different toppings like banana, nuts, or a drizzle of nut butter.",
  },
  "5": {
    id: "5",
    title: "Black Bean Tacos",
    image: grainBowl,
    prepTime: "10 min",
    cookTime: "5 min",
    servings: 4,
    tags: ["Quick", "Budget-Friendly", "Vegetarian"],
    ingredients: [
      "2 cans (15 oz each) black beans, drained and rinsed",
      "1 teaspoon cumin",
      "1/2 teaspoon chili powder",
      "8 small corn or flour tortillas",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1/2 cup shredded cheese",
      "1/4 cup sour cream",
      "Fresh cilantro and lime for serving",
    ],
    instructions: [
      "Heat black beans in a skillet with cumin and chili powder. Mash slightly with a fork.",
      "Warm tortillas according to package directions.",
      "Fill tortillas with bean mixture, then top with lettuce, tomatoes, cheese, and sour cream.",
      "Garnish with cilantro and a squeeze of lime.",
    ],
    equipment: ["Skillet", "Fork"],
    benefits:
      "Black beans are an excellent source of fiber and plant protein, which help reduce inflammation. They also contain flavonoids with antioxidant properties.",
  },
  "6": {
    id: "6",
    title: "Lentil Curry",
    image: soupImage,
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 6,
    tags: ["One Pot", "Vegetarian", "High Fiber"],
    ingredients: [
      "2 tablespoons olive oil",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "1 tablespoon curry powder",
      "1 teaspoon turmeric",
      "1 cup dried red lentils",
      "1 can (14 oz) coconut milk",
      "2 cups vegetable broth",
      "2 cups spinach",
      "Salt to taste",
      "Rice for serving",
    ],
    instructions: [
      "Heat oil in a large pot. Add onion and cook until soft, about 5 minutes.",
      "Add garlic, curry powder, and turmeric. Cook for 1 minute until fragrant.",
      "Add lentils, coconut milk, and broth. Bring to a boil, then reduce heat and simmer for 20 minutes until lentils are tender.",
      "Stir in spinach until wilted. Season with salt.",
      "Serve over rice.",
    ],
    equipment: ["Large pot", "Cutting board"],
    benefits:
      "Turmeric contains curcumin, one of the most powerful natural anti-inflammatory compounds. Lentils provide fiber and protein, and coconut milk adds healthy fats.",
    tips:
      "Add a can of diced tomatoes for extra flavor. Leftovers taste even better the next day!",
  },
};

export default function RecipeDetailPage() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/recipes/:id");

  const recipeId = params?.id || "1";
  const recipe = recipesData[recipeId];

  if (!recipe) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Recipe not found
        </h1>
        <button
          onClick={() => setLocation("/recipes")}
          className="text-primary hover:underline"
        >
          Browse all recipes
        </button>
      </div>
    );
  }

  return (
    <RecipeDetail recipe={recipe} onBack={() => setLocation("/recipes")} />
  );
}
