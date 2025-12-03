import { Home, UtensilsCrossed, MapPin, BookOpen, HeartPulse } from "lucide-react";
import { useLocation, Link } from "wouter";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/recipes", label: "Recipes", icon: UtensilsCrossed },
  { path: "/conditions", label: "Conditions", icon: HeartPulse },
  { path: "/resources", label: "Resources", icon: MapPin },
  { path: "/learn", label: "Learn", icon: BookOpen },
];

export default function BottomNav() {
  const [location] = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 md:hidden">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = location === item.path || 
            (item.path !== "/" && location.startsWith(item.path));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.path}
              href={item.path}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <button
                className={`flex flex-col items-center justify-center gap-1 min-w-[64px] min-h-[48px] px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                  {item.label}
                </span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
