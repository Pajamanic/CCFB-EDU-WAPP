import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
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
  Apple,
  AlertTriangle,
  CupSoda,
  Flame,
  Cookie,
  Activity,
  ArrowRight,
  Droplet,
  Scale
} from "lucide-react";
import AccordionFAQ from "@/components/AccordionFAQ";

/* =============================================================================
   CHESTER COUNTY FOOD BANK - LEARN PAGE
   Educational content about anti-inflammatory eating and health conditions
   
   PLACEHOLDER NOTICE FOR CCFB DIETITIANS:
   All text in this file is placeholder content. Sections marked with 
   [CCFB DIETITIAN REVIEW] can be replaced with approved content.
   ============================================================================= */

/* -----------------------------------------------------------------------------
   HEALTH CONDITIONS
   Links to condition-specific guides
   ----------------------------------------------------------------------------- */
const healthConditions = [
  {
    id: "diabetes",
    title: "Type 2 Diabetes",
    description: "Learn which foods help manage blood sugar and keep you feeling good.",
    icon: Droplet,
    color: "bg-blue-500",
    href: "/conditions/diabetes",
  },
  {
    id: "high-blood-pressure",
    title: "High Blood Pressure",
    description: "Discover foods that can help lower blood pressure naturally.",
    icon: Activity,
    color: "bg-red-500",
    href: "/conditions/high-blood-pressure",
  },
  {
    id: "heart-cholesterol",
    title: "Heart & Cholesterol",
    description: "Heart-healthy foods that can help lower cholesterol and protect your heart.",
    icon: Heart,
    color: "bg-pink-500",
    href: "/conditions/heart-cholesterol",
  },
  {
    id: "weight-metabolic",
    title: "Weight & Metabolic Health",
    description: "Filling, nutritious foods to help maintain a healthy weight.",
    icon: Scale,
    color: "bg-orange-500",
    href: "/conditions/weight-metabolic",
  },
  {
    id: "inflammation-joint-pain",
    title: "Inflammation & Joint Pain",
    description: "Anti-inflammatory foods that may help reduce joint pain and stiffness.",
    icon: Leaf,
    color: "bg-green-500",
    href: "/conditions/inflammation-joint-pain",
  },
];

/* -----------------------------------------------------------------------------
   FOODS TO EAT MORE OFTEN
   [CCFB DIETITIAN REVIEW] Update food names, examples, and benefits as needed
   ----------------------------------------------------------------------------- */
const foodsToEatMore = [
  {
    name: "Leafy Greens",
    examples: "Spinach, kale, collard greens",
    benefit: "Support heart and eye health with fiber and antioxidants.",
    icon: Leaf,
    color: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  },
  {
    name: "Berries",
    examples: "Blueberries, strawberries, raspberries",
    benefit: "Support brain health and memory with natural antioxidants.",
    icon: Cherry,
    color: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400",
  },
  {
    name: "Beans",
    examples: "Black beans, lentils, chickpeas",
    benefit: "Keep you full and give you long lasting energy with fiber and protein.",
    icon: Bean,
    color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  },
  {
    name: "Nuts",
    examples: "Walnuts, almonds, peanuts",
    benefit: "Provide healthy fats that support heart health.",
    icon: Nut,
    color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
  },
  {
    name: "Whole Grains",
    examples: "Oatmeal, brown rice, whole wheat bread",
    benefit: "Help keep your blood sugar and energy steadier through the day.",
    icon: Wheat,
    color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400",
  },
  {
    name: "Healthy Fats",
    examples: "Olive oil, avocado, fish like salmon",
    benefit: "Support heart health and may help calm inflammation in the body.",
    icon: Droplets,
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  },
];

/* -----------------------------------------------------------------------------
   FOODS TO EAT LESS OFTEN
   [CCFB DIETITIAN REVIEW] Update food names and reasons as needed
   ----------------------------------------------------------------------------- */
const foodsToEatLess = [
  {
    name: "Sugary Drinks",
    examples: "Soda, sweet tea, energy drinks, fruit punch",
    reason: "Can spike blood sugar and increase inflammation in your body",
    icon: CupSoda,
  },
  {
    name: "Fried Foods",
    examples: "French fries, fried chicken, doughnuts",
    reason: "Can raise blood pressure and increase risk of heart problems",
    icon: Flame,
  },
  {
    name: "Processed Snacks",
    examples: "Chips, cookies, candy, packaged cakes",
    reason: "Often high in salt, sugar, and fats that promote inflammation",
    icon: Cookie,
  },
];

