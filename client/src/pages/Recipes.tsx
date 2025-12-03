import { useState } from "react";
import { useLocation } from "wouter";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import RecipeCard, { Recipe } from "@/components/RecipeCard";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";
import soupImage from "@assets/generated_images/hearty_vegetable_soup_dish.png";
import stirFryImage from "@assets/generated_images/colorful_vegetable_stir-fry.png";
import oatsImage from "@assets/generated_images/overnight_oats_breakfast_jar.png";

const filterGroups = {
  mealType: {
    label: "Meal Type",
    options: ["Breakfast", "Lunch", "Dinner", "Snack"],
  },
  budgetLevel: {
    label: "Budget",
    options: ["Budget-Friendly"],
  },
  dietary: {
    label: "Dietary",
    options: ["Vegetarian", "Dairy-Free", "Gluten-Friendly"],
  },
  cookingStyle: {
    label: "Cooking Style",
    options: ["Quick", "One Pot", "No-Cook", "Freezer-Friendly"],
  },
  nutrition: {
    label: "Nutrition",
    options: ["High Fiber", "High Protein"],
  },
};

// todo: remove mock functionality
const allRecipes: Recipe[] = [
  {
    id: "1",
    title: "Mediterranean Grain Bowl",
    image: grainBowl,
    prepTime: "25 min",
    servings: 4,
    tags: ["Budget-Friendly", "High Fiber", "Vegetarian"],
    isAntiInflammatory: true,
    mealType: "Lunch",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian"],
    timeCategory: "Quick",
  },
  {
    id: "2",
    title: "Hearty Vegetable Soup",
    image: soupImage,
    prepTime: "30 min",
    servings: 6,
    tags: ["One Pot", "Freezer-Friendly", "Budget-Friendly"],
    isAntiInflammatory: true,
    mealType: "Dinner",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian", "Dairy-Free"],
    timeCategory: "One Pot",
  },
  {
    id: "3",
    title: "Quick Vegetable Stir-Fry",
    image: stirFryImage,
    prepTime: "20 min",
    servings: 4,
    tags: ["Quick", "Dairy-Free", "High Fiber"],
    isAntiInflammatory: true,
    mealType: "Dinner",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Dairy-Free", "Vegetarian"],
    timeCategory: "Quick",
  },
  {
    id: "4",
    title: "Overnight Oats with Berries",
    image: oatsImage,
    prepTime: "5 min",
    servings: 1,
    tags: ["Breakfast", "No-Cook", "Quick"],
    isAntiInflammatory: true,
    mealType: "Breakfast",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian"],
    timeCategory: "No-Cook",
  },
  {
    id: "5",
    title: "Black Bean Tacos",
    image: grainBowl,
    prepTime: "15 min",
    servings: 4,
    tags: ["Quick", "Budget-Friendly", "Vegetarian"],
    isAntiInflammatory: true,
    mealType: "Dinner",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian", "Dairy-Free"],
    timeCategory: "Quick",
  },
  {
    id: "6",
    title: "Lentil Curry",
    image: soupImage,
    prepTime: "35 min",
    servings: 6,
    tags: ["One Pot", "Vegetarian", "High Fiber"],
    isAntiInflammatory: true,
    mealType: "Dinner",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian", "Dairy-Free", "Gluten-Friendly"],
    timeCategory: "One Pot",
  },
  {
    id: "7",
    title: "Berry Smoothie Bowl",
    image: oatsImage,
    prepTime: "10 min",
    servings: 1,
    tags: ["Breakfast", "No-Cook", "Quick", "Dairy-Free"],
    isAntiInflammatory: true,
    mealType: "Breakfast",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Dairy-Free", "Vegetarian"],
    timeCategory: "No-Cook",
  },
  {
    id: "8",
    title: "Hummus Veggie Wrap",
    image: grainBowl,
    prepTime: "10 min",
    servings: 2,
    tags: ["Lunch", "Quick", "Vegetarian"],
    isAntiInflammatory: true,
    mealType: "Lunch",
    budgetLevel: "Budget-Friendly",
    dietaryTags: ["Vegetarian", "Dairy-Free"],
    timeCategory: "Quick",
  },
];

type FilterSelections = {
  mealType: string[];
  budgetLevel: string[];
  dietary: string[];
  cookingStyle: string[];
  nutrition: string[];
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
    nutrition: [],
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
      nutrition: [],
    });
  };

  const activeFilterCount = Object.values(selectedFilters).flat().length;

  const filteredRecipes = allRecipes.filter((recipe) => {
    const matchesSearch =
      searchQuery === "" ||
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesMealType =
      selectedFilters.mealType.length === 0 ||
      selectedFilters.mealType.includes(recipe.mealType || "");

    const matchesBudget =
      selectedFilters.budgetLevel.length === 0 ||
      selectedFilters.budgetLevel.includes(recipe.budgetLevel || "");

    const matchesDietary =
      selectedFilters.dietary.length === 0 ||
      selectedFilters.dietary.some((tag) =>
        (recipe.dietaryTags || []).includes(tag)
      );

    const matchesCookingStyle =
      selectedFilters.cookingStyle.length === 0 ||
      selectedFilters.cookingStyle.includes(recipe.timeCategory || "") ||
      selectedFilters.cookingStyle.some((style) => recipe.tags.includes(style));

    const matchesNutrition =
      selectedFilters.nutrition.length === 0 ||
      selectedFilters.nutrition.some((tag) => recipe.tags.includes(tag));

    return (
      matchesSearch &&
      matchesMealType &&
      matchesBudget &&
      matchesDietary &&
      matchesCookingStyle &&
      matchesNutrition
    );
  });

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
                        {option}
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

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Healthy Recipes
        </h1>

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
                  {filter}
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

        <p className="text-sm text-muted-foreground mb-4">
          Showing {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? "s" : ""}
        </p>

        {filteredRecipes.length === 0 ? (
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
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setLocation(`/recipes/${recipe.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
