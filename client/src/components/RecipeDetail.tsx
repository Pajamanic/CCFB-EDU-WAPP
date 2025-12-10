import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Clock, Users, Leaf, ChefHat, Printer, Share2 } from "lucide-react";

/* -----------------------------------------------------------------------------
   STRUCTURED INGREDIENT TYPE
   Used for scaling calculations. Each ingredient has a numeric amount.
   ----------------------------------------------------------------------------- */
export interface StructuredIngredient {
  name: string;
  amount: number;
  unit: string;
  notes?: string;
}

export interface RecipeDetailData {
  id: string;
  title: string;
  shortDescription?: string;
  image: string;
  prepTime: string;
  cookTime?: string;
  servings: number;
  baseServings: number;  // Reference serving size for ingredient scaling
  tags: string[];
  ingredients: string[];
  ingredientsStructured?: StructuredIngredient[];  // Structured data for scaling
  instructions: string[];
  equipment: string[];
  benefits?: string;
  antiInflammatoryBenefits?: string[];
  tips?: string;
}

interface RecipeDetailProps {
  recipe: RecipeDetailData;
  onBack?: () => void;
}

/* -----------------------------------------------------------------------------
   HELPER: Format a numeric amount for display
   - Whole numbers shown without decimals (e.g., "2")
   - Values >= 1 shown with 1 decimal place (e.g., "1.5")
   - Values < 1 shown with 2 decimal places (e.g., "0.25")
   ----------------------------------------------------------------------------- */
function formatAmount(value: number): string {
  if (Number.isNaN(value)) return "";
  if (Math.abs(value - Math.round(value)) < 0.001) {
    return Math.round(value).toString();
  }
  if (value >= 1) {
    return value.toFixed(1);
  }
  return value.toFixed(2);
}

/* -----------------------------------------------------------------------------
   SERVING SIZE SCALING
   
   - baseServings: The original serving size stored in the recipe data
   - servings: The user-selected serving size (controlled by state)
   - The ingredient amounts are scaled by the ratio: servings / baseServings
   ----------------------------------------------------------------------------- */

