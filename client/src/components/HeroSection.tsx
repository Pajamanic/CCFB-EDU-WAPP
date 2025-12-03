import { Button } from "@/components/ui/button";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import heroImage from "@assets/generated_images/community_farmers_market_hero.png";

interface HeroSectionProps {
  onSearch?: (query: string) => void;
  onExploreRecipes?: () => void;
  onFindResources?: () => void;
}

export default function HeroSection({ 
  onSearch, 
  onExploreRecipes, 
  onFindResources 
}: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
    console.log("Hero search:", searchQuery);
  };

  return (
    <section className="relative h-64 md:h-80 overflow-hidden">
      <img
        src={heroImage}
        alt="Community members at a farmers market with fresh produce"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
      
      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-6 flex flex-col justify-end pb-6 md:pb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight">
          Eat Well, Feel Better
        </h1>
        <p className="text-white/90 text-base md:text-lg mb-4 max-w-xl leading-relaxed">
          Discover anti-inflammatory foods and recipes that are easy to make and good for your body.
        </p>
        
        <form onSubmit={handleSearch} className="mb-4 max-w-md md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search recipes or resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base bg-white/95"
              data-testid="input-hero-search"
            />
          </div>
        </form>

        <div className="flex flex-wrap gap-3">
          <Button 
            size="lg" 
            onClick={onExploreRecipes}
            className="h-12 px-6 text-base font-semibold"
            data-testid="button-explore-recipes"
          >
            Explore Recipes
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={onFindResources}
            className="h-12 px-6 text-base font-semibold bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
            data-testid="button-find-resources"
          >
            Find Food Near You
          </Button>
        </div>
      </div>
    </section>
  );
}
