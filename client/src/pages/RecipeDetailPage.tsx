import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import RecipeDetail from "@/components/RecipeDetail";
import type { Recipe } from "@shared/schema";

export default function RecipeDetailPage() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/recipes/:id");

  const recipeId = params?.id || "";

  const { data: recipe, isLoading, error } = useQuery<Recipe>({
    queryKey: ["/api/recipes", recipeId],
    queryFn: async () => {
      const res = await fetch(`/api/recipes/${recipeId}`);
      if (!res.ok) throw new Error("Failed to fetch recipe");
      return res.json();
    },
    enabled: !!recipeId,
  });

  if (isLoading) {
    return (
      <div className="pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
          <Button
            variant="ghost"
            onClick={() => setLocation("/recipes")}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to recipes
          </Button>
          
          <Skeleton className="w-full h-64 md:h-80 rounded-lg mb-6" />
          <Skeleton className="h-10 w-3/4 mb-4" />
          <div className="flex gap-4 mb-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Recipe not found
        </h1>
        <p className="text-muted-foreground mb-6">
          We couldn't find the recipe you're looking for.
        </p>
        <Button
          onClick={() => setLocation("/recipes")}
          data-testid="button-browse-recipes"
        >
          Browse all recipes
        </Button>
      </div>
    );
  }

  const recipeDetailData = {
    id: recipe.id,
    title: recipe.title,
    shortDescription: recipe.shortDescription || undefined,
    image: recipe.image || "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime || undefined,
    servings: recipe.servings,
    baseServings: recipe.baseServings ?? 4,
    tags: recipe.tags || [],
    ingredients: recipe.ingredients || [],
    ingredientsStructured: recipe.ingredientsStructured as { name: string; amount: number; unit: string; notes?: string }[] | undefined,
    instructions: recipe.instructions || [],
    equipment: recipe.equipment || [],
    benefits: recipe.benefits || undefined,
    antiInflammatoryBenefits: recipe.antiInflammatoryBenefits || [],
    tips: recipe.tips || undefined,
  };

  return (
    <RecipeDetail 
      recipe={recipeDetailData} 
      onBack={() => setLocation("/recipes")} 
    />
  );
}
