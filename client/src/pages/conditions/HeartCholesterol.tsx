import { Heart } from "lucide-react";
import ConditionPageTemplate, { ConditionData } from "@/components/ConditionPageTemplate";

// ============================================
// RD REVIEW SECTION - EDUCATIONAL TEXT
// Dietitians can update the plain language content here.
// Keep sections and keys the same so the UI does not break.
// ============================================

/*
  =====================================================================
  HEART & CHOLESTEROL CONDITION PAGE
  
  [PLACEHOLDER - DIETITIAN REVIEW]
  ALL content on this page is placeholder text and needs to be reviewed
  and approved by Chester County Food Bank dietitians before publishing.
  
  EDITABLE SECTIONS FOR CCFB DIETITIANS:
  - whatIsIt.paragraphs: Explanation of the condition
  - foodsToChoose.foods: List of recommended foods
  - foodsToLimit.foods: List of foods to limit
  - portionTips.tips: Sample plate/daily pattern tips
  - sortingGame.foods: Interactive game foods
  - quiz.questions: Quiz questions and answers
  =====================================================================
*/

const heartCholesterolData: ConditionData = {
  id: "heart-cholesterol",
  title: "Heart & Cholesterol",
  icon: Heart,
  color: "bg-pink-500",

  whatIsIt: {
    heading: "What is Heart Disease & High Cholesterol?",
    paragraphs: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Your heart pumps blood throughout your body. When the blood vessels that carry blood get clogged or narrow, your heart has to work harder. This can lead to heart disease.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Cholesterol is a waxy substance in your blood. Some cholesterol is good, but too much of the bad kind can build up in your blood vessels and make them narrow. This raises your risk of heart attack and stroke.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "The good news is that eating heart-healthy foods can help lower your cholesterol and protect your heart. Small changes in what you eat can make a real difference.",
    ],
  },

  foodsToChoose: {
    heading: "Foods to Choose More Often",
    description: "These foods can help lower cholesterol and keep your heart healthy. Tap each one to learn more.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "High-Fiber Foods",
        description: "Oatmeal, beans, and whole grains have fiber that helps remove cholesterol from your body.",
        tip: "Start your day with oatmeal - it's one of the best foods for lowering cholesterol.",
      },
      {
        name: "Fruits & Vegetables",
        description: "Colorful fruits and vegetables are full of vitamins and fiber that protect your heart.",
        tip: "Try to eat fruits and vegetables at every meal - fresh, frozen, or canned all count.",
      },
      {
        name: "Fish with Healthy Fats",
        description: "Salmon, mackerel, sardines, and tuna have omega-3 fats that are very good for your heart.",
        tip: "Try to eat fish at least twice a week.",
      },
      {
        name: "Beans & Lentils",
        description: "Beans are high in fiber and protein, and very low in fat. They're great for heart health.",
        tip: "Add beans to soups, salads, or tacos for an easy heart-healthy boost.",
      },
      {
        name: "Unsalted Nuts",
        description: "Walnuts, almonds, and other nuts have healthy fats that can help lower bad cholesterol.",
        tip: "A small handful of nuts makes a great snack - just choose unsalted.",
      },
      {
        name: "Olive Oil",
        description: "Olive oil is a healthy fat that can replace butter and other less healthy fats.",
        tip: "Use olive oil for cooking and salad dressings instead of butter.",
      },
    ],
  },

  foodsToLimit: {
    heading: "Foods to Limit",
    description: "These foods can raise your cholesterol and hurt your heart. Try to eat them less often.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Fried Foods",
        description: "Fried chicken, french fries, and doughnuts are often cooked in unhealthy fats.",
        tip: "Try baking, grilling, or air frying instead of deep frying.",
      },
      {
        name: "Fatty Meats",
        description: "Bacon, sausage, hot dogs, and fatty cuts of beef have a lot of saturated fat.",
        tip: "Choose lean meats like chicken breast, turkey, or fish more often.",
      },
      {
        name: "Full-Fat Dairy",
        description: "Whole milk, butter, and full-fat cheese have saturated fat that can raise cholesterol.",
        tip: "Switch to low-fat or skim milk and use less cheese.",
      },
      {
        name: "Packaged Baked Goods",
        description: "Cookies, cakes, and pastries often have unhealthy fats and lots of sugar.",
        tip: "Save these for special occasions and keep portions small.",
      },
      {
        name: "Salty Snacks",
        description: "Chips, crackers, and salty snacks can raise blood pressure, which strains your heart.",
        tip: "Choose unsalted nuts or fresh vegetables for snacking.",
      },
    ],
  },

  portionTips: {
    heading: "A Heart-Healthy Plate",
    tips: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All tips below - Sample plate/daily pattern */
      "Fill half your plate with colorful vegetables and fruits.",
      "Put a portion of whole grains (like brown rice or whole wheat bread) on one quarter of the plate.",
      "Put a portion of lean protein (fish, chicken, or beans) on the other quarter.",
      "Use a small amount of olive oil instead of butter.",
      "Drink water or unsweetened tea instead of sugary drinks.",
      "For dessert, try fresh fruit with a small sprinkle of nuts.",
    ],
  },

  sortingGame: {
    heading: "Food Sorting Game",
    instructions: "Can you tell which foods are better choices for your heart? Tap to sort each food.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All sorting items below */
      { name: "Grilled Salmon", isGoodChoice: true },
      { name: "Bacon", isGoodChoice: false },
      { name: "Oatmeal", isGoodChoice: true },
      { name: "Fried Chicken", isGoodChoice: false },
      { name: "Black Beans", isGoodChoice: true },
      { name: "Walnuts", isGoodChoice: true },
      { name: "Hot Dog", isGoodChoice: false },
      { name: "Olive Oil", isGoodChoice: true },
      { name: "Butter", isGoodChoice: false },
      { name: "Doughnuts", isGoodChoice: false },
    ],
  },

  quiz: {
    heading: "Check Your Knowledge",
    questions: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All questions below */
      {
        question: "Which type of fat is best for your heart?",
        options: ["Saturated fat (from butter and fatty meat)", "Unsaturated fat (from olive oil and fish)", "Both are equally good"],
        correctIndex: 1,
        explanation: "Unsaturated fats from olive oil, fish, and nuts can actually help lower bad cholesterol and protect your heart.",
      },
      {
        question: "Which breakfast is best for lowering cholesterol?",
        options: ["Bacon and eggs fried in butter", "Oatmeal with berries", "A doughnut and coffee"],
        correctIndex: 1,
        explanation: "Oatmeal has soluble fiber that helps remove cholesterol from your body. Add berries for extra heart-healthy benefits!",
      },
      {
        question: "How often should you try to eat fish for heart health?",
        options: ["Once a month", "At least twice a week", "Every day"],
        correctIndex: 1,
        explanation: "Eating fatty fish like salmon at least twice a week provides omega-3 fats that are very good for your heart.",
      },
      {
        question: "True or False: All fats are bad for your heart.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation: "False! Healthy fats from olive oil, nuts, and fish are actually good for your heart. It's the saturated and trans fats you should limit.",
      },
    ],
  },
};

export default function HeartCholesterol() {
  return <ConditionPageTemplate data={heartCholesterolData} />;
}
