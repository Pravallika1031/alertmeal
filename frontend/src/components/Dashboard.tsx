import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Utensils, Clock, TrendingUp, Bell, Settings } from "lucide-react";
import { MealLogger } from "./MealLogger";
import { MealChart } from "./MealChart";
import { RiskIndicator } from "./RiskIndicator";
import { cn } from "@/lib/utils";

interface MealStatus {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner';
  consumed: boolean;
  time?: string;
  date: string;
}

export const Dashboard = () => {
  const [todayMeals, setTodayMeals] = useState<MealStatus[]>([
    { id: '1', type: 'breakfast', consumed: false, date: new Date().toISOString().split('T')[0] },
    { id: '2', type: 'lunch', consumed: false, date: new Date().toISOString().split('T')[0] },
    { id: '3', type: 'dinner', consumed: false, date: new Date().toISOString().split('T')[0] }
  ]);
  
  const [showMealLogger, setShowMealLogger] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | null>(null);
  const [showChart, setShowChart] = useState(false);

  const handleMealLogged = (mealType: 'breakfast' | 'lunch' | 'dinner', consumed: boolean) => {
    setTodayMeals(prev => prev.map(meal => 
      meal.type === mealType 
        ? { ...meal, consumed, time: consumed ? new Date().toLocaleTimeString() : undefined }
        : meal
    ));
    setShowMealLogger(false);
    setSelectedMeal(null);
  };

  const openMealLogger = (mealType: 'breakfast' | 'lunch' | 'dinner') => {
    setSelectedMeal(mealType);
    setShowMealLogger(true);
  };

  const completedMeals = todayMeals.filter(meal => meal.consumed).length;
  const completionRate = Math.round((completedMeals / 3) * 100);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">AlertMeal</h1>
            <p className="text-muted-foreground">Smart meal tracking for healthier habits</p>
          </div>
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Today's Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">{completedMeals}/3</div>
              <p className="text-xs text-muted-foreground">meals completed</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{completionRate}%</div>
              <p className="text-xs text-muted-foreground">this week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">7</div>
              <p className="text-xs text-muted-foreground">days</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Risk Alert</CardTitle>
            </CardHeader>
            <CardContent>
              <RiskIndicator />
            </CardContent>
          </Card>
        </div>

        {/* Today's Meals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="w-5 h-5" />
              Today's Meals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {todayMeals.map((meal) => (
                <div
                  key={meal.id}
                  className={cn(
                    "p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-md",
                    meal.consumed 
                      ? "border-success bg-success/5" 
                      : "border-muted hover:border-primary"
                  )}
                  onClick={() => openMealLogger(meal.type)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold capitalize">{meal.type}</h3>
                    <Badge 
                      variant={meal.consumed ? "default" : "secondary"}
                      className={meal.consumed ? "bg-success" : ""}
                    >
                      {meal.consumed ? "Completed" : "Pending"}
                    </Badge>
                  </div>
                  {meal.time && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {meal.time}
                    </div>
                  )}
                  {!meal.consumed && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Tap to log this meal
                    </p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Charts and Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Weekly Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MealChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Smart Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                <p className="text-sm font-medium">Lunch Risk Alert</p>
                <p className="text-xs text-muted-foreground">
                  Based on your pattern, you might skip lunch today. Consider setting a reminder for 12:30 PM.
                </p>
              </div>
              <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                <p className="text-sm font-medium">Great Progress!</p>
                <p className="text-xs text-muted-foreground">
                  You've been consistent with breakfast this week. Keep it up!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Chart View Button */}
        <div className="text-center">
          <Button 
            onClick={() => setShowChart(true)}
            size="lg"
            className="bg-primary hover:bg-primary/90"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            View Detailed Trends
          </Button>
        </div>
      </div>

      {/* Meal Logger Modal */}
      {showMealLogger && selectedMeal && (
        <MealLogger
          mealType={selectedMeal}
          onMealLogged={handleMealLogged}
          onClose={() => {
            setShowMealLogger(false);
            setSelectedMeal(null);
          }}
        />
      )}
    </div>
  );
};