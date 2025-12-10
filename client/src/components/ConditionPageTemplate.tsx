import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, X, ThumbsUp, ThumbsDown, RefreshCw, ChevronRight, Printer, Utensils, ArrowRight } from "lucide-react";
import { LucideIcon } from "lucide-react";
import type { Recipe } from "@shared/schema";

// Helper to strip internal review markers from text for print output
function stripReviewMarkers(text: string): string {
  if (!text) return "";
  return text
    .replace(/\[CCFB DIETITIAN REVIEW\]/gi, "")
    .replace(/\[PLACEHOLDER.*?\]/gi, "")
    .replace(/\[RD REVIEW.*?\]/gi, "")
    .trim();
}

/*
  =====================================================================
  CONDITION PAGE TEMPLATE
  
  This template provides the structure for all condition-specific pages.
  Each condition page should import this and pass condition-specific data.
  
  All content should be marked [PLACEHOLDER - DIETITIAN REVIEW] until
  reviewed and approved by Chester County Food Bank dietitians.
  =====================================================================
*/

export interface FoodItem {
  name: string;
  description: string;
  tip?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SortingFood {
  name: string;
  isGoodChoice: boolean;
}

export interface ConditionData {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  whatIsIt: {
    heading: string;
    paragraphs: string[];
  };
  foodsToChoose: {
    heading: string;
    description: string;
    foods: FoodItem[];
  };
  foodsToLimit: {
    heading: string;
    description: string;
    foods: FoodItem[];
  };
  portionTips: {
    heading: string;
    tips: string[];
  };
  sortingGame: {
    heading: string;
    instructions: string;
    foods: SortingFood[];
  };
  quiz: {
    heading: string;
    questions: QuizQuestion[];
  };
}

interface ConditionPageTemplateProps {
  data: ConditionData;
}

function FoodCard({ food, variant }: { food: FoodItem; variant: "choose" | "limit" }) {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <Card 
      className={`p-4 cursor-pointer transition-all ${
        variant === "choose" 
          ? "border-l-4 border-l-green-500 hover:bg-green-50 dark:hover:bg-green-950/20" 
          : "border-l-4 border-l-red-400 hover:bg-red-50 dark:hover:bg-red-950/20"
      }`}
      onClick={() => setExpanded(!expanded)}
      data-testid={`food-card-${food.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-foreground">{food.name}</h4>
        <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${expanded ? 'rotate-90' : ''}`} />
      </div>
      {expanded && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {food.description}
          </p>
          {food.tip && (
            <p className="text-sm text-primary mt-2 font-medium">
              Tip: {food.tip}
            </p>
          )}
        </div>
      )}
    </Card>
  );
}

