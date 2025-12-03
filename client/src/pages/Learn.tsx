import { Card } from "@/components/ui/card";
import { 
  Leaf, 
  Cherry, 
  Bean, 
  Nut, 
  Wheat,
  Droplets,
  CheckCircle2,
  Heart,
  Sparkles,
  Apple
} from "lucide-react";
import AccordionFAQ from "@/components/AccordionFAQ";

/* =============================================================================
   PLACEHOLDER CONTENT
   All text below can be replaced with content approved by CCFB dietitians.
   Look for comments marked [PLACEHOLDER] for sections to update.
   ============================================================================= */

/* -----------------------------------------------------------------------------
   Anti-Inflammatory Foods Data
   [PLACEHOLDER] Replace with dietitian-approved food list and descriptions
   ----------------------------------------------------------------------------- */
const antiInflammatoryFoods = [
  {
    name: "Leafy Greens",
    examples: "Spinach, kale, collards",
    icon: Leaf,
    color: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  },
  {
    name: "Berries",
    examples: "Blueberries, strawberries",
    icon: Cherry,
    color: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
  },
  {
    name: "Beans & Legumes",
    examples: "Black beans, lentils, chickpeas",
    icon: Bean,
    color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  },
  {
    name: "Nuts & Seeds",
    examples: "Walnuts, almonds, flaxseed",
    icon: Nut,
    color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  },
  {
    name: "Whole Grains",
    examples: "Oats, brown rice, quinoa",
    icon: Wheat,
    color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  },
  {
    name: "Healthy Fats",
    examples: "Olive oil, avocado, fish",
    icon: Droplets,
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  },
];

/* -----------------------------------------------------------------------------
   Weekly Tips Data
   [PLACEHOLDER] Replace with dietitian-approved actionable tips
   ----------------------------------------------------------------------------- */
const weeklyTips = [
  {
    title: "Add one vegetable to dinner",
    description: "Try adding a handful of spinach to soup, or serve carrots on the side. Frozen vegetables work great and are budget-friendly.",
  },
  {
    title: "Swap your snack once a day",
    description: "Instead of chips, try an apple with peanut butter, or a small handful of nuts. These give you energy without causing inflammation.",
  },
  {
    title: "Use olive oil when cooking",
    description: "Olive oil has healthy fats that fight inflammation. Use it for cooking vegetables or making salad dressing.",
  },
  {
    title: "Eat beans twice this week",
    description: "Beans are affordable and filling. Add canned beans to soup, make bean tacos, or mix them into rice.",
  },
  {
    title: "Drink water instead of soda",
    description: "Sugary drinks can increase inflammation. Try water with lemon, or unsweetened iced tea as a refreshing swap.",
  },
];

/* -----------------------------------------------------------------------------
   FAQ Data
   [PLACEHOLDER] Replace with dietitian-approved Q&A content
   ----------------------------------------------------------------------------- */
const faqItems = [
  {
    question: "Do I need to buy special or expensive foods?",
    answer: "No! Many anti-inflammatory foods are affordable. Frozen vegetables, canned beans, oatmeal, and seasonal produce are all great choices. You can find these at grocery stores, food pantries, and farmers markets.",
  },
  {
    question: "Can I still eat my favorite foods?",
    answer: "Yes! This is not about giving up foods you love. It's about adding more healthy foods to what you already eat. Small changes over time make a big difference.",
  },
  {
    question: "How soon will I feel better?",
    answer: "Everyone is different. Some people notice more energy within a few weeks. The key is to make small, steady changes rather than trying to change everything at once.",
  },
  {
    question: "Are canned and frozen vegetables healthy?",
    answer: "Yes! Frozen and canned vegetables are just as nutritious as fresh ones. Look for low-sodium or no-salt-added options when you can. They are affordable and last longer.",
  },
];

