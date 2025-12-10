import { Leaf } from "lucide-react";
import ConditionPageTemplate, { ConditionData } from "@/components/ConditionPageTemplate";

// ============================================
// RD REVIEW SECTION - EDUCATIONAL TEXT
// Dietitians can update the plain language content here.
// Keep sections and keys the same so the UI does not break.
// ============================================

/*
  =====================================================================
  INFLAMMATION & JOINT PAIN CONDITION PAGE
  
  [PLACEHOLDER - DIETITIAN REVIEW]
  ALL content on this page is placeholder text and needs to be reviewed
  and approved by Chester County Food Bank dietitians before publishing.
  
  EDITABLE SECTIONS FOR CCFB DIETITIANS:
  - whatIsIt.paragraphs: Explanation of the condition
  - foodsToChoose.foods: List of recommended foods
  - foodsToLimit.foods: List of foods to limit
  - portionTips.tips: Sample plate/daily pattern tips (Mediterranean-style)
  - sortingGame.foods: Interactive game foods
  - quiz.questions: Quiz questions and answers
  =====================================================================
*/

const inflammationJointPainData: ConditionData = {
  id: "inflammation-joint-pain",
  title: "Inflammation & Joint Pain",
  icon: Leaf,
  color: "bg-green-500",

  whatIsIt: {
    heading: "What is Inflammation?",
    paragraphs: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Inflammation is your body's way of protecting itself when you get hurt or sick. But sometimes inflammation happens when it shouldn't, or it stays too long. This is called chronic inflammation.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Chronic inflammation can make your joints hurt and feel stiff. It's connected to conditions like arthritis. It can also affect other parts of your body and make you feel tired or unwell.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "The good news is that what you eat can help reduce inflammation. A Mediterranean-style way of eating, with lots of fruits, vegetables, olive oil, and fish, has been shown to help lower inflammation in the body.",
    ],
  },

  foodsToChoose: {
    heading: "Foods to Choose More Often",
    description: "These anti-inflammatory foods can help reduce joint pain and stiffness. Tap each one to learn more.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below - Mediterranean-style pattern */
      {
        name: "Fatty Fish",
        description: "Salmon, mackerel, sardines, and tuna have omega-3 fats that fight inflammation in your body.",
        tip: "Try to eat fatty fish 2-3 times per week for the best benefits.",
      },
      {
        name: "Olive Oil",
        description: "Olive oil has compounds that work like natural anti-inflammatory medicine in your body.",
        tip: "Use olive oil for cooking and on salads instead of butter or other oils.",
      },
      {
        name: "Colorful Fruits & Vegetables",
        description: "Berries, leafy greens, tomatoes, and peppers have antioxidants that help fight inflammation.",
        tip: "Eat a variety of colors - each color has different helpful compounds.",
      },
      {
        name: "Nuts & Seeds",
        description: "Walnuts, almonds, and flaxseeds have healthy fats and compounds that reduce inflammation.",
        tip: "A small handful of nuts makes a great anti-inflammatory snack.",
      },
      {
        name: "Beans & Lentils",
        description: "Beans are high in fiber and antioxidants that help lower inflammation.",
        tip: "Add beans to soups, salads, or have them as a side dish.",
      },
      {
        name: "Whole Grains",
        description: "Brown rice, oatmeal, and whole wheat bread have fiber that helps reduce inflammation.",
        tip: "Choose whole grains over white bread and white rice when you can.",
      },
    ],
  },

  foodsToLimit: {
    heading: "Foods to Limit",
    description: "These foods can increase inflammation in your body. Try to eat them less often.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Sugary Foods & Drinks",
        description: "Soda, candy, and sweets can trigger inflammation and make joint pain worse.",
        tip: "Reach for fruit when you want something sweet instead.",
      },
      {
        name: "Fried Foods",
        description: "Fried foods have compounds that increase inflammation in your body.",
        tip: "Try baking, grilling, or roasting instead of frying.",
      },
      {
        name: "Processed Meats",
        description: "Hot dogs, bacon, and deli meats have compounds that promote inflammation.",
        tip: "Choose fresh chicken, fish, or beans for protein instead.",
      },
      {
        name: "Refined Carbohydrates",
        description: "White bread, white rice, and pastries can trigger inflammation.",
        tip: "Switch to whole grain versions for less inflammation.",
      },
      {
        name: "Excessive Alcohol",
        description: "Too much alcohol can increase inflammation throughout your body.",
        tip: "If you drink, keep it moderate - no more than one drink a day.",
      },
    ],
  },

  portionTips: {
    heading: "A Mediterranean-Style Day",
    tips: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All tips below - Mediterranean-style sample day */
      "Breakfast: Greek yogurt with berries, walnuts, and a drizzle of honey.",
      "Lunch: Big salad with leafy greens, tomatoes, cucumbers, chickpeas, and olive oil dressing.",
      "Snack: A handful of almonds and an orange.",
      "Dinner: Grilled salmon with roasted vegetables (like broccoli and peppers) and brown rice.",
      "Use olive oil as your main cooking fat instead of butter.",
      "Drink water and unsweetened tea throughout the day.",
    ],
  },

  sortingGame: {
    heading: "Food Sorting Game",
    instructions: "Can you tell which foods help fight inflammation? Tap to sort each food.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All sorting items below */
      { name: "Salmon", isGoodChoice: true },
      { name: "Hot Dog", isGoodChoice: false },
      { name: "Blueberries", isGoodChoice: true },
      { name: "Olive Oil", isGoodChoice: true },
      { name: "Soda", isGoodChoice: false },
      { name: "French Fries", isGoodChoice: false },
      { name: "Walnuts", isGoodChoice: true },
      { name: "White Bread", isGoodChoice: false },
      { name: "Spinach", isGoodChoice: true },
      { name: "Bacon", isGoodChoice: false },
    ],
  },

  quiz: {
    heading: "Check Your Knowledge",
    questions: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All questions below */
      {
        question: "Which type of fish is best for fighting inflammation?",
        options: ["Fried fish sticks", "Fatty fish like salmon", "Breaded fish fillets"],
        correctIndex: 1,
        explanation: "Fatty fish like salmon, mackerel, and sardines have omega-3 fats that are very effective at reducing inflammation.",
      },
      {
        question: "Which oil is best for reducing inflammation?",
        options: ["Vegetable oil", "Olive oil", "Butter"],
        correctIndex: 1,
        explanation: "Olive oil contains compounds that work like natural anti-inflammatory medicine. It's a key part of the Mediterranean diet.",
      },
      {
        question: "Which snack is most anti-inflammatory?",
        options: ["Potato chips", "A handful of walnuts", "Cookies"],
        correctIndex: 1,
        explanation: "Walnuts have omega-3 fats and antioxidants that help reduce inflammation. Chips and cookies can increase inflammation.",
      },
      {
        question: "True or False: Eating colorful fruits and vegetables can help reduce inflammation.",
        options: ["True", "False"],
        correctIndex: 0,
        explanation: "True! Different colored fruits and vegetables have different antioxidants that all help fight inflammation in your body.",
      },
      {
        question: "What is the Mediterranean diet known for?",
        options: ["Eating lots of red meat", "Using olive oil and eating fish often", "Avoiding all carbohydrates"],
        correctIndex: 1,
        explanation: "The Mediterranean diet emphasizes olive oil, fish, fruits, vegetables, and whole grains. Research shows it helps reduce inflammation.",
      },
    ],
  },
};

export default function InflammationJointPain() {
  return <ConditionPageTemplate data={inflammationJointPainData} />;
}
