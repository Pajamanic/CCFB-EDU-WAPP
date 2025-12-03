import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Home from "@/pages/Home";
import Recipes from "@/pages/Recipes";
import RecipeDetailPage from "@/pages/RecipeDetailPage";
import Resources from "@/pages/Resources";
import Learn from "@/pages/Learn";
import Conditions from "@/pages/Conditions";
import Diabetes from "@/pages/conditions/Diabetes";
import HighBloodPressure from "@/pages/conditions/HighBloodPressure";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/recipes" component={Recipes} />
      <Route path="/recipes/:id" component={RecipeDetailPage} />
      <Route path="/resources" component={Resources} />
      <Route path="/learn" component={Learn} />
      <Route path="/conditions" component={Conditions} />
      <Route path="/conditions/diabetes" component={Diabetes} />
      <Route path="/conditions/high-blood-pressure" component={HighBloodPressure} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Router />
          </main>
          <BottomNav />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
