import { useLocation } from "wouter";
import { UtensilsCrossed, BookOpen } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import QuickNavCard from "@/components/QuickNavCard";
import RecipeCard, { Recipe } from "@/components/RecipeCard";
import { recipesData, RecipeData } from "@shared/recipesData";

// Helper to convert RecipeData to Recipe format for RecipeCard
function toRecipe(r: RecipeData): Recipe {
  return {
    id: r.id,
    title: r.title,
    shortDescription: r.shortDescription,
    image: r.image,
    time: r.totalTime || r.prepTime,
    servings: r.servings,
    tags: r.tags,
    isAntiInflammatory: r.antiInflammatoryBenefits && r.antiInflammatoryBenefits.length > 0,
    mealType: r.mealType,
    budgetLevel: r.budgetLevel,
    dietaryTags: r.dietaryTags,
    timeCategory: r.timeCategory,
    antiInflammatoryBenefits: r.antiInflammatoryBenefits,
  };
}

// Get one featured recipe per health condition for variety on the home page
// Uses a Set to track used IDs and ensure no duplicates
const conditionOrder = ["diabetes", "high-blood-pressure", "heart-cholesterol", "weight-metabolic", "inflammation-joint-pain"];
const featuredRecipeData: RecipeData[] = [];
const usedIds = new Set<string>();

conditionOrder.forEach((conditionKey) => {
  const match = recipesData.find(
    (recipe) =>
      recipe.conditions?.includes(conditionKey) &&
      !usedIds.has(recipe.id)
  );
  if (match) {
    featuredRecipeData.push(match);
    usedIds.add(match.id);
  }
});

// Fallback: fill to at least 4 cards if conditions didn't provide enough unique recipes
if (featuredRecipeData.length < 4) {
  recipesData.forEach((recipe) => {
    if (!usedIds.has(recipe.id) && featuredRecipeData.length < 4) {
      featuredRecipeData.push(recipe);
      usedIds.add(recipe.id);
    }
  });
}

const featuredRecipes: Recipe[] = featuredRecipeData.map(toRecipe);

const quickNavItems = [
  {
    title: "Healthy Recipes",
    description: "Easy, affordable recipes that fight inflammation and taste great.",
    icon: UtensilsCrossed,
    href: "/recipes",
  },
  {
    title: "Learn About Eating Well",
    description: "Simple tips for anti-inflammatory eating and managing health conditions.",
    icon: BookOpen,
    href: "/learn",
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="pb-20 md:pb-8">
      <HeroSection
        onSearch={(query) => {
          console.log("Search:", query);
          setLocation(`/recipes?q=${encodeURIComponent(query)}`);
        }}
        onExploreRecipes={() => setLocation("/recipes")}
        onLearn={() => setLocation("/learn")}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Get Started
          </h2>
          <div className="grid gap-4 md:grid-cols-2 max-w-2xl">
            {quickNavItems.map((item) => (
              <QuickNavCard
                key={item.href}
                {...item}
                onClick={() => setLocation(item.href)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold text-foreground">
              Featured Recipes
            </h2>
            <button
              onClick={() => setLocation("/recipes")}
              className="text-primary font-medium text-sm hover:underline whitespace-nowrap"
              data-testid="link-view-all-recipes"
            >
              View All
            </button>
          </div>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {featuredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setLocation(`/recipes/${recipe.id}`)}
              />
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-border mt-12 py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">
            Chester County Food Bank - Helping our neighbors thrive
          </p>
          <p>
            Questions? Call us at{" "}
            <a href="tel:6108736000" className="text-primary hover:underline">
              (610) 873-6000
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
