import { Card } from "@/components/ui/card";
import { Lightbulb, Heart, DollarSign, Utensils } from "lucide-react";
import FoodGrid from "@/components/FoodGrid";
import AccordionFAQ from "@/components/AccordionFAQ";

// todo: remove mock functionality
const faqItems = [
  {
    question: "What is anti-inflammatory eating?",
    answer:
      "Anti-inflammatory eating focuses on foods that help reduce inflammation in your body. Inflammation is your body's natural response to protect itself, but too much can lead to health problems. By eating more fruits, vegetables, whole grains, lean proteins, and healthy fats, you can help keep inflammation in check and feel your best.",
  },
  {
    question: "Do I need to buy expensive or special foods?",
    answer:
      "Not at all! Many anti-inflammatory foods are affordable and available at local food pantries. Frozen vegetables, canned beans, oatmeal, brown rice, and seasonal produce are all great budget-friendly options. The key is choosing whole foods over heavily processed ones when you can.",
  },
  {
    question: "Can I still eat the foods I enjoy?",
    answer:
      "Absolutely! Anti-inflammatory eating isn't about strict rules or giving up everything you love. It's about adding more healthy foods to your meals. You can still enjoy your favorite foods in moderation while including more fruits, vegetables, and whole grains.",
  },
  {
    question: "How quickly will I notice changes?",
    answer:
      "Everyone is different, but many people start to notice more energy and feel better within a few weeks of eating more anti-inflammatory foods. Small changes add up over time, so don't feel like you need to change everything at once.",
  },
  {
    question: "What foods should I try to eat less of?",
    answer:
      "Try to limit sugary drinks, processed snacks, and foods high in saturated fat when possible. This includes things like soda, chips, fried foods, and packaged sweets. It's okay to have these occasionally—the goal is to fill most of your plate with nourishing whole foods.",
  },
  {
    question: "Are frozen and canned vegetables okay?",
    answer:
      "Yes! Frozen and canned vegetables are often just as nutritious as fresh ones, and they're more affordable. Look for low-sodium or no-salt-added canned options when you can. Frozen vegetables are picked at peak ripeness and flash-frozen, locking in nutrients.",
  },
];

const tips = [
  {
    icon: Heart,
    title: "Start Small",
    description:
      "Add one extra serving of vegetables to your day. Small changes make a big difference over time.",
  },
  {
    icon: DollarSign,
    title: "Shop Smart",
    description:
      "Buy in-season produce, use frozen vegetables, and look for store brands to save money.",
  },
  {
    icon: Utensils,
    title: "Cook Simply",
    description:
      "You don't need fancy recipes. Roasted vegetables with olive oil and seasoning are delicious and healthy.",
  },
  {
    icon: Lightbulb,
    title: "Plan Ahead",
    description:
      "Prep ingredients on the weekend to make weeknight cooking faster and easier.",
  },
];

export default function Learn() {
  return (
    <div className="pb-20 md:pb-8">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Learn About Anti-Inflammatory Eating
        </h1>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Eating well doesn't have to be complicated or expensive. Learn how
          simple food choices can help you feel better and stay healthy.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            What is Inflammation?
          </h2>
          <Card className="p-6">
            <p className="text-muted-foreground leading-relaxed mb-4">
              Inflammation is your body's way of fighting off things that harm
              it, like infections or injuries. It's a natural and helpful
              process. But when inflammation lasts too long, it can contribute
              to health problems like heart disease, diabetes, and arthritis.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The good news is that the foods you eat can help manage
              inflammation. By choosing more whole foods like fruits,
              vegetables, whole grains, and healthy fats, you can support your
              body's natural healing processes.
            </p>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Foods That Fight Inflammation
          </h2>
          <FoodGrid />
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">
            Simple Tips to Get Started
          </h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            {tips.map((tip) => {
              const Icon = tip.icon;
              return (
                <Card key={tip.title} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Common Questions
          </h2>
          <AccordionFAQ items={faqItems} />
        </section>

        <Card className="p-6 bg-primary/5 border-primary/20">
          <h3 className="font-semibold text-lg text-foreground mb-2">
            Need More Help?
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Chester County Food Bank offers nutrition education and cooking
            classes. Contact us to learn more about programs in your area.
          </p>
          <a
            href="tel:6108735888"
            className="text-primary font-medium hover:underline"
          >
            Call (610) 873-5888
          </a>
        </Card>
      </div>
    </div>
  );
}
