import { useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import RecipeCard, { Recipe } from "@/components/RecipeCard";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";
import soupImage from "@assets/generated_images/hearty_vegetable_soup_dish.png";
import stirFryImage from "@assets/generated_images/colorful_vegetable_stir-fry.png";
import oatsImage from "@assets/generated_images/overnight_oats_breakfast_jar.png";

/* =============================================================================
   FILTER GROUP DEFINITIONS
   Each filter group contains related filter options.
   Within a group: OR logic (match any selected value)
   Across groups: AND logic (must match all active groups)
   ============================================================================= */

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

// Type for tracking selected filters per group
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
  
  // Track selected filters for each group separately
  const [selectedFilters, setSelectedFilters] = useState<FilterSelections>({
    mealType: [],
    budgetLevel: [],
    dietary: [],
    cookingStyle: [],
    nutrition: [],
  });

  // Handle toggling a filter within a specific group
  const handleFilterChange = (group: keyof FilterSelections, filter: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [group]: prev[group].includes(filter)
        ? prev[group].filter((f) => f !== filter)
        : [...prev[group], filter],
    }));
  };

  // Clear all filters
  const handleClearAll = () => {
    setSelectedFilters({
      mealType: [],
      budgetLevel: [],
      dietary: [],
      cookingStyle: [],
      nutrition: [],
    });
  };

  // Check if any filters are active
  const hasActiveFilters = Object.values(selectedFilters).some(
    (group) => group.length > 0
  );

  /* ===========================================================================
     FILTERING LOGIC: AND across groups, OR within groups
     
     - Each filter group is evaluated independently
     - Within a group: recipe matches if it has AT LEAST ONE of the selected values
     - Across groups: recipe must match ALL active groups (AND logic)
     - If a group has no selections, it doesn't restrict results
     =========================================================================== */
  const filteredRecipes = allRecipes.filter((recipe) => {
    // Search filter: matches title or any tag
    const matchesSearch =
      searchQuery === "" ||
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    // Meal Type group: OR within group (match any selected meal type)
    // If no meal types selected, this group passes (doesn't restrict)
    const matchesMealType =
      selectedFilters.mealType.length === 0 ||
      selectedFilters.mealType.includes(recipe.mealType || "");

    // Budget Level group: OR within group
    // If no budget levels selected, this group passes
    const matchesBudget =
      selectedFilters.budgetLevel.length === 0 ||
      selectedFilters.budgetLevel.includes(recipe.budgetLevel || "");

    // Dietary group: OR within group (match any selected dietary tag)
    // Recipe matches if it has at least one of the selected dietary options
    const matchesDietary =
      selectedFilters.dietary.length === 0 ||
      selectedFilters.dietary.some((tag) =>
        (recipe.dietaryTags || []).includes(tag)
      );

    // Cooking Style group: OR within group
    // Check both timeCategory and tags for cooking style matches
    const matchesCookingStyle =
      selectedFilters.cookingStyle.length === 0 ||
      selectedFilters.cookingStyle.includes(recipe.timeCategory || "") ||
      selectedFilters.cookingStyle.some((style) => recipe.tags.includes(style));

    // Nutrition group: OR within group
    // Check tags for nutrition-related filters
    const matchesNutrition =
      selectedFilters.nutrition.length === 0 ||
      selectedFilters.nutrition.some((tag) => recipe.tags.includes(tag));

    // AND across all groups: recipe must pass ALL group filters
    return (
      matchesSearch &&
      matchesMealType &&
      matchesBudget &&
      matchesDietary &&
      matchesCookingStyle &&
      matchesNutrition
    );
  });

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Healthy Recipes
        </h1>

        {/* Search Input */}
        <div className="mb-4">
          <div className="relative">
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
        </div>

        {/* Filter Groups */}
        <div className="mb-6 space-y-4">
          {/* Clear all button */}
          {hasActiveFilters && (
            <button
              onClick={handleClearAll}
              className="text-sm text-muted-foreground hover:text-foreground"
              data-testid="button-clear-all-filters"
            >
              Clear all filters
            </button>
          )}

          {/* Render each filter group */}
          {(Object.keys(filterGroups) as Array<keyof typeof filterGroups>).map(
            (groupKey) => {
              const group = filterGroups[groupKey];
              return (
                <div key={groupKey}>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.options.map((option) => {
                      const isSelected = selectedFilters[groupKey].includes(option);
                      return (
                        <Badge
                          key={option}
                          variant={isSelected ? "default" : "outline"}
                          className={`cursor-pointer h-9 px-4 text-sm ${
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
                </div>
              );
            }
          )}
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-4">
          Showing {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? "s" : ""}
        </p>

        {/* Recipe Grid */}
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
