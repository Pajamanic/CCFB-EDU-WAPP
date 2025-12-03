import { useLocation } from "wouter";
import { UtensilsCrossed, MapPin, BookOpen } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import QuickNavCard from "@/components/QuickNavCard";
import RecipeCard, { Recipe } from "@/components/RecipeCard";
import grainBowl from "@assets/generated_images/mediterranean_grain_bowl_dish.png";
import soupImage from "@assets/generated_images/hearty_vegetable_soup_dish.png";
import stirFryImage from "@assets/generated_images/colorful_vegetable_stir-fry.png";
import oatsImage from "@assets/generated_images/overnight_oats_breakfast_jar.png";

// todo: remove mock functionality
const featuredRecipes: Recipe[] = [
  {
    id: "1",
    title: "Mediterranean Grain Bowl",
    image: grainBowl,
    prepTime: "25 min",
    servings: 4,
    tags: ["Budget-Friendly", "High Fiber"],
    isAntiInflammatory: true,
  },
  {
    id: "2",
    title: "Hearty Vegetable Soup",
    image: soupImage,
    prepTime: "30 min",
    servings: 6,
    tags: ["One Pot", "Freezer-Friendly"],
    isAntiInflammatory: true,
  },
  {
    id: "3",
    title: "Quick Vegetable Stir-Fry",
    image: stirFryImage,
    prepTime: "20 min",
    servings: 4,
    tags: ["Quick", "Dairy-Free"],
    isAntiInflammatory: true,
  },
  {
    id: "4",
    title: "Overnight Oats",
    image: oatsImage,
    prepTime: "5 min",
    servings: 1,
    tags: ["Breakfast", "No-Cook"],
    isAntiInflammatory: true,
  },
];

const quickNavItems = [
  {
    title: "Healthy Recipes",
    description: "Easy, affordable recipes that fight inflammation and taste great.",
    icon: UtensilsCrossed,
    href: "/recipes",
  },
  {
    title: "Find Food Near You",
    description: "Locate food pantries, farmers markets, and CCFB partners in Chester County.",
    icon: MapPin,
    href: "/resources",
  },
  {
    title: "Learn About Eating Well",
    description: "Simple tips for anti-inflammatory eating on any budget.",
    icon: BookOpen,
    href: "/learn",
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="pt-4 md:pt-6 pb-20 md:pb-8">
      <HeroSection
        onSearch={(query) => {
          console.log("Search:", query);
          setLocation(`/recipes?q=${encodeURIComponent(query)}`);
        }}
        onExploreRecipes={() => setLocation("/recipes")}
        onFindResources={() => setLocation("/resources")}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Get Started
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {quickNavItems.map((item) => (
              <QuickNavCard
                key={item.href}
                {...item}
                onClick={() => setLocation(item.href)}
              />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6 gap-4">
            <h2 className="text-2xl font-bold text-foreground">
              Featured Recipes
            </h2>
            <button
              onClick={() => setLocation("/recipes")}
              className="text-primary font-medium text-sm hover:underline whitespace-nowrap"
              data-testid="link-view-all-recipes"
            >
              View All
            </button>
          </div>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {featuredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setLocation(`/recipes/${recipe.id}`)}
              />
            ))}
          </div>
        </section>
      </div>

      <footer className="border-t border-border mt-12 py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p className="mb-2">
            Chester County Food Bank - Helping our neighbors thrive
          </p>
          <p>
            Questions? Call us at{" "}
            <a href="tel:6108736000" className="text-primary hover:underline">
              (610) 873-6000
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
