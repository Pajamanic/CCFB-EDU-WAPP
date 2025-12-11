import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, X, ChevronDown, Loader2, Heart, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Card } from "@/components/ui/card";
import RecipeCard from "@/components/RecipeCard";
import type { Recipe } from "@shared/schema";

const filterGroups = {
  mealType: {
    label: "Meal Type",
    options: ["breakfast", "lunch", "dinner", "snack"],
    displayLabels: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" },
  },
  budgetLevel: {
    label: "Budget",
    options: ["budget-friendly", "moderate"],
    displayLabels: { "budget-friendly": "Budget-Friendly", moderate: "Moderate" },
  },
  dietary: {
    label: "Dietary",
    options: ["vegetarian", "vegan", "gluten-free"],
    displayLabels: { vegetarian: "Vegetarian", vegan: "Vegan", "gluten-free": "Gluten-Free" },
  },
  cookingStyle: {
    label: "Cooking Style",
    options: ["quick", "no-cook", "batch-cooking"],
    displayLabels: { quick: "Quick", "no-cook": "No-Cook", "batch-cooking": "Batch Cooking" },
  },
};

type FilterSelections = {
  mealType: string[];
  budgetLevel: string[];
  dietary: string[];
  cookingStyle: string[];
};

export default function Recipes() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  
  const [selectedFilters, setSelectedFilters] = useState<FilterSelections>({
    mealType: [],
    budgetLevel: [],
    dietary: [],
    cookingStyle: [],
  });

  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedFilters.mealType.length) params.set("mealType", selectedFilters.mealType.join(","));
    if (selectedFilters.budgetLevel.length) params.set("budgetLevel", selectedFilters.budgetLevel.join(","));
    if (selectedFilters.dietary.length) params.set("dietary", selectedFilters.dietary.join(","));
    if (selectedFilters.cookingStyle.length) params.set("cookingStyle", selectedFilters.cookingStyle.join(","));
    return params.toString();
  };

  const { data: recipes, isLoading, error } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes", searchQuery, selectedFilters],
    queryFn: async () => {
      const queryString = buildQueryString();
      const url = queryString ? `/api/recipes?${queryString}` : "/api/recipes";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch recipes");
      return res.json();
    },
  });

  const handleFilterChange = (group: keyof FilterSelections, filter: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [group]: prev[group].includes(filter)
        ? prev[group].filter((f) => f !== filter)
        : [...prev[group], filter],
    }));
  };

  const handleClearAll = () => {
    setSelectedFilters({
      mealType: [],
      budgetLevel: [],
      dietary: [],
      cookingStyle: [],
    });
  };

  const activeFilterCount = Object.values(selectedFilters).flat().length;

  const getDisplayLabel = (group: keyof typeof filterGroups, value: string) => {
    return filterGroups[group].displayLabels[value as keyof typeof filterGroups[typeof group]["displayLabels"]] || value;
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {activeFilterCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClearAll}
          className="w-full justify-start text-muted-foreground"
          data-testid="button-clear-all-filters"
        >
          <X className="h-4 w-4 mr-2" />
          Clear all filters ({activeFilterCount})
        </Button>
      )}

      {(Object.keys(filterGroups) as Array<keyof typeof filterGroups>).map(
        (groupKey) => {
          const group = filterGroups[groupKey];
          const selectedCount = selectedFilters[groupKey].length;
          
          return (
            <Collapsible key={groupKey} defaultOpen>
              <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground">
                <span>
                  {group.label}
                  {selectedCount > 0 && (
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {selectedCount}
                    </Badge>
                  )}
                </span>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </CollapsibleTrigger>
              <CollapsibleContent className="pt-2">
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const isSelected = selectedFilters[groupKey].includes(option);
                    return (
                      <Badge
                        key={option}
                        variant={isSelected ? "default" : "outline"}
                        className={`cursor-pointer h-8 px-3 text-sm ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "bg-background hover:bg-accent"
                        }`}
                        onClick={() => handleFilterChange(groupKey, option)}
                        data-testid={`filter-${groupKey}-${option.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {getDisplayLabel(groupKey, option)}
                      </Badge>
                    );
                  })}
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        }
      )}
    </div>
  );

  const RecipeCardSkeleton = () => (
    <div className="rounded-lg border bg-card overflow-hidden">
      <Skeleton className="aspect-video w-full" />
      <div className="p-4">
        <Skeleton className="h-6 w-3/4 mb-2" />
        <div className="flex gap-4 mb-3">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Healthy Recipes
        </h1>

        {/* Medically Tailored Search Link */}
        <Card 
          className="mb-6 p-4 cursor-pointer hover-elevate bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-800"
          onClick={() => setLocation("/medically-tailored")}
          data-testid="card-medically-tailored-link"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center shrink-0">
                <Heart className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Find Foods for Your Health Condition</h3>
                <p className="text-sm text-muted-foreground">
                  Get personalized food recommendations and recipes
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
          </div>
        </Card>

        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
              data-testid="input-recipe-search"
            />
          </div>
          
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="outline" 
                className="h-12 px-4 shrink-0"
                data-testid="button-open-filters"
              >
                <SlidersHorizontal className="h-5 w-5 mr-2" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 sm:w-96">
              <SheetHeader>
                <SheetTitle>Filter Recipes</SheetTitle>
              </SheetHeader>
              <div className="mt-6 overflow-y-auto max-h-[calc(100vh-120px)]">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(selectedFilters).map(([group, filters]) =>
              filters.map((filter) => (
                <Badge
                  key={`${group}-${filter}`}
                  variant="secondary"
                  className="h-7 pl-3 pr-1 gap-1"
                >
                  {getDisplayLabel(group as keyof typeof filterGroups, filter)}
                  <button
                    onClick={() => handleFilterChange(group as keyof FilterSelections, filter)}
                    className="ml-1 p-1 hover:bg-background/50 rounded"
                    data-testid={`remove-filter-${filter.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))
            )}
          </div>
        )}

        {error ? (
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-2">
              Unable to load recipes
            </p>
            <p className="text-sm text-muted-foreground">
              Please try again later
            </p>
          </div>
        ) : isLoading ? (
          <>
            <p className="text-sm text-muted-foreground mb-4">Loading recipes...</p>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <RecipeCardSkeleton key={i} />
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              Showing {recipes?.length || 0} recipe{(recipes?.length || 0) !== 1 ? "s" : ""}
            </p>

            {recipes?.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg mb-2">
                  No recipes found
                </p>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {recipes?.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={{
                      id: recipe.id,
                      title: recipe.title,
                      image: recipe.image || "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
                      time: recipe.totalTime || recipe.prepTime,
                      servings: recipe.servings,
                      tags: recipe.tags || [],
                      isAntiInflammatory: recipe.isAntiInflammatory || false,
                      mealType: recipe.mealType || undefined,
                      budgetLevel: recipe.budgetLevel || undefined,
                      dietaryTags: recipe.dietaryTags || [],
                      timeCategory: recipe.timeCategory || undefined,
                    }}
                    onClick={() => setLocation(`/recipes/${recipe.id}`)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
