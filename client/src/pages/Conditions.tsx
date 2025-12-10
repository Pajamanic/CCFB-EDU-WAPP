import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Activity, Droplet, Heart, Scale, Leaf, ArrowRight } from "lucide-react";

/* =============================================================================
   CHESTER COUNTY FOOD BANK - CONDITIONS HUB PAGE
   Landing page for health condition-specific nutrition guides
   
   PLACEHOLDER NOTICE FOR CCFB DIETITIANS:
   All text in this file is placeholder content requiring review.
   ============================================================================= */

const conditions = [
  {
    id: "diabetes",
    title: "Type 2 Diabetes & Prediabetes",
    description: "What you eat affects your blood sugar. The right foods can help keep your blood sugar steady and help you feel your best.",
    icon: Droplet,
    color: "bg-blue-500",
    available: true,
  },
  {
    id: "high-blood-pressure",
    title: "High Blood Pressure",
    description: "Eating less salt and more potassium-rich foods can help lower your blood pressure naturally.",
    icon: Activity,
    color: "bg-red-500",
    available: true,
  },
  {
    id: "heart-cholesterol",
    title: "Heart & Cholesterol",
    description: "Heart-healthy foods can help lower cholesterol and protect your heart. Small changes in what you eat make a big difference.",
    icon: Heart,
    color: "bg-pink-500",
    available: true,
  },
  {
    id: "weight-metabolic",
    title: "Weight & Metabolic Health",
    description: "Choosing filling, nutritious foods can help you maintain a healthy weight and feel more energized.",
    icon: Scale,
    color: "bg-orange-500",
    available: true,
  },
  {
    id: "inflammation-joint-pain",
    title: "Inflammation & Joint Pain",
    description: "Certain foods can help reduce inflammation in your body, which may ease joint pain and stiffness.",
    icon: Leaf,
    color: "bg-green-500",
    available: true,
  },
];

function ConditionCard({ 
  condition, 
  onClick 
}: { 
  condition: typeof conditions[0]; 
  onClick: () => void;
}) {
  const Icon = condition.icon;
  
  if (!condition.available) {
    return (
      <Card 
        className="p-5 opacity-60"
        data-testid={`card-condition-${condition.id}-coming-soon`}
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl ${condition.color} opacity-50 flex items-center justify-center shrink-0`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-semibold text-foreground text-lg">{condition.title}</h3>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">Coming Soon</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{condition.description}</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card 
      className="p-5 cursor-pointer hover-elevate transition-all"
      onClick={onClick}
      data-testid={`card-condition-${condition.id}`}
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl ${condition.color} flex items-center justify-center shrink-0`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-lg mb-1">{condition.title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">{condition.description}</p>
          <div className="flex items-center text-primary text-sm font-medium">
            Learn how to eat for this condition
            <ArrowRight className="h-4 w-4 ml-1" />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function Conditions() {
  const [, setLocation] = useLocation();

  return (
    <div className="pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6">
        
        <header className="mb-8">
          <h1 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
            data-testid="heading-conditions-title"
          >
            Health Conditions
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            If you have a health condition, the right foods can help you feel better. 
            Tap a condition below to learn more with interactive guides and tips.
          </p>
        </header>

        <section className="mb-10">
          <div className="grid gap-4">
            {conditions.map((condition) => (
              <ConditionCard
                key={condition.id}
                condition={condition}
                onClick={() => setLocation(`/conditions/${condition.id}`)}
              />
            ))}
          </div>
        </section>

        <Card className="p-5 md:p-6 bg-primary/5 border-primary/20">
          <h2 className="font-semibold text-xl text-foreground mb-2">
            Looking for More Help?
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Chester County Food Bank can help connect you with nutrition resources. 
            For personalized nutrition advice, we recommend speaking with a licensed 
            Registered Dietitian (RD). You can also find trusted information through the 
            Academy of Nutrition and Dietetics and other reliable health resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="tel:6108736000"
              className="inline-flex items-center justify-center h-11 px-5 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
              data-testid="link-call-ccfb"
            >
              Call CCFB: (610) 873-6000
            </a>
            <a
              href="https://www.eatright.org/find-a-nutrition-expert"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-5 border border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition-colors"
              data-testid="link-find-rd"
            >
              Find a Dietitian
            </a>
          </div>
        </Card>

      </div>
    </div>
  );
}
