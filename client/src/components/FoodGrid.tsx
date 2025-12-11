import { Card } from "@/components/ui/card";
import ingredientsImage from "@assets/generated_images/anti-inflammatory_ingredients_flatlay.png";

interface FoodItem {
  name: string;
  benefit: string;
  color: string;
}

const antiInflammatoryFoods: FoodItem[] = [
  { name: "Leafy Greens", benefit: "Support heart and eye health with fiber and antioxidants.", color: "bg-green-100 dark:bg-green-900/30" },
  { name: "Berries", benefit: "Support brain health and memory with natural antioxidants.", color: "bg-purple-100 dark:bg-purple-900/30" },
  { name: "Fatty Fish", benefit: "Omega-3 fatty acids", color: "bg-blue-100 dark:bg-blue-900/30" },
  { name: "Olive Oil", benefit: "Healthy fats", color: "bg-yellow-100 dark:bg-yellow-900/30" },
  { name: "Nuts & Seeds", benefit: "Provide healthy fats that support heart health.", color: "bg-amber-100 dark:bg-amber-900/30" },
  { name: "Turmeric", benefit: "Natural anti-inflammatory", color: "bg-orange-100 dark:bg-orange-900/30" },
];

export default function FoodGrid() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg overflow-hidden">
        <img
          src={ingredientsImage}
          alt="Anti-inflammatory foods including leafy greens, salmon, berries, and turmeric"
          className="w-full h-48 md:h-64 object-cover"
        />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {antiInflammatoryFoods.map((food) => (
          <Card 
            key={food.name}
            className={`p-4 ${food.color} border-0`}
            data-testid={`card-food-${food.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <h4 className="font-semibold text-foreground mb-1">{food.name}</h4>
            <p className="text-sm text-muted-foreground">{food.benefit}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
