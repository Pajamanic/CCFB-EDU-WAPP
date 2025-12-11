import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Leaf } from "lucide-react";

export interface Recipe {
  id: string;
  title: string;
  shortDescription?: string;
  image: string;
  time: string;  // Total time to display on card (prep + cook)
  servings: number;
  tags: string[];
  isAntiInflammatory?: boolean;
  mealType?: string;
  budgetLevel?: string;
  dietaryTags?: string[];
  timeCategory?: string;
  antiInflammatoryBenefits?: string[];
}

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export default function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <Card 
      className="overflow-hidden hover-elevate cursor-pointer group"
      onClick={onClick}
      data-testid={`card-recipe-${recipe.id}`}
    >
      <div className="aspect-video relative overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {recipe.isAntiInflammatory && (
          <div className="absolute top-2 right-2">
            <Badge className="bg-primary/90 text-primary-foreground gap-1">
              <Leaf className="h-3 w-3" />
              Anti-Inflammatory
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">
          {recipe.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {recipe.time}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {recipe.servings} servings
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {recipe.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
