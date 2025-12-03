import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Link } from "wouter";

interface HeaderProps {
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export default function Header({ onSearch, showSearch = true }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
    console.log("Search submitted:", searchQuery);
  };

  return (
    <header className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">CC</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-semibold text-foreground leading-tight">Chester County</p>
                <p className="text-xs text-muted-foreground leading-tight">Food Bank</p>
              </div>
            </div>
          </Link>

          {showSearch && (
            <>
              <form 
                onSubmit={handleSearch}
                className="hidden md:flex flex-1 max-w-md"
              >
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search recipes or resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                    data-testid="input-search"
                  />
                </div>
              </form>

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                data-testid="button-search-toggle"
              >
                <Search className="h-6 w-6" />
              </Button>
            </>
          )}

          <nav className="hidden md:flex items-center gap-2">
            <Link href="/recipes">
              <Button variant="ghost" data-testid="nav-recipes-desktop">Recipes</Button>
            </Link>
            <Link href="/resources">
              <Button variant="ghost" data-testid="nav-resources-desktop">Resources</Button>
            </Link>
            <Link href="/conditions">
              <Button variant="ghost" data-testid="nav-conditions-desktop">Conditions</Button>
            </Link>
            <Link href="/learn">
              <Button variant="ghost" data-testid="nav-learn-desktop">Learn</Button>
            </Link>
          </nav>
        </div>

        {mobileSearchOpen && showSearch && (
          <form onSubmit={handleSearch} className="pb-4 md:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search recipes or resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
                autoFocus
                data-testid="input-search-mobile"
              />
            </div>
          </form>
        )}
      </div>
    </header>
  );
}
