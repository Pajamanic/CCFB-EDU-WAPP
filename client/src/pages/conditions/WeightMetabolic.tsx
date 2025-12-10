import { Scale } from "lucide-react";
import ConditionPageTemplate, { ConditionData } from "@/components/ConditionPageTemplate";

// ============================================
// RD REVIEW SECTION - EDUCATIONAL TEXT
// Dietitians can update the plain language content here.
// Keep sections and keys the same so the UI does not break.
// ============================================

/*
  =====================================================================
  WEIGHT & METABOLIC HEALTH CONDITION PAGE
  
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

const weightMetabolicData: ConditionData = {
  id: "weight-metabolic",
  title: "Weight & Metabolic Health",
  icon: Scale,
  color: "bg-orange-500",

  whatIsIt: {
    heading: "What is Metabolic Health?",
    paragraphs: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Metabolic health is about how well your body uses the food you eat for energy. When your metabolism is healthy, your body handles blood sugar, blood pressure, and weight more easily.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "Being overweight can make it harder for your body to do its job. This can lead to other health problems like diabetes, high blood pressure, and heart disease.",
      /* [PLACEHOLDER - DIETITIAN REVIEW] */
      "The good news is that eating nutritious foods that fill you up can help you reach and stay at a healthy weight. You don't need special diets - just choosing the right foods can make a big difference.",
    ],
  },

  foodsToChoose: {
    heading: "Foods to Choose More Often",
    description: "These foods fill you up, give you energy, and help you stay at a healthy weight. Tap each one to learn more.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Non-Starchy Vegetables",
        description: "Leafy greens, broccoli, peppers, and tomatoes are low in calories but fill you up with fiber and nutrients.",
        tip: "Fill half your plate with these vegetables at every meal.",
      },
      {
        name: "Lean Proteins",
        description: "Chicken, fish, beans, eggs, and tofu help you feel full longer and give your body what it needs to stay strong.",
        tip: "Include protein at every meal to help control hunger.",
      },
      {
        name: "High-Fiber Foods",
        description: "Beans, lentils, oatmeal, and whole grains have fiber that helps you feel full and keeps your digestion healthy.",
        tip: "Aim to eat some high-fiber food at every meal.",
      },
      {
        name: "Water",
        description: "Drinking water instead of sugary drinks saves you a lot of calories and is better for your body.",
        tip: "Drink a glass of water before meals to help you feel full.",
      },
      {
        name: "Fruits",
        description: "Fresh fruits give you natural sweetness plus fiber and vitamins. They're a great snack choice.",
        tip: "Reach for fruit when you want something sweet instead of candy or cookies.",
      },
    ],
  },

  foodsToLimit: {
    heading: "Foods to Limit",
    description: "These foods have a lot of calories but don't fill you up. Eating less of them can help with weight.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All foods below */
      {
        name: "Sugary Drinks",
        description: "Soda, sweet tea, fruit punch, and energy drinks have lots of sugar and calories but don't make you feel full.",
        tip: "Switch to water, unsweetened tea, or water with lemon.",
      },
      {
        name: "Fried Foods",
        description: "Fried foods have a lot of extra calories from the oil they're cooked in.",
        tip: "Try baking, grilling, or air frying instead.",
      },
      {
        name: "Sweets & Desserts",
        description: "Candy, cookies, cake, and ice cream have lots of sugar and calories.",
        tip: "Save sweets for special treats and keep portions small.",
      },
      {
        name: "Processed Snacks",
        description: "Chips, crackers, and packaged snacks are easy to overeat and often have lots of calories.",
        tip: "Try fresh vegetables with hummus or a small handful of nuts instead.",
      },
      {
        name: "Large Portions",
        description: "Eating too much of any food, even healthy food, can lead to weight gain.",
        tip: "Use smaller plates and bowls to help control portions.",
      },
    ],
  },

  portionTips: {
    heading: "A Sample Day of Healthy Eating",
    tips: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All tips below - Sample plate/daily pattern */
      "Breakfast: Oatmeal with berries and a handful of nuts, water or unsweetened tea.",
      "Lunch: A big salad with grilled chicken, beans, and vegetables with olive oil dressing.",
      "Snack: An apple with a tablespoon of peanut butter.",
      "Dinner: Baked fish with roasted vegetables and a small portion of brown rice.",
      "Evening: If hungry, try a small portion of plain yogurt with fruit.",
      "Throughout the day: Drink plenty of water instead of sugary drinks.",
    ],
  },

  sortingGame: {
    heading: "Food Sorting Game",
    instructions: "Can you tell which foods are better choices for staying at a healthy weight? Tap to sort each food.",
    foods: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All sorting items below */
      { name: "Grilled Chicken", isGoodChoice: true },
      { name: "Soda", isGoodChoice: false },
      { name: "Broccoli", isGoodChoice: true },
      { name: "French Fries", isGoodChoice: false },
      { name: "Black Beans", isGoodChoice: true },
      { name: "Candy Bar", isGoodChoice: false },
      { name: "Water", isGoodChoice: true },
      { name: "Apple", isGoodChoice: true },
      { name: "Potato Chips", isGoodChoice: false },
      { name: "Fruit Punch", isGoodChoice: false },
    ],
  },

  quiz: {
    heading: "Check Your Knowledge",
    questions: [
      /* [PLACEHOLDER - DIETITIAN REVIEW] All questions below */
      {
        question: "Which drink is best for staying at a healthy weight?",
        options: ["Soda", "Fruit juice", "Water"],
        correctIndex: 2,
        explanation: "Water has no calories and helps keep you hydrated. Soda and fruit juice have a lot of sugar and calories.",
      },
      {
        question: "What should fill about half your plate at meals?",
        options: ["Bread and pasta", "Meat", "Non-starchy vegetables"],
        correctIndex: 2,
        explanation: "Non-starchy vegetables like salad, broccoli, and peppers are low in calories but fill you up with fiber and nutrients.",
      },
      {
        question: "Which snack is a better choice?",
        options: ["A bag of chips", "An apple with peanut butter", "A candy bar"],
        correctIndex: 1,
        explanation: "An apple with peanut butter gives you fiber and protein that help you feel full. Chips and candy have lots of calories but don't satisfy hunger for long.",
      },
      {
        question: "True or False: You have to eat special diet foods to lose weight.",
        options: ["True", "False"],
        correctIndex: 1,
        explanation: "False! You can reach a healthy weight by eating regular, nutritious foods like vegetables, fruits, lean proteins, and whole grains. No special products needed.",
      },
    ],
  },
};

export default function WeightMetabolic() {
  return <ConditionPageTemplate data={weightMetabolicData} />;
}