/* -----------------------------------------------------------------------------
   SMALL CHANGES TO START THIS WEEK
   [CCFB DIETITIAN REVIEW] Update tips with approved suggestions
   These tips are designed for people with limited time, money, and equipment
   ----------------------------------------------------------------------------- */
const weeklyChanges = [
  {
    title: "Add one vegetable to dinner",
    description: "Throw some frozen vegetables into soup or pasta. Frozen veggies are cheap and just as healthy as fresh ones.",
  },
  {
    title: "Drink water instead of soda",
    description: "Try water with lemon or ice. It saves money and is better for your body.",
  },
  {
    title: "Try oatmeal for breakfast",
    description: "Oatmeal is cheap and fills you up. Add a banana or some berries on top.",
  },
  {
    title: "Add beans to one meal this week",
    description: "Canned beans are affordable. Put them in tacos, rice, soup, or salad.",
  },
  {
    title: "Use olive oil when you cook",
    description: "A small bottle lasts a long time. Use it instead of butter when cooking vegetables.",
  },
];

/* -----------------------------------------------------------------------------
   COMMON QUESTIONS (FAQ)
   [CCFB DIETITIAN REVIEW] Update Q&A with approved content
   ----------------------------------------------------------------------------- */
const faqItems = [
  {
    question: "Do I need to buy special or expensive foods?",
    answer: "No! Many healthy foods are affordable. Frozen vegetables, canned beans, oatmeal, and bananas are all great choices. You can find these at grocery stores, food pantries, and farmers markets.",
  },
  {
    question: "Can I still eat my favorite foods?",
    answer: "Yes! This is not about giving up foods you love. It is about adding more healthy foods to what you already eat. Small changes over time make a big difference.",
  },
  {
    question: "How soon will I feel better?",
    answer: "Everyone is different. Some people notice more energy within a few weeks. The key is to make small, steady changes rather than trying to change everything at once.",
  },
  {
    question: "Are canned and frozen vegetables healthy?",
    answer: "Yes! Frozen and canned vegetables are just as good for you as fresh ones. Look for low-sodium or no-salt-added options when you can. They cost less and last longer.",
  },
];