export default function Learn() {
  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6">
        
        {/* =====================================================================
            PAGE HEADER
            [PLACEHOLDER] Update title and intro text as needed
            ===================================================================== */}
        <header className="mb-8">
          <h1 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
            data-testid="heading-learn-title"
          >
            Anti-Inflammatory Eating Basics
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Simple ways to eat better and feel better, without spending a lot of money.
          </p>
        </header>

        {/* =====================================================================
            SECTION 1: What is Anti-Inflammatory Eating?
            [PLACEHOLDER] Replace explanation text with dietitian-approved content
            ===================================================================== */}
        <section className="mb-10" aria-labelledby="what-is-heading">
          <h2 
            id="what-is-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-4"
            data-testid="heading-what-is"
          >
            What is an Anti-Inflammatory Way of Eating?
          </h2>
          <Card className="p-5 md:p-6">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
              Anti-inflammatory eating means choosing foods that help your body stay healthy and heal itself. Some foods can cause swelling inside your body (inflammation), which can make you feel tired or unwell over time.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              By eating more fruits, vegetables, whole grains, and healthy fats, you give your body what it needs to feel its best. The good news is that many of these foods are affordable and easy to find.
            </p>
          </Card>
        </section>

        {/* =====================================================================
            SECTION 2: Why It Matters
            [PLACEHOLDER] Replace health benefits with dietitian-approved content
            ===================================================================== */}
        <section className="mb-10" aria-labelledby="why-matters-heading">
          <h2 
            id="why-matters-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-4"
            data-testid="heading-why-matters"
          >
            Why It Matters for Your Health
          </h2>
          <Card className="p-5 md:p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Supports Your Heart</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Eating more vegetables and healthy fats can help keep your heart strong.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Gives You Energy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Whole foods give your body steady energy throughout the day, so you feel less tired.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Apple className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Helps Your Body Heal</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Good nutrition helps your body fight off sickness and recover faster.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* =====================================================================
            SECTION 3: Key Anti-Inflammatory Foods
            Visual grid showing food categories with icons
            [PLACEHOLDER] Update food names and examples as needed
            ===================================================================== */}
        <section className="mb-10" aria-labelledby="foods-heading">
          <h2 
            id="foods-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-4"
            data-testid="heading-foods"
          >
            Foods That Help Fight Inflammation
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Try to include some of these foods in your meals each week. Many are available at food pantries and are budget-friendly.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {antiInflammatoryFoods.map((food) => {
              const Icon = food.icon;
              return (
                <Card 
                  key={food.name}
                  className="p-4 text-center border-0"
                  data-testid={`card-food-${food.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-14 h-14 mx-auto rounded-full ${food.color} flex items-center justify-center mb-3`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{food.name}</h3>
                  <p className="text-sm text-muted-foreground">{food.examples}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            SECTION 4: Small Changes This Week
            Actionable tips that don't require expensive ingredients
            [PLACEHOLDER] Update tips with dietitian-approved suggestions
            ===================================================================== */}
        <section className="mb-10" aria-labelledby="changes-heading">
          <h2 
            id="changes-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-4"
            data-testid="heading-small-changes"
          >
            Small Changes You Can Start This Week
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            You don't need to change everything at once. Pick one or two of these tips to try this week.
          </p>
          
          <div className="space-y-3">
            {weeklyTips.map((tip, index) => (
              <Card 
                key={index}
                className="p-4 md:p-5"
                data-testid={`card-tip-${index + 1}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 text-base md:text-lg">
                      {tip.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: Common Questions (FAQ)
            [PLACEHOLDER] Update Q&A with dietitian-approved content
            ===================================================================== */}
        <section className="mb-10" aria-labelledby="faq-heading">
          <h2 
            id="faq-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-4"
            data-testid="heading-faq"
          >
            Common Questions
          </h2>
          <AccordionFAQ items={faqItems} />
        </section>

        {/* =====================================================================
            SECTION 6: Get More Help
            Contact information for CCFB
            [PLACEHOLDER] Update contact info and program details
            ===================================================================== */}
        <section aria-labelledby="help-heading">
          <Card className="p-5 md:p-6 bg-primary/5 border-primary/20">
            <h2 
              id="help-heading"
              className="font-semibold text-xl text-foreground mb-3"
              data-testid="heading-get-help"
            >
              Need More Help?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Chester County Food Bank offers free nutrition education and cooking classes. We can help you learn more about healthy eating on a budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:6108735888"
                className="inline-flex items-center justify-center h-12 px-6 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
                data-testid="link-call-ccfb"
              >
                Call (610) 873-5888
              </a>
              <a
                href="/resources"
                className="inline-flex items-center justify-center h-12 px-6 border border-border text-foreground font-semibold rounded-lg hover:bg-accent transition-colors"
                data-testid="link-find-food"
              >
                Find Food Near You
              </a>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
