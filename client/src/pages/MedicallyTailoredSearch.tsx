import { useState, useMemo, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Heart,
  Droplet,
  Activity,
  Scale,
  Leaf,
  Utensils,
  Filter,
  Loader2,
} from "lucide-react";
import { conditionFoodsData } from "@shared/conditionFoods";
import type { Recipe } from "@shared/schema";

/* =============================================================================
   CHESTER COUNTY FOOD BANK - MEDICALLY TAILORED SEARCH PAGE
   
   [PLACEHOLDER - ALL TEXT FOR RD REVIEW]
   This page helps users find foods and recipes based on health conditions.
   All content marked as placeholder until approved by CCFB dietitians.
   
   HOW TO EDIT THIS PAGE:
   - Condition data is in: shared/conditionFoods.ts
   - Recipe data is in: shared/recipesData.ts
   - Update those files to change food lists and recipes
   
   ============================================================================= */

const conditionOptions = [
  { id: "diabetes", label: "Type 2 Diabetes & Prediabetes", icon: Droplet, color: "text-blue-600" },
  { id: "high-blood-pressure", label: "High Blood Pressure", icon: Activity, color: "text-red-600" },
  { id: "heart-cholesterol", label: "Heart & Cholesterol", icon: Heart, color: "text-pink-600" },
  { id: "weight-metabolic", label: "Weight & Metabolic Health", icon: Scale, color: "text-orange-600" },
  { id: "inflammation-joint-pain", label: "Inflammation & Joint Pain", icon: Leaf, color: "text-green-600" },
];

const dietaryOptions = [
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "gluten-free", label: "Gluten-Free" },
];

