import RecipeCard from "../RecipeCard";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";

export default function RecipeCardExample() {
  // todo: remove mock functionality
  const mockRecipe = {
    id: "1",
    title: "Mediterranean Grain Bowl",
    image: grainBowl,
    prepTime: "25 min",
    servings: 4,
    tags: ["Budget-Friendly", "High Fiber", "Vegetarian"],
    isAntiInflammatory: true,
  };

  return (
    <div className="max-w-sm">
      <RecipeCard 
        recipe={mockRecipe} 
        onClick={() => console.log("Recipe clicked:", mockRecipe.id)} 
      />
    </div>
  );
}
