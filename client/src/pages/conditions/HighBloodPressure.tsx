import { Activity } from "lucide-react";
import ConditionPageTemplate, { ConditionData } from "@/components/ConditionPageTemplate";

// ============================================
// RD REVIEW SECTION - EDUCATIONAL TEXT
// Dietitians can update the plain language content here.
// Keep sections and keys the same so the UI does not break.
// ============================================

/*
  =====================================================================
  HIGH BLOOD PRESSURE CONDITION PAGE
  
  [PLACEHOLDER - DIETITIAN REVIEW]
  ALL content on this page is placeholder text and needs to be reviewed
  and approved by Chester County Food Bank dietitians before publishing.
  
  To update content:
  1. Review each section below
  2. Replace placeholder text with approved content
  3. Ensure language is simple and low-literacy friendly
  =====================================================================
*/

const highBloodPressureData: ConditionData = {
  id: "high-blood-pressure",
  title: "High Blood Pressure",
  icon: Activity,
  color: "bg-red-500",

  whatIsIt: {
    heading: "What is High Blood Pressure?",
    paragraphs: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Blood pressure is how hard your blood pushes against the walls of your blood vessels as your heart pumps. When this pressure stays too high over time, it's called high blood pressure (or hypertension).",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "High blood pressure often has no symptoms, but it can damage your heart, blood vessels, kidneys, and other parts of your body over time. That's why it's sometimes called the 'silent killer.'",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "The good news is that eating the right foods can help lower blood pressure naturally. Small changes in what you eat can make a real difference.",
    ],
  },

  foodsToChoose: {
    heading: "Foods to Choose More Often",
    description: "These foods can help lower blood pressure. Tap each one to learn more.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Leafy Green Vegetables",
        description: "Spinach, kale, lettuce, and other leafy greens are high in potassium, which helps lower blood pressure.",
        tip: "Add a handful of spinach to smoothies - you won't even taste it!",
      },
      {
        name: "Berries",
        description: "Blueberries, strawberries, and other berries have compounds that help relax blood vessels.",
        tip: "Fresh or frozen berries work great - add them to oatmeal or yogurt.",
      },
      {
        name: "Bananas & Potatoes",
        description: "These are high in potassium, a mineral that helps balance out the effects of salt.",
        tip: "One banana or a medium baked potato gives you a good dose of potassium.",
      },
      {
        name: "Fish (Especially Fatty Fish)",
        description: "Salmon, mackerel, and sardines have omega-3 fats that are good for your heart and blood vessels.",
        tip: "Try to eat fish at least twice a week.",
      },
      {
        name: "Beans & Lentils",
        description: "Beans are high in potassium, magnesium, and fiber - all helpful for blood pressure.",
        tip: "Canned beans work just as well - just rinse them to reduce sodium.",
      },
      {
        name: "Oats",
        description: "Oatmeal is high in fiber and has been shown to help lower blood pressure.",
        tip: "Choose plain oats and add your own fruit instead of flavored packets with added sugar.",
      },
    ],
  },

  foodsToLimit: {
    heading: "Foods to Limit",
    description: "These foods can raise blood pressure. Try to eat them less often.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Salty & Processed Foods",
        description: "Chips, deli meats, canned soups, and fast food are often very high in sodium (salt).",
        tip: "Check labels and look for 'low sodium' versions.",
      },
      {
        name: "Cured & Deli Meats",
        description: "Bacon, ham, hot dogs, and lunch meats are high in sodium used to preserve them.",
        tip: "Try fresh chicken or turkey breast instead of deli slices.",
      },
      {
        name: "Salty Snacks",
        description: "Chips, pretzels, salted nuts, and crackers can add a lot of sodium to your diet.",
        tip: "Choose unsalted nuts or fresh vegetables for snacking.",
      },
      {
        name: "Canned Foods with Added Salt",
        description: "Many canned vegetables, soups, and sauces have lots of added sodium.",
        tip: "Look for 'no salt added' versions, or rinse canned vegetables before eating.",
      },
      {
        name: "Alcohol",
        description: "Drinking too much alcohol can raise blood pressure and make medications less effective.",
        tip: "If you drink, keep it moderate - no more than one drink a day for women, two for men.",
      },
    ],
  },

  portionTips: {
    heading: "Easy Tips to Cut Salt",
    tips: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All tips below */
      "Taste your food before adding salt - you might not need it.",
      "Use herbs, spices, lemon juice, or vinegar to add flavor instead of salt.",
      "Cook more meals at home - restaurant food is often very salty.",
      "Check food labels: aim for less than 600mg sodium per serving.",
      "Rinse canned beans and vegetables to wash off some of the salt.",
    ],
  },

  sortingGame: {
    heading: "Food Sorting Game",
    instructions: "Can you tell which foods are better choices for blood pressure? Tap to sort each food.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All sorting items below */
      { name: "Bacon", isGoodChoice: false },
      { name: "Fresh Spinach", isGoodChoice: true },
      { name: "Banana", isGoodChoice: true },
      { name: "Grilled Salmon", isGoodChoice: true },
      { name: "Potato Chips", isGoodChoice: false },
      { name: "Canned Soup", isGoodChoice: false },
      { name: "Blueberries", isGoodChoice: true },
      { name: "Hot Dogs", isGoodChoice: false },
      { name: "Deli Ham", isGoodChoice: false },
      { name: "Baked Potato", isGoodChoice: true },
    ],
  },

  quiz: {
    heading: "Check Your Knowledge",
    questions: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All questions below */
      {
        question: "Which mineral helps lower blood pressure by balancing out sodium?",
        options: ["Iron", "Potassium", "Calcium"],
        correctIndex: 1,
        explanation: "Potassium helps your body get rid of excess sodium and relaxes blood vessel walls, both of which lower blood pressure.",
      },
      {
        question: "Which of these foods is highest in sodium (salt)?",
        options: ["Fresh chicken breast", "Deli turkey slices", "Plain rice"],
        correctIndex: 1,
        explanation: "Deli meats are processed with lots of salt to preserve them. Fresh chicken and plain rice have very little sodium.",
      },
      {
        question: "What's a good way to add flavor to food without using salt?",
        options: ["Soy sauce", "Herbs and lemon juice", "Bottled salad dressing"],
        correctIndex: 1,
        explanation: "Fresh herbs, spices, and lemon juice add lots of flavor without any sodium. Soy sauce and many dressings are high in salt.",
      },
      {
        question: "How often should you try to eat fish for heart health?",
        options: ["Once a month", "At least twice a week", "Every day"],
        correctIndex: 1,
        explanation: "Eating fatty fish like salmon at least twice a week provides omega-3 fats that support healthy blood pressure.",
      },
      {
        question: "True or False: Rinsing canned beans can reduce their sodium content.",
        options: ["True", "False"],
        correctIndex: 0,
        explanation: "True! Rinsing canned beans under water can wash away up to 40% of the added sodium.",
      },
    ],
  },
};

export default function HighBloodPressure() {
  return <ConditionPageTemplate data={highBloodPressureData} />;
}
