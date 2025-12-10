import { Droplets } from "lucide-react";
import ConditionPageTemplate, { ConditionData } from "@/components/ConditionPageTemplate";

// ============================================
// RD REVIEW SECTION - EDUCATIONAL TEXT
// Dietitians can update the plain language content here.
// Keep sections and keys the same so the UI does not break.
// ============================================

/*
  =====================================================================
  TYPE 2 DIABETES CONDITION PAGE
  
  [PLACEHOLDER - DIETITIAN REVIEW]
  ALL content on this page is placeholder text and needs to be reviewed
  and approved by Chester County Food Bank dietitians before publishing.
  
  To update content:
  1. Review each section below
  2. Replace placeholder text with approved content
  3. Ensure language is simple and low-literacy friendly
  =====================================================================
*/

const diabetesData: ConditionData = {
  id: "diabetes",
  title: "Type 2 Diabetes",
  icon: Droplets,
  color: "bg-blue-500",

  whatIsIt: {
    heading: "What is Type 2 Diabetes?",
    paragraphs: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Type 2 diabetes is when your body has trouble using sugar (glucose) from food for energy. When you eat, your body turns food into sugar. A hormone called insulin helps move that sugar into your cells to use for energy.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "With type 2 diabetes, your body doesn't use insulin as well as it should. This causes sugar to build up in your blood instead of going into your cells.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "The good news is that what you eat can make a big difference. Choosing the right foods can help keep your blood sugar steady and help you feel your best.",
    ],
  },

  foodsToChoose: {
    heading: "Foods to Choose More Often",
    description: "These foods can help keep your blood sugar steady. Tap each one to learn more.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Non-Starchy Vegetables",
        description: "Vegetables like leafy greens, broccoli, peppers, and tomatoes are very low in carbs and won't raise your blood sugar much.",
        tip: "Fill half your plate with these vegetables at each meal.",
      },
      {
        name: "Whole Grains",
        description: "Brown rice, whole wheat bread, oatmeal, and quinoa have fiber that helps slow down how fast sugar enters your blood.",
        tip: "Look for 'whole grain' as the first ingredient on the label.",
      },
      {
        name: "Lean Proteins",
        description: "Chicken, fish, beans, eggs, and tofu don't raise blood sugar and help you feel full longer.",
        tip: "Choose a portion about the size of your palm.",
      },
      {
        name: "Healthy Fats",
        description: "Olive oil, avocados, nuts, and seeds are good for your heart and don't affect blood sugar.",
        tip: "A small handful of nuts makes a great snack.",
      },
      {
        name: "Berries",
        description: "Blueberries, strawberries, and raspberries are lower in sugar than many fruits and high in fiber.",
        tip: "Fresh or frozen without added sugar are both good choices.",
      },
    ],
  },

  foodsToLimit: {
    heading: "Foods to Limit",
    description: "These foods can cause blood sugar spikes. It's okay to have them sometimes, but try to limit how often.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Sugary Drinks",
        description: "Soda, sweet tea, fruit juice, and energy drinks have lots of sugar that quickly raises blood sugar.",
        tip: "Try water with lemon, or unsweetened tea instead.",
      },
      {
        name: "White Bread & Refined Grains",
        description: "White bread, white rice, and regular pasta turn into sugar quickly in your body.",
        tip: "Swap for whole grain versions when you can.",
      },
      {
        name: "Sweets & Desserts",
        description: "Candy, cookies, cake, and ice cream have lots of added sugar.",
        tip: "If you have a sweet treat, keep the portion small.",
      },
      {
        name: "Fried Foods",
        description: "Fried foods often have unhealthy fats and can affect how well insulin works.",
        tip: "Try baking, grilling, or air frying instead.",
      },
    ],
  },

  portionTips: {
    heading: "Easy Portion Tips",
    tips: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All tips below */
      "Use a smaller plate - it helps you eat less without feeling deprived.",
      "Fill half your plate with non-starchy vegetables first.",
      "Put a portion of protein about the size of your palm on one quarter of the plate.",
      "Put a portion of whole grains or starchy food about the size of your fist on the other quarter.",
      "Drink a glass of water before meals to help you feel full.",
    ],
  },

  sortingGame: {
    heading: "Food Sorting Game",
    instructions: "Can you tell which foods are better choices for managing blood sugar? Tap to sort each food.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All sorting items below */
      { name: "Broccoli", isGoodChoice: true },
      { name: "Grilled Chicken", isGoodChoice: true },
      { name: "Soda", isGoodChoice: false },
      { name: "Brown Rice", isGoodChoice: true },
      { name: "Candy Bar", isGoodChoice: false },
      { name: "French Fries", isGoodChoice: false },
      { name: "Salmon", isGoodChoice: true },
      { name: "Spinach Salad", isGoodChoice: true },
      { name: "White Bread", isGoodChoice: false },
      { name: "Fruit Juice", isGoodChoice: false },
    ],
  },

  quiz: {
    heading: "Check Your Knowledge",
    questions: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All questions below */
      {
        question: "Which type of grain is better for blood sugar control?",
        options: ["White rice", "Brown rice", "Both are the same"],
        correctIndex: 1,
        explanation: "Brown rice has more fiber, which helps slow down how fast sugar enters your blood.",
      },
      {
        question: "What should fill about half your plate at meals?",
        options: ["Bread and pasta", "Meat and cheese", "Non-starchy vegetables"],
        correctIndex: 2,
        explanation: "Non-starchy vegetables like leafy greens, broccoli, and peppers are low in carbs and very nutritious.",
      },
      {
        question: "Which drink is the best choice for managing blood sugar?",
        options: ["Orange juice", "Regular soda", "Water"],
        correctIndex: 2,
        explanation: "Water has no sugar or calories. Juice and soda have lots of sugar that quickly raises blood sugar.",
      },
      {
        question: "True or False: All fruits are bad for people with diabetes.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation: "False! Many fruits, especially berries, can be part of a healthy diet. The key is portion size and choosing whole fruits over juice.",
      },
    ],
  },
};

export default function Diabetes() {
  return <ConditionPageTemplate data={diabetesData} />;
}