export default function MedicallyTailoredSearch() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const [selectedCondition, setSelectedCondition] = useState<string>("");
  const [selectedDietary, setSelectedDietary] = useState<string>("");

  // Read condition from URL query parameter on initial load
  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const conditionParam = params.get("condition");
    if (conditionParam) {
      // Validate that the condition exists in our options
      const validCondition = conditionOptions.find(c => c.id === conditionParam);
      if (validCondition) {
        setSelectedCondition(conditionParam);
      }
    }
  }, [searchString]);

  const conditionData = useMemo(() => {
    if (!selectedCondition) return null;
    return conditionFoodsData.find(c => c.conditionId === selectedCondition);
  }, [selectedCondition]);

  // Build query string for API
  const buildQueryString = () => {
    const params = new URLSearchParams();
    if (selectedCondition) params.set("condition", selectedCondition);
    if (selectedDietary) params.set("dietary", selectedDietary);
    return params.toString();
  };

  // Fetch recipes from API with condition/dietary filters
  const { data: filteredRecipes = [], isLoading: recipesLoading } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes", "medically-tailored", selectedCondition, selectedDietary],
    queryFn: async () => {
      if (!selectedCondition) return [];
      const queryString = buildQueryString();
      const url = `/api/recipes?${queryString}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch recipes");
      return res.json();
    },
    enabled: !!selectedCondition,
  });

  const getConditionIcon = (conditionId: string) => {
    const condition = conditionOptions.find(c => c.id === conditionId);
    return condition?.icon || Heart;
  };

  const getConditionLabel = (conditionId: string) => {
    const condition = conditionOptions.find(c => c.id === conditionId);
    return condition?.label || conditionId;
  };

  const handleClearFilters = () => {
    setSelectedCondition("");
    setSelectedDietary("");
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-2" data-testid="heading-medically-tailored">
            Medically Tailored Foods
          </h1>
          <p className="text-green-100 text-base">
            Find foods and recipes that may help with your health condition.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* =====================================================================
            FILTER SECTION
            [PLACEHOLDER - FOR RD REVIEW]
            Dietitians can update condition and dietary options in this file
            ===================================================================== */}
        <Card className="p-4 md:p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-lg font-semibold">Find Foods for Your Needs</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Condition Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Health Condition
              </label>
              <Select value={selectedCondition} onValueChange={setSelectedCondition}>
                <SelectTrigger 
                  className="w-full" 
                  data-testid="select-condition"
                >
                  <SelectValue placeholder="Select a condition..." />
                </SelectTrigger>
                <SelectContent>
                  {conditionOptions.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      <div className="flex items-center gap-2">
                        <option.icon className={`h-4 w-4 ${option.color}`} />
                        <span>{option.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Dietary Restriction Dropdown */}
            <div>
              <label className="block text-sm font-medium mb-2 text-foreground">
                Dietary Preference (optional)
              </label>
              <Select value={selectedDietary} onValueChange={setSelectedDietary}>
                <SelectTrigger 
                  className="w-full" 
                  data-testid="select-dietary"
                >
                  <SelectValue placeholder="Any dietary preference..." />
                </SelectTrigger>
                <SelectContent>
                  {dietaryOptions.map((option) => (
                    <SelectItem key={option.id} value={option.id}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {(selectedCondition || selectedDietary) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="mt-4 text-muted-foreground"
              data-testid="button-clear-filters"
            >
              Clear filters
            </Button>
          )}
        </Card>

        {/* No Selection State */}
        {!selectedCondition && (
          <Card className="p-8 text-center">
            <Utensils className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Select a Health Condition</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Choose a health condition above to see recommended foods and recipe suggestions.
            </p>
          </Card>
        )}

        {/* Results */}
        {selectedCondition && conditionData && (
          <div className="space-y-6">
            {/* =====================================================================
                FOOD GUIDANCE SECTIONS (COLLAPSIBLE)
                [PLACEHOLDER - FOR RD REVIEW]
                Food lists can be updated in: shared/conditionFoods.ts
                ===================================================================== */}
            <Accordion type="multiple" className="space-y-3">
              {/* Recommended Foods Accordion */}
              <AccordionItem value="recommended-foods" className="border rounded-lg overflow-hidden">
                <AccordionTrigger 
                  className="px-4 py-3 hover:no-underline bg-green-50 dark:bg-green-950/20"
                  data-testid="accordion-recommended-foods"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="text-lg font-bold text-foreground" data-testid="heading-recommended-foods">
                      Recommended Foods
                    </span>
                    <Badge variant="secondary" className="ml-2">
                      {conditionData.recommendedFoods.length}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-2">
                  <p className="text-muted-foreground mb-4">
                    {conditionData.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {conditionData.recommendedFoods.map((food, index) => (
                      <Card 
                        key={index} 
                        className="p-4 border-l-4 border-l-green-500 bg-green-50 dark:bg-green-950/20"
                        data-testid={`card-recommended-food-${index}`}
                      >
                        <h4 className="font-medium text-foreground">{food.name}</h4>
                        {food.notes && (
                          <p className="text-sm text-muted-foreground mt-1">{food.notes}</p>
                        )}
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Foods to Limit Accordion */}
              <AccordionItem value="foods-to-limit" className="border rounded-lg overflow-hidden">
                <AccordionTrigger 
                  className="px-4 py-3 hover:no-underline bg-amber-50 dark:bg-amber-950/20"
                  data-testid="accordion-foods-to-limit"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-600" />
                    <span className="text-lg font-bold text-foreground" data-testid="heading-foods-to-limit">
                      Foods to Limit
                    </span>
                    <Badge variant="secondary" className="ml-2">
                      {conditionData.limitFoods.length}
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {conditionData.limitFoods.map((food, index) => (
                      <Card 
                        key={index} 
                        className="p-4 border-l-4 border-l-amber-500 bg-amber-50 dark:bg-amber-950/20"
                        data-testid={`card-limit-food-${index}`}
                      >
                        <h4 className="font-medium text-foreground">{food.name}</h4>
                        {food.notes && (
                          <p className="text-sm text-muted-foreground mt-1">{food.notes}</p>
                        )}
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* =====================================================================
                RECIPE SUGGESTIONS SECTION
                [PLACEHOLDER - FOR RD REVIEW]
                Recipes can be updated in: shared/recipesData.ts
                Add conditionTags to recipes to include them in search results
                ===================================================================== */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Utensils className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-bold text-foreground" data-testid="heading-recipe-suggestions">
                  Recipe Suggestions
                </h2>
                {filteredRecipes.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filteredRecipes.length} recipes
                  </Badge>
                )}
              </div>

              {recipesLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[1, 2].map((i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="aspect-video w-full" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : filteredRecipes.length === 0 ? (
                <Card className="p-6 text-center">
                  <Utensils className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground" data-testid="text-no-recipes-message">
                    No recipes match this combination yet. Try choosing a different condition or removing a dietary restriction.
                  </p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredRecipes.map((recipe) => (
                    <Card 
                      key={recipe.id} 
                      className="overflow-hidden hover-elevate cursor-pointer"
                      onClick={() => setLocation(`/recipes/${recipe.id}`)}
                      data-testid={`card-recipe-${recipe.id}`}
                    >
                      <div className="aspect-video relative">
                        <img 
                          src={recipe.image || ""} 
                          alt={recipe.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 flex flex-wrap gap-1 justify-end">
                          {(recipe.dietaryTags || []).slice(0, 2).map((tag) => (
                            <Badge 
                              key={tag} 
                              variant="secondary" 
                              className="text-xs bg-white/90 dark:bg-black/90"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-foreground mb-1">
                          {recipe.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {recipe.shortDescription}
                        </p>
                        
                        {/* Condition Tags */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {(recipe.conditions || []).slice(0, 3).map((condition) => {
                            const ConditionIcon = getConditionIcon(condition);
                            return (
                              <Badge 
                                key={condition} 
                                variant="outline" 
                                className="text-xs"
                              >
                                <ConditionIcon className="h-3 w-3 mr-1" />
                                {getConditionLabel(condition).split(' ')[0]}
                              </Badge>
                            );
                          })}
                          {(recipe.conditions || []).length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{(recipe.conditions || []).length - 3} more
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{recipe.prepTime} prep</span>
                          <span className="flex items-center gap-1">
                            View recipe <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Link to full recipes page */}
            <div className="text-center pt-4">
              <Button 
                variant="outline" 
                onClick={() => setLocation("/recipes")}
                data-testid="button-view-all-recipes"
              >
                Browse All Recipes
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* =====================================================================
            DISCLAIMER
            [PLACEHOLDER - FOR RD REVIEW]
            Update disclaimer text as needed
            ===================================================================== */}
        <Card className="p-4 mt-8 bg-muted/50">
          <p className="text-sm text-muted-foreground text-center">
            <strong>Note:</strong> This information is for general education only and is not medical advice. 
            Talk to your doctor or a registered dietitian for personalized nutrition guidance. 
            Chester County Food Bank can connect you with local resources including registered dietitians 
            through the Academy of Nutrition & Dietetics.
          </p>
        </Card>
      </div>
    </div>
  );
}
