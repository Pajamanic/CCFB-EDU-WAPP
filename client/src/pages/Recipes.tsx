import { useState } from "react";
import { useLocation } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import FilterChips from "@/components/FilterChips";
import RecipeCard, { Recipe } from "@/components/RecipeCard";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";
import soupImage from "@assets/generated_images/hearty_vegetable_soup_dish.png";
import stirFryImage from "@assets/generated_images/colorful_vegetable_stir-fry.png";
import oatsImage from "@assets/generated_images/overnight_oats_breakfast_jar.png";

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
  },
  {
    id: "2",
    title: "Hearty Vegetable Soup",
    image: soupImage,
    prepTime: "30 min",
    servings: 6,
    tags: ["One Pot", "Freezer-Friendly", "Budget-Friendly"],
    isAntiInflammatory: true,
  },
  {
    id: "3",
    title: "Quick Vegetable Stir-Fry",
    image: stirFryImage,
    prepTime: "20 min",
    servings: 4,
    tags: ["Quick", "Dairy-Free", "High Fiber"],
    isAntiInflammatory: true,
  },
  {
    id: "4",
    title: "Overnight Oats with Berries",
    image: oatsImage,
    prepTime: "5 min",
    servings: 1,
    tags: ["Breakfast", "No-Cook", "Quick"],
    isAntiInflammatory: true,
  },
  {
    id: "5",
    title: "Black Bean Tacos",
    image: grainBowl,
    prepTime: "15 min",
    servings: 4,
    tags: ["Quick", "Budget-Friendly", "Vegetarian"],
    isAntiInflammatory: true,
  },
  {
    id: "6",
    title: "Lentil Curry",
    image: soupImage,
    prepTime: "35 min",
    servings: 6,
    tags: ["One Pot", "Vegetarian", "High Fiber"],
    isAntiInflammatory: true,
  },
];

const filterOptions = [
  "Quick",
  "Budget-Friendly",
  "Vegetarian",
  "Dairy-Free",
  "One Pot",
  "High Fiber",
  "Breakfast",
  "Freezer-Friendly",
];

export default function Recipes() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const handleFilterChange = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredRecipes = allRecipes.filter((recipe) => {
    const matchesSearch =
      searchQuery === "" ||
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesFilters =
      selectedFilters.length === 0 ||
      selectedFilters.some((filter) => recipe.tags.includes(filter));

    return matchesSearch && matchesFilters;
  });

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Healthy Recipes
        </h1>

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

        <div className="mb-6">
          <FilterChips
            filters={filterOptions}
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onClearAll={() => setSelectedFilters([])}
          />
        </div>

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
