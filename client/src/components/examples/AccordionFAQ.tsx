import AccordionFAQ from "../AccordionFAQ";

export default function AccordionFAQExample() {
  // todo: remove mock functionality
  const faqItems = [
    {
      question: "What is anti-inflammatory eating?",
      answer: "Anti-inflammatory eating focuses on foods that help reduce inflammation in your body. This includes fruits, vegetables, whole grains, lean proteins like fish, and healthy fats like olive oil. These foods can help you feel better and may reduce your risk of health problems.",
    },
    {
      question: "Do I need to buy expensive foods?",
      answer: "No! Many anti-inflammatory foods are affordable and available at local food pantries. Frozen vegetables, canned beans, oatmeal, and seasonal produce are all great budget-friendly options.",
    },
    {
      question: "Can I still eat foods I enjoy?",
      answer: "Absolutely! Anti-inflammatory eating isn't about restriction. It's about adding more healthy foods to your meals while enjoying the foods you love in moderation.",
    },
  ];

  return (
    <div className="max-w-2xl">
      <AccordionFAQ items={faqItems} />
    </div>
  );
}