export default function RecipeDetail({ recipe, onBack }: RecipeDetailProps) {
  // Initialize serving size to the recipe's base serving size
  const [servings, setServings] = useState(recipe.baseServings ?? 4);

  const handleServingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      setServings(1); // Default to 1 if cleared
      return;
    }
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed)) {
      setServings(Math.max(1, parsed)); // Clamp to minimum of 1
    }
  };

  // Calculate scaling factor for ingredients
  const scaleFactor = servings / (recipe.baseServings ?? 4);

  // Scale an ingredient amount and format for display
  const scaleIngredient = (ingredient: StructuredIngredient): string => {
    const scaledAmount = ingredient.amount * scaleFactor;
    let result = `${formatAmount(scaledAmount)} ${ingredient.unit} ${ingredient.name}`;
    if (ingredient.notes) {
      result += `, ${ingredient.notes}`;
    }
    return result;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: recipe.title,
        text: `Check out this recipe: ${recipe.title}`,
        url: window.location.href,
      });
    } else {
      console.log("Share recipe:", recipe.title);
    }
  };

  return (
    <article className="pb-20 md:pb-8 print-container">
      {/* Screen-only hero image section */}
      <div className="relative no-print">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-56 md:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/90 hover:bg-white text-foreground"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/90 hover:bg-white text-foreground"
            onClick={handlePrint}
            data-testid="button-print"
          >
            <Printer className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/90 hover:bg-white text-foreground"
            onClick={handleShare}
            data-testid="button-share"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-6 -mt-8 relative">
        <Card className="p-6">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {recipe.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Prep: {recipe.prepTime}
            </span>
            {recipe.cookTime && (
              <span className="flex items-center gap-1">
                <ChefHat className="h-4 w-4" />
                Cook: {recipe.cookTime}
              </span>
            )}
            <span className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <label htmlFor="servings-input" className="sr-only">Servings</label>
              <Input
                id="servings-input"
                type="number"
                min="1"
                value={servings}
                onChange={handleServingsChange}
                className="w-16 h-8 text-center font-medium"
                data-testid="input-servings"
              />
              <span>servings</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {recipe.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          {/* 
            ANTI-INFLAMMATORY BENEFITS SECTION
            Displays health benefits as a simple bullet list.
            Uses low-literacy friendly language.
            [CCFB DIETITIAN REVIEW] markers indicate content for dietitian approval.
          */}
          {recipe.antiInflammatoryBenefits && recipe.antiInflammatoryBenefits.length > 0 ? (
            <Card className="p-4 bg-primary/5 border-primary/20 mb-6" data-testid="section-benefits">
              <div className="flex items-start gap-3">
                <Leaf className="h-5 w-5 text-primary shrink-0 mt-1" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-3">
                    Why This Recipe Is Good For You
                  </h3>
                  <ul className="space-y-2">
                    {recipe.antiInflammatoryBenefits.map((benefit, index) => (
                      <li 
                        key={index}
                        className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                        data-testid={`text-benefit-${index}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ) : recipe.benefits ? (
            <Card className="p-4 bg-primary/5 border-primary/20 mb-6" data-testid="section-benefits">
              <div className="flex items-start gap-3">
                <Leaf className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Why This Recipe Is Good For You
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {recipe.benefits}
                  </p>
                </div>
              </div>
            </Card>
          ) : null}

          {recipe.equipment.length > 0 && (
            <section className="mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-3">
                Equipment Needed
              </h2>
              <ul className="space-y-2">
                {recipe.equipment.map((item, index) => (
                  <li 
                    key={index} 
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">
              Ingredients
              {servings !== (recipe.baseServings ?? 4) && (
                <span className="text-sm font-normal text-muted-foreground ml-2">
                  (adjusted for {servings} servings)
                </span>
              )}
            </h2>
            <ul className="space-y-3">
              {/* 
                INGREDIENT SCALING:
                If structured ingredient data is available, use it for accurate scaling.
                Otherwise, fall back to the pre-formatted string ingredients.
              */}
              {recipe.ingredientsStructured && recipe.ingredientsStructured.length > 0 ? (
                recipe.ingredientsStructured.map((ingredient, index) => (
                  <li 
                    key={index}
                    className="flex items-start gap-3 text-lg"
                  >
                    <input
                      type="checkbox"
                      className="mt-1.5 h-5 w-5 rounded border-input accent-primary"
                      data-testid={`checkbox-ingredient-${index}`}
                    />
                    <span data-testid={`text-ingredient-${index}`}>
                      {scaleIngredient(ingredient)}
                    </span>
                  </li>
                ))
              ) : (
                recipe.ingredients.map((ingredient, index) => (
                  <li 
                    key={index}
                    className="flex items-start gap-3 text-lg"
                  >
                    <input
                      type="checkbox"
                      className="mt-1.5 h-5 w-5 rounded border-input accent-primary"
                      data-testid={`checkbox-ingredient-${index}`}
                    />
                    <span data-testid={`text-ingredient-${index}`}>{ingredient}</span>
                  </li>
                ))
              )}
            </ul>
          </section>

          <section className="mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Instructions
            </h2>
            <ol className="space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-lg leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {recipe.tips && (
            <Card className="p-4 bg-accent no-print">
              <h3 className="font-semibold text-foreground mb-1">
                Helpful Tips
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {recipe.tips}
              </p>
            </Card>
          )}

          {/* Print-only: Tips section without card styling */}
          {recipe.tips && (
            <div className="hidden print:block mt-6" aria-hidden="true">
              <h3 className="font-semibold text-foreground mb-1">
                Helpful Tips
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {recipe.tips}
              </p>
            </div>
          )}

          {/* Print footer - only visible when printing */}
          <footer className="print-footer hidden" aria-label="Print footer">
            <p>
              Educational only — consult a healthcare provider for personal needs.
            </p>
            <p className="mt-1">
              Recipe prepared for {servings} serving{servings !== 1 ? 's' : ''}.
            </p>
          </footer>
        </Card>

        {/* Print Recipe button - visible on screen below the card */}
        <div className="mt-4 flex justify-center no-print">
          <Button
            variant="outline"
            onClick={handlePrint}
            className="flex items-center gap-2"
            data-testid="button-print-recipe"
          >
            <Printer className="h-4 w-4" />
            Print Recipe
          </Button>
        </div>
      </div>
    </article>
  );
}
