import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Check, AlertTriangle, Clock } from "lucide-react";

interface MealLoggerProps {
  mealType: 'breakfast' | 'lunch' | 'dinner';
  onMealLogged: (mealType: 'breakfast' | 'lunch' | 'dinner', consumed: boolean) => void;
  onClose: () => void;
}

export const MealLogger = ({ mealType, onMealLogged, onClose }: MealLoggerProps) => {
  const [selectedOption, setSelectedOption] = useState<boolean | null>(null);

 const handleSubmit = async () => {
  if (selectedOption !== null) {
    onMealLogged(mealType, selectedOption);

    const status = selectedOption ? "consumed" : "skipped";

    try {
      const response = await fetch("http://localhost:5000/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mealType, status }),
      });

      if (response.ok) {
        console.log("✅ Meal logged successfully");
        onClose(); // Optional: close popup after logging
      } else {
        console.error("❌ Failed to log meal");
      }
    } catch (error) {
      console.error("❌ Error logging meal:", error);
    }
  }
};


  const getMealIcon = () => {
    switch (mealType) {
      case 'breakfast':
        return '🌅';
      case 'lunch':
        return '☀️';
      case 'dinner':
        return '🌙';
    }
  };

  const getMealTime = () => {
    switch (mealType) {
      case 'breakfast':
        return '7:00 - 10:00 AM';
      case 'lunch':
        return '12:00 - 2:00 PM';
      case 'dinner':
        return '6:00 - 9:00 PM';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </Button>
          <div className="text-4xl mb-2">{getMealIcon()}</div>
          <CardTitle className="capitalize">{mealType} Log</CardTitle>
          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-3 h-3" />
            {getMealTime()}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-center text-muted-foreground">
            Did you have your {mealType} today?
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={selectedOption === true ? "default" : "outline"}
              className={`h-20 flex-col gap-2 ${
                selectedOption === true ? "bg-success hover:bg-success/90" : ""
              }`}
              onClick={() => setSelectedOption(true)}
            >
              <Check className="w-6 h-6" />
              <span>Yes, I ate</span>
            </Button>
            
            <Button
              variant={selectedOption === false ? "default" : "outline"}
              className={`h-20 flex-col gap-2 ${
                selectedOption === false ? "bg-destructive hover:bg-destructive/90" : ""
              }`}
              onClick={() => setSelectedOption(false)}
            >
              <AlertTriangle className="w-6 h-6" />
              <span>Skipped</span>
            </Button>
          </div>
          
          {selectedOption === false && (
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive font-medium">Meal Skipped</p>
              <p className="text-xs text-muted-foreground">
                Try to maintain regular meal times for better health. Consider setting a reminder for tomorrow.
              </p>
            </div>
          )}
          
          {selectedOption === true && (
            <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
              <p className="text-sm text-success font-medium">Great job!</p>
              <p className="text-xs text-muted-foreground">
                You're maintaining healthy eating habits. Keep it up!
              </p>
            </div>
          )}
          
          <Button 
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className="w-full"
            size="lg"
          >
            Log {mealType}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};