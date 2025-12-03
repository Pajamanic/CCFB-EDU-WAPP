import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Clock, Users, Leaf, ChefHat, Printer, Share2 } from "lucide-react";

export interface RecipeDetailData {
  id: string;
  title: string;
  shortDescription?: string;
  image: string;
  prepTime: string;
  cookTime?: string;
  servings: number;
  tags: string[];
  ingredients: string[];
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

export default function RecipeDetail({ recipe, onBack }: RecipeDetailProps) {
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
    <article className="pb-20 md:pb-8">
      <div className="relative">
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
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {recipe.servings} servings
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
            </h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-3 text-lg"
                >
                  <input
                    type="checkbox"
                    className="mt-1.5 h-5 w-5 rounded border-input accent-primary"
                    data-testid={`checkbox-ingredient-${index}`}
                  />
                  <span>{ingredient}</span>
                </li>
              ))}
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
            <Card className="p-4 bg-accent">
              <h3 className="font-semibold text-foreground mb-1">
                Helpful Tips
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {recipe.tips}
              </p>
            </Card>
          )}
        </Card>
      </div>
    </article>
  );
}