export default function Learn() {
  const [, setLocation] = useLocation();

  return (
    <div className="pb-24 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6">
        
        {/* =====================================================================
            PAGE HEADER
            [CCFB DIETITIAN REVIEW] Update title and intro text as needed
            ===================================================================== */}
        <header className="mb-10">
          <h1 
            className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight"
            data-testid="heading-learn-title"
          >
            Eating for Better Health
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Simple ways to feel better through the food you eat. No expensive ingredients needed.
          </p>
        </header>

        {/* =====================================================================
            SECTION 1: What is an Anti-Inflammatory Way of Eating?
            [CCFB DIETITIAN REVIEW] Replace explanation text with approved content
            Keep sentences short and simple. Avoid medical terms.
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="what-is-heading">
          <h2 
            id="what-is-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-5"
            data-testid="heading-what-is"
          >
            What Is Anti-Inflammatory Eating?
          </h2>
          <Card className="p-5 md:p-6">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              Some foods help your body stay healthy. Other foods can cause swelling inside your body. This swelling is called inflammation. You cannot see it, but it can make you feel tired or unwell.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              Anti-inflammatory eating means choosing more foods that help your body and fewer foods that cause swelling.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              The good news? Many of these healthy foods are affordable. You can find them at grocery stores, food pantries, and farmers markets.
            </p>
          </Card>
        </section>

        {/* =====================================================================
            SECTION 2: How This Can Help Your Health
            [CCFB DIETITIAN REVIEW] Replace health benefits with approved content
            Use simple language. Focus on benefits people can feel.
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="health-benefits-heading">
          <h2 
            id="health-benefits-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-5"
            data-testid="heading-health-benefits"
          >
            How This Can Help Your Health
          </h2>
          <Card className="p-5 md:p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg mb-1">Better for Your Heart</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  Eating more vegetables and healthy fats can help keep your heart strong.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg mb-1">More Energy</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  Healthy foods give your body steady energy. You may feel less tired during the day.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Apple className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg mb-1">Helps Your Body Heal</h3>
                <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                  Good nutrition helps your body fight off sickness and recover faster when you are not feeling well.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* =====================================================================
            SECTION 3: Health Conditions Guides
            Links to detailed condition-specific pages with interactive content
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="conditions-heading">
          <h2 
            id="conditions-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-3"
            data-testid="heading-health-conditions"
          >
            Eating for Health Conditions
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
            If you have a health condition, the right foods can help you feel better. Tap a condition to learn more with interactive guides and quizzes.
          </p>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {healthConditions.map((condition) => {
              const Icon = condition.icon;
              return (
                <Card 
                  key={condition.id}
                  className="p-5 cursor-pointer hover-elevate transition-all"
                  onClick={() => setLocation(condition.href)}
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
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

        </section>

        {/* =====================================================================
            SECTION 4: Foods to Eat More Often
            Visual cards showing healthy food categories with icons
            [CCFB DIETITIAN REVIEW] Update food names, examples, and benefits
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="foods-more-heading">
          <h2 
            id="foods-more-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-3"
            data-testid="heading-foods-more"
          >
            Foods to Eat More Often
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
            Try to eat some of these foods each week. Many are available at food pantries and do not cost much.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {foodsToEatMore.map((food) => {
              const Icon = food.icon;
              return (
                <Card 
                  key={food.name}
                  className="p-4 md:p-5 text-center"
                  data-testid={`card-food-${food.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-14 h-14 md:w-16 md:h-16 mx-auto rounded-full ${food.color} flex items-center justify-center mb-3`}>
                    <Icon className="h-7 w-7 md:h-8 md:w-8" />
                  </div>
                  <h3 className="font-semibold text-foreground text-base md:text-lg mb-1">{food.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{food.examples}</p>
                  <p className="text-sm font-medium text-primary">{food.benefit}</p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            SECTION 5: Foods to Eat Less Often
            Visual cards showing foods to limit
            [CCFB DIETITIAN REVIEW] Update food names, examples, and reasons
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="foods-less-heading">
          <h2 
            id="foods-less-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-3"
            data-testid="heading-foods-less"
          >
            Foods to Eat Less Often
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
            You do not have to give these up completely. Just try to eat them less often.
          </p>
          
          <div className="space-y-4">
            {foodsToEatLess.map((food) => {
              const Icon = food.icon;
              return (
                <Card 
                  key={food.name}
                  className="p-4 md:p-5"
                  data-testid={`card-avoid-${food.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
                      <Icon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-base md:text-lg mb-1">{food.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{food.examples}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />
                        <span className="text-muted-foreground">{food.reason}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            SECTION 6: Small Changes You Can Start This Week
            Actionable tips for people with limited time, money, and equipment
            [CCFB DIETITIAN REVIEW] Update tips with approved suggestions
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="changes-heading">
          <h2 
            id="changes-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-3"
            data-testid="heading-small-changes"
          >
            Small Changes You Can Start This Week
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
            You do not need to change everything at once. Pick one or two ideas to try this week.
          </p>
          
          <div className="space-y-4">
            {weeklyChanges.map((tip, index) => (
              <Card 
                key={index}
                className="p-4 md:p-5"
                data-testid={`card-tip-${index + 1}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-base md:text-lg mb-1">
                      {tip.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                      {tip.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* =====================================================================
            SECTION 7: Common Questions (FAQ)
            [CCFB DIETITIAN REVIEW] Update Q&A with approved content
            ===================================================================== */}
        <section className="mb-12" aria-labelledby="faq-heading">
          <h2 
            id="faq-heading"
            className="text-2xl md:text-3xl font-semibold text-foreground mb-5"
            data-testid="heading-faq"
          >
            Common Questions
          </h2>
          <AccordionFAQ items={faqItems} />
        </section>

        {/* =====================================================================
            SECTION 8: Get More Help
            Contact information for Chester County Food Bank
            [CCFB DIETITIAN REVIEW] Update contact info and program details
            ===================================================================== */}
        <section aria-labelledby="help-heading">
          <Card className="p-5 md:p-6 bg-primary/5 border-primary/20">
            <h2 
              id="help-heading"
              className="font-semibold text-xl md:text-2xl text-foreground mb-3"
              data-testid="heading-get-help"
            >
              Need More Help?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 text-base md:text-lg">
              Chester County Food Bank offers free nutrition classes and cooking demos. We can help you learn more about healthy eating on a budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:6108736000"
                className="inline-flex items-center justify-center h-12 px-6 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity text-base"
                data-testid="link-call-ccfb"
              >
                Call (610) 873-6000
              </a>
              <Button
                variant="outline"
                onClick={() => setLocation("/recipes")}
                className="h-12 px-6 font-semibold text-base"
                data-testid="link-browse-recipes"
              >
                Browse Recipes
              </Button>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
