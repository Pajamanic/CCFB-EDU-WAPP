import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { ArrowRight, Heart, Activity, Droplets, Flame, TrendingUp } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface ConditionCardProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
}

function ConditionCard({ id, title, description, icon: Icon, color, onClick }: ConditionCardProps) {
  return (
    <Card
      className="p-5 hover-elevate cursor-pointer group"
      onClick={onClick}
      data-testid={`card-condition-${id}`}
    >
      <div className="flex items-start gap-4">
        <div 
          className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${color}`}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-lg text-foreground mb-1 flex items-center gap-2">
            {title}
            <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
}

/*
  =====================================================================
  CONDITIONS DATA
  
  To add a new condition:
  1. Add a new object to the `conditions` array below
  2. Create a new page file at client/src/pages/conditions/[condition-id].tsx
  3. Add the route in App.tsx
  
  [PLACEHOLDER - DIETITIAN REVIEW] Update descriptions as needed
  =====================================================================
*/
const conditions = [
  {
    id: "diabetes",
    title: "Type 2 Diabetes",
    description: "Learn which foods help keep your blood sugar steady and which ones to limit.",
    icon: Droplets,
    color: "bg-blue-500",
    available: true,
  },
  {
    id: "high-blood-pressure",
    title: "High Blood Pressure",
    description: "Discover foods that support healthy blood pressure and heart health.",
    icon: Activity,
    color: "bg-red-500",
    available: true,
  },
  {
    id: "heart-disease",
    title: "Heart Disease",
    description: "Find heart-healthy foods and recipes that protect your cardiovascular system.",
    icon: Heart,
    color: "bg-pink-500",
    available: false,
  },
  {
    id: "inflammation",
    title: "General Inflammation",
    description: "Learn about anti-inflammatory foods that help reduce swelling and pain.",
    icon: Flame,
    color: "bg-orange-500",
    available: false,
  },
  {
    id: "prediabetes",
    title: "Pre-Diabetes",
    description: "Take steps now to prevent type 2 diabetes with smart food choices.",
    icon: TrendingUp,
    color: "bg-amber-500",
    available: false,
  },
];

export default function Conditions() {
  const [, setLocation] = useLocation();

  const availableConditions = conditions.filter(c => c.available);
  const comingSoonConditions = conditions.filter(c => !c.available);

  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="heading-conditions">
          Health Conditions
        </h1>
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Choose a condition to learn how food choices can help you feel better and stay healthy.
        </p>

        <div className="space-y-4 mb-10">
          {availableConditions.map((condition) => (
            <ConditionCard
              key={condition.id}
              id={condition.id}
              title={condition.title}
              description={condition.description}
              icon={condition.icon}
              color={condition.color}
              onClick={() => setLocation(`/conditions/${condition.id}`)}
            />
          ))}
        </div>

        {comingSoonConditions.length > 0 && (
          <>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Coming Soon
            </h2>
            <div className="space-y-4 opacity-60">
              {comingSoonConditions.map((condition) => (
                <Card
                  key={condition.id}
                  className="p-5"
                  data-testid={`card-condition-${condition.id}-coming-soon`}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 bg-muted`}
                    >
                      <condition.icon className="h-7 w-7 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg text-foreground mb-1">
                        {condition.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {condition.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
