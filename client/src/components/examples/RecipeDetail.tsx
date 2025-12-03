import RecipeDetail from "../RecipeDetail";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";

export default function RecipeDetailExample() {
  // todo: remove mock functionality
  const mockRecipe = {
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
  };

  return (
    <RecipeDetail 
      recipe={mockRecipe} 
      onBack={() => console.log("Navigate back")} 
    />
  );
}
