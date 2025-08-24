import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, Clock } from "lucide-react";

type RiskLevel = 'low' | 'medium' | 'high';

export const RiskIndicator = () => {
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('low');
  const [nextMealRisk, setNextMealRisk] = useState('lunch');

  // Simple risk calculation based on current time and meal patterns
  useEffect(() => {
    const calculateRisk = () => {
      const now = new Date();
      const hour = now.getHours();
      
      // Simple risk logic based on time of day and typical skip patterns
      if (hour >= 11 && hour <= 13) {
        // Lunch time - higher risk if user typically skips lunch
        setRiskLevel('medium');
        setNextMealRisk('lunch');
      } else if (hour >= 17 && hour <= 19) {
        // Dinner time
        setRiskLevel('low');
        setNextMealRisk('dinner');
      } else if (hour >= 6 && hour <= 9) {
        // Breakfast time
        setRiskLevel('low');
        setNextMealRisk('breakfast');
      } else {
        setRiskLevel('low');
        setNextMealRisk('next meal');
      }
    };

    calculateRisk();
    const interval = setInterval(calculateRisk, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const getRiskConfig = (level: RiskLevel) => {
    switch (level) {
      case 'high':
        return {
          color: 'destructive',
          icon: AlertTriangle,
          text: 'High Risk',
          description: 'Strong chance of skipping'
        };
      case 'medium':
        return {
          color: 'warning',
          icon: Clock,
          text: 'Medium Risk',
          description: 'Might skip based on pattern'
        };
      case 'low':
        return {
          color: 'success',
          icon: Shield,
          text: 'Low Risk',
          description: 'On track for meal'
        };
    }
  };

  const config = getRiskConfig(riskLevel);
  const Icon = config.icon;

  return (
    <div className="space-y-2">
      <Badge 
        variant="outline" 
        className={`w-full justify-center ${
          riskLevel === 'high' ? 'border-destructive text-destructive' :
          riskLevel === 'medium' ? 'border-warning text-warning' :
          'border-success text-success'
        }`}
      >
        <Icon className="w-3 h-3 mr-1" />
        {config.text}
      </Badge>
      <p className="text-xs text-muted-foreground text-center">
        {config.description}
      </p>
      <p className="text-xs font-medium text-center">
        Next: {nextMealRisk}
      </p>
    </div>
  );
};