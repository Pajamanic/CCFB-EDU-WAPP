import QuickNavCard from "../QuickNavCard";
import { UtensilsCrossed } from "lucide-react";

export default function QuickNavCardExample() {
  return (
    <div className="max-w-sm">
      <QuickNavCard
        title="Healthy Recipes"
        description="Easy, affordable recipes that fight inflammation and taste great."
        icon={UtensilsCrossed}
        href="/recipes"
        onClick={() => console.log("Navigate to recipes")}
      />
    </div>
  );
}