function FoodSortingGame({ data }: { data: ConditionData["sortingGame"] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [gameComplete, setGameComplete] = useState(false);

  const currentFood = data.foods[currentIndex];

  const handleAnswer = (userSaidGood: boolean) => {
    const isCorrect = userSaidGood === currentFood.isGoodChoice;
    setAnswered(isCorrect);
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setTimeout(() => {
      if (currentIndex + 1 >= data.foods.length) {
        setGameComplete(true);
      } else {
        setCurrentIndex(currentIndex + 1);
        setAnswered(null);
      }
    }, 1500);
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswered(null);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <Card className="p-6 text-center">
        <div className="text-4xl mb-4">
          {score >= data.foods.length * 0.8 ? "🎉" : score >= data.foods.length * 0.5 ? "👍" : "💪"}
        </div>
        <h4 className="text-xl font-semibold text-foreground mb-2">
          You got {score} out of {data.foods.length} correct!
        </h4>
        <p className="text-muted-foreground mb-4">
          {score >= data.foods.length * 0.8 
            ? "Great job! You really know your foods." 
            : "Keep learning - you're doing great!"}
        </p>
        <Button onClick={resetGame} data-testid="button-play-again">
          <RefreshCw className="h-4 w-4 mr-2" />
          Play Again
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="text-center mb-6">
        <p className="text-sm text-muted-foreground mb-1">
          Food {currentIndex + 1} of {data.foods.length}
        </p>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all"
            style={{ width: `${((currentIndex) / data.foods.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-6">
        <h4 className="text-2xl font-bold text-foreground mb-2">
          {currentFood.name}
        </h4>
        <p className="text-muted-foreground">
          Is this a better choice or should you limit it?
        </p>
      </div>

      {answered === null ? (
        <div className="flex gap-4 justify-center">
          <Button
            size="lg"
            className="flex-1 max-w-32 h-16 bg-green-500 hover:bg-green-600"
            onClick={() => handleAnswer(true)}
            data-testid="button-better-choice"
          >
            <ThumbsUp className="h-6 w-6 mr-2" />
            Better
          </Button>
          <Button
            size="lg"
            className="flex-1 max-w-32 h-16 bg-red-400 hover:bg-red-500"
            onClick={() => handleAnswer(false)}
            data-testid="button-limit"
          >
            <ThumbsDown className="h-6 w-6 mr-2" />
            Limit
          </Button>
        </div>
      ) : (
        <div 
          className={`text-center p-4 rounded-lg ${answered ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}
          data-testid="game-feedback"
        >
          <div className="flex items-center justify-center gap-2 text-lg font-semibold">
            {answered ? (
              <>
                <Check className="h-6 w-6 text-green-600" />
                <span className="text-green-700 dark:text-green-400" data-testid="feedback-correct">Correct!</span>
              </>
            ) : (
              <>
                <X className="h-6 w-6 text-red-600" />
                <span className="text-red-700 dark:text-red-400" data-testid="feedback-incorrect">
                  {currentFood.isGoodChoice ? "This is actually a better choice!" : "This one should be limited."}
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

function Quiz({ data }: { data: ConditionData["quiz"] }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const question = data.questions[currentQuestion];

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    if (index === question.correctIndex) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 >= data.questions.length) {
      setQuizComplete(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <Card className="p-6 text-center">
        <h4 className="text-xl font-semibold text-foreground mb-2">
          Quiz Complete!
        </h4>
        <p className="text-3xl font-bold text-primary mb-2">
          {score} / {data.questions.length}
        </p>
        <p className="text-muted-foreground mb-4">
          {score === data.questions.length 
            ? "Perfect score! You really understand this topic."
            : score >= data.questions.length / 2
            ? "Good job! Keep learning to improve even more."
            : "Keep practicing - every bit of learning helps!"}
        </p>
        <Button onClick={resetQuiz} data-testid="button-retake-quiz">
          <RefreshCw className="h-4 w-4 mr-2" />
          Take Quiz Again
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">
          Question {currentQuestion + 1} of {data.questions.length}
        </p>
        <h4 className="text-lg font-semibold text-foreground">
          {question.question}
        </h4>
      </div>

      <div className="space-y-2 mb-4">
        {question.options.map((option, index) => {
          let buttonClass = "w-full justify-start text-left h-auto py-3 px-4";
          
          if (selectedAnswer !== null) {
            if (index === question.correctIndex) {
              buttonClass += " bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-300";
            } else if (index === selectedAnswer) {
              buttonClass += " bg-red-100 dark:bg-red-900/30 border-red-400 text-red-800 dark:text-red-300";
            }
          }

          return (
            <Button
              key={index}
              variant="outline"
              className={buttonClass}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              data-testid={`quiz-option-${index}`}
            >
              <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
              {option}
            </Button>
          );
        })}
      </div>

      {showExplanation && (
        <div className="bg-muted/50 rounded-lg p-4 mb-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Explanation:</span> {question.explanation}
          </p>
        </div>
      )}

      {showExplanation && (
        <Button onClick={nextQuestion} className="w-full" data-testid="button-next-question">
          {currentQuestion + 1 >= data.questions.length ? "See Results" : "Next Question"}
        </Button>
      )}
    </Card>
  );
}

export default function ConditionPageTemplate({ data }: ConditionPageTemplateProps) {
  const [, setLocation] = useLocation();
  const Icon = data.icon;

  // Fetch all recipes and filter by condition for print
  const { data: allRecipes } = useQuery<Recipe[]>({
    queryKey: ['/api/recipes'],
  });

  // Filter recipes that match this condition and get up to 2 for printing
  const sampleRecipes = (allRecipes || [])
    .filter(recipe => recipe.conditions && recipe.conditions.includes(data.id))
    .slice(0, 2);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pb-20 md:pb-8 print-container">
      {/* Header - screen version */}
      <div className={`${data.color} py-8 px-4 no-print`}>
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/90 hover:text-white hover:bg-white/10 mb-4"
            onClick={() => setLocation("/conditions")}
            data-testid="button-back-conditions"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            All Conditions
          </Button>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center">
                <Icon className="h-9 w-9 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {data.title}
              </h1>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white/90 hover:text-white hover:bg-white/10"
              onClick={handlePrint}
              data-testid="button-print-condition"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print Guide
            </Button>
          </div>
        </div>
      </div>

      {/* Print-only header */}
      <div className="hidden print:block mb-6" aria-hidden="true">
        <h1 className="print-title text-3xl font-bold">
          {data.title} — Condition Guide
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-10">
        {/* What Is It Section */}
        <section aria-labelledby="what-is-it-heading" className="print-section">
          <h2 
            id="what-is-it-heading"
            className="text-2xl font-semibold text-foreground mb-4"
            data-testid="heading-what-is-it"
          >
            {data.whatIsIt.heading}
          </h2>
          <div className="space-y-4">
            {data.whatIsIt.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-muted-foreground text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Foods to Choose Section */}
        <section aria-labelledby="foods-choose-heading" className="print-section">
          <div className="flex items-center gap-3 mb-4 print:block">
            <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center print:hidden">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h2 
                id="foods-choose-heading"
                className="text-2xl font-semibold text-foreground"
                data-testid="heading-foods-choose"
              >
                {data.foodsToChoose.heading}
              </h2>
            </div>
          </div>
          {/* Screen: Interactive tap instruction */}
          <p className="text-muted-foreground mb-4 print:hidden">
            {data.foodsToChoose.description} Tap each one to learn more.
          </p>
          {/* Print: Static instruction without tap language */}
          <p className="text-muted-foreground mb-4 hidden print:block">
            These food groups can help. Talk with your dietitian for more examples.
          </p>
          {/* Screen: Interactive food cards */}
          <div className="space-y-3 print:hidden">
            {data.foodsToChoose.foods.map((food) => (
              <FoodCard key={food.name} food={food} variant="choose" />
            ))}
          </div>
          {/* Print: Simple list format */}
          <ul className="hidden print:block print-food-list">
            {data.foodsToChoose.foods.map((food) => (
              <li key={food.name} className="print-food-item">
                <strong>{food.name}</strong>
                {food.description && <span> — {food.description}</span>}
              </li>
            ))}
          </ul>
        </section>

        {/* Foods to Limit Section */}
        <section aria-labelledby="foods-limit-heading" className="print-section">
          <div className="flex items-center gap-3 mb-4 print:block">
            <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center print:hidden">
              <X className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <h2 
                id="foods-limit-heading"
                className="text-2xl font-semibold text-foreground"
                data-testid="heading-foods-limit"
              >
                {data.foodsToLimit.heading}
              </h2>
            </div>
          </div>
          {/* Screen: Interactive tap instruction */}
          <p className="text-muted-foreground mb-4 print:hidden">
            {data.foodsToLimit.description} Tap each one to learn more.
          </p>
          {/* Print: Static instruction without tap language */}
          <p className="text-muted-foreground mb-4 hidden print:block">
            Try to limit these foods when possible. Your dietitian can help you find alternatives.
          </p>
          {/* Screen: Interactive food cards */}
          <div className="space-y-3 print:hidden">
            {data.foodsToLimit.foods.map((food) => (
              <FoodCard key={food.name} food={food} variant="limit" />
            ))}
          </div>
          {/* Print: Simple list format */}
          <ul className="hidden print:block print-food-list">
            {data.foodsToLimit.foods.map((food) => (
              <li key={food.name} className="print-food-item">
                <strong>{food.name}</strong>
                {food.description && <span> — {food.description}</span>}
              </li>
            ))}
          </ul>
        </section>

        {/* Portion Tips Section */}
        <section aria-labelledby="portion-tips-heading" className="print-section">
          <Card className="p-5 bg-accent/50">
            <h2 
              id="portion-tips-heading"
              className="text-xl font-semibold text-foreground mb-4"
              data-testid="heading-portion-tips"
            >
              {data.portionTips.heading}
            </h2>
            {/* [PLACEHOLDER - DIETITIAN REVIEW] Portion tips need review */}
            <ul className="space-y-3">
              {data.portionTips.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-sm font-medium text-primary">{index + 1}</span>
                  </span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Food Sorting Game - hidden in print */}
        <section aria-labelledby="sorting-game-heading" className="sorting-game-section no-print">
          <h2 
            id="sorting-game-heading"
            className="text-2xl font-semibold text-foreground mb-2"
            data-testid="heading-sorting-game"
          >
            {data.sortingGame.heading}
          </h2>
          <p className="text-muted-foreground mb-4">
            {data.sortingGame.instructions}
          </p>
          {/* [PLACEHOLDER - DIETITIAN REVIEW] Sorting game foods need review */}
          <FoodSortingGame data={data.sortingGame} />
        </section>

        {/* Quiz Section - hidden in print */}
        <section aria-labelledby="quiz-heading" className="quiz-section no-print">
          <h2 
            id="quiz-heading"
            className="text-2xl font-semibold text-foreground mb-2"
            data-testid="heading-quiz"
          >
            {data.quiz.heading}
          </h2>
          <p className="text-muted-foreground mb-4">
            Test what you've learned with these quick questions.
          </p>
          {/* [PLACEHOLDER - DIETITIAN REVIEW] Quiz questions and answers need review */}
          <Quiz data={data.quiz} />
        </section>

        {/* View Tailored Recipes Button */}
        <section className="no-print">
          <Card className="p-6 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center shrink-0">
                <Utensils className="h-7 w-7 text-green-600" />
              </div>
              <div className="text-center sm:text-left flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Ready to Cook?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Find recipes specially selected for people managing {data.title.toLowerCase()}.
                </p>
              </div>
              <Button 
                size="lg"
                onClick={() => setLocation(`/medically-tailored?condition=${data.id}`)}
                className="w-full sm:w-auto"
                data-testid="button-view-tailored-recipes"
              >
                View Tailored Recipes
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </Card>
        </section>

        {/* Call to Action - hidden in print */}
        <section className="text-center py-6 no-print">
          <Card className="p-6 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Find Recipes for {data.title}
            </h3>
            <p className="text-muted-foreground mb-4">
              Discover delicious recipes that support your health goals.
            </p>
            <Button 
              size="lg"
              onClick={() => setLocation(`/recipes?condition=${data.id}`)}
              data-testid="button-find-recipes"
            >
              Browse Recipes
            </Button>
          </Card>
        </section>

        {/* Print-only: Sample Recipes Section */}
        {sampleRecipes.length > 0 && (
          <section className="hidden print:block print-section" aria-hidden="true">
            <h2 className="print-section-title text-xl font-semibold mb-4">
              Sample Recipes for {data.title}
            </h2>
            <div className="print-recipes-container">
              {sampleRecipes.map((recipe) => (
                <div key={recipe.id} className="recipe-print-card border p-4 mb-4">
                  <h3 className="font-semibold text-lg mb-2">{recipe.title}</h3>
                  <p className="text-sm mb-3">
                    <strong>Prep:</strong> {recipe.prepTime} 
                    {recipe.cookTime && <> | <strong>Cook:</strong> {recipe.cookTime}</>} 
                    {" "}| <strong>Serves:</strong> {recipe.servings}
                  </p>
                  
                  {/* Ingredients */}
                  {recipe.ingredients && recipe.ingredients.length > 0 && (
                    <div className="mb-3">
                      <h4 className="font-semibold text-sm mb-1">Ingredients:</h4>
                      <ul className="print-ingredients-list text-sm">
                        {recipe.ingredients.map((ingredient, idx) => (
                          <li key={idx}>{ingredient}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {/* Instructions/Steps */}
                  {recipe.instructions && recipe.instructions.length > 0 && (
                    <div className="mb-3">
                      <h4 className="font-semibold text-sm mb-1">Directions:</h4>
                      <ol className="print-directions-list text-sm">
                        {recipe.instructions.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  
                  {/* Benefits - cleaned up formatting with review markers stripped */}
                  {recipe.benefits && (
                    <div className="mt-3 pt-2 border-t">
                      <p className="text-sm italic print-benefits">
                        <strong>Health Benefits:</strong> {stripReviewMarkers(recipe.benefits)}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Print-only: Bottom button for screen view */}
        <div className="text-center mt-6 no-print">
          <Button
            variant="outline"
            onClick={handlePrint}
            className="flex items-center gap-2 mx-auto"
            data-testid="button-print-condition-bottom"
          >
            <Printer className="h-4 w-4" />
            Print This Condition Guide
          </Button>
        </div>

        {/* Print footer - only visible when printing */}
        <footer className="print-footer hidden" aria-label="Print footer">
          <p>
            Educational only — consult a healthcare provider for personal needs.
          </p>
        </footer>
      </div>
    </div>
  );
}
