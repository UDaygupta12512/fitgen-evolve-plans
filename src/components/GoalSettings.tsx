import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Target, 
  Weight, 
  Ruler, 
  Dumbbell, 
  Flame, 
  Save, 
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  TrendingUp
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

export interface GoalData {
  weight: {
    enabled: boolean;
    target: number;
    current: number;
    unit: 'lbs' | 'kg';
  };
  measurements: {
    enabled: boolean;
    waist: { target: number; current: number };
    chest: { target: number; current: number };
    arms: { target: number; current: number };
    legs: { target: number; current: number };
  };
  strength: {
    enabled: boolean;
    benchPress: { target: number; current: number };
    squat: { target: number; current: number };
    deadlift: { target: number; current: number };
    pullups: { target: number; current: number };
  };
  calories: {
    enabled: boolean;
    dailyTarget: number;
    weeklyTarget: number;
  };
}

const defaultGoals: GoalData = {
  weight: {
    enabled: true,
    target: 175,
    current: 180,
    unit: 'lbs'
  },
  measurements: {
    enabled: true,
    waist: { target: 32, current: 34.5 },
    chest: { target: 44, current: 43.5 },
    arms: { target: 16, current: 15.8 },
    legs: { target: 25, current: 24.8 }
  },
  strength: {
    enabled: true,
    benchPress: { target: 185, current: 155 },
    squat: { target: 275, current: 225 },
    deadlift: { target: 315, current: 265 },
    pullups: { target: 20, current: 16 }
  },
  calories: {
    enabled: true,
    dailyTarget: 400,
    weeklyTarget: 2800
  }
};

interface GoalSettingsProps {
  onGoalsUpdate?: (goals: GoalData) => void;
}

export const GoalSettings = ({ onGoalsUpdate }: GoalSettingsProps) => {
  const [goals, setGoals] = useState<GoalData>(() => {
    const saved = localStorage.getItem('fitnessGoals');
    return saved ? JSON.parse(saved) : defaultGoals;
  });
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('fitnessGoals');
    if (saved) {
      setGoals(JSON.parse(saved));
    }
  }, []);

  const saveGoals = () => {
    localStorage.setItem('fitnessGoals', JSON.stringify(goals));
    setHasChanges(false);
    onGoalsUpdate?.(goals);
    toast({
      title: "Goals Saved!",
      description: "Your fitness goals have been updated successfully.",
    });
  };

  const resetGoals = () => {
    setGoals(defaultGoals);
    setHasChanges(true);
    toast({
      title: "Goals Reset",
      description: "All goals have been reset to default values.",
    });
  };

  const updateGoal = (path: string, value: any) => {
    setGoals(prev => {
      const newGoals = { ...prev };
      const keys = path.split('.');
      let current: any = newGoals;
      
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      
      return newGoals;
    });
    setHasChanges(true);
  };

  const calculateProgress = (current: number, target: number, isReduction = false): number => {
    if (isReduction) {
      const start = current > target ? current : target + (target - current);
      return Math.min(((start - current) / (start - target)) * 100, 100);
    }
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (progress: number): string => {
    if (progress >= 100) return "bg-green-500";
    if (progress >= 75) return "bg-blue-500";
    if (progress >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Header with Save/Reset */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="w-6 h-6 text-primary" />
            Goal Settings
          </h2>
          <p className="text-muted-foreground">
            Set custom targets for your fitness journey
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={resetGoals} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
          <Button onClick={saveGoals} disabled={!hasChanges} className="gap-2">
            <Save className="w-4 h-4" />
            Save Goals
          </Button>
        </div>
      </div>

      {hasChanges && (
        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-2 text-yellow-800">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm">You have unsaved changes</span>
        </div>
      )}

      {/* Weight Goals */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Weight className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Weight Goal</CardTitle>
                <CardDescription>Set your target body weight</CardDescription>
              </div>
            </div>
            <Switch
              checked={goals.weight.enabled}
              onCheckedChange={(checked) => updateGoal('weight.enabled', checked)}
            />
          </div>
        </CardHeader>
        {goals.weight.enabled && (
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label>Current Weight (lbs)</Label>
                <Input
                  type="number"
                  value={goals.weight.current}
                  onChange={(e) => updateGoal('weight.current', Number(e.target.value))}
                  min={50}
                  max={500}
                />
              </div>
              <div className="space-y-3">
                <Label>Target Weight (lbs)</Label>
                <Input
                  type="number"
                  value={goals.weight.target}
                  onChange={(e) => updateGoal('weight.target', Number(e.target.value))}
                  min={50}
                  max={500}
                />
              </div>
            </div>
            
            <div className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress to Goal</span>
                <Badge variant={goals.weight.current <= goals.weight.target ? "default" : "secondary"}>
                  {Math.abs(goals.weight.current - goals.weight.target).toFixed(1)} lbs to go
                </Badge>
              </div>
              <Progress 
                value={calculateProgress(goals.weight.current, goals.weight.target, goals.weight.current > goals.weight.target)}
                className="h-3"
              />
            </div>
          </CardContent>
        )}
      </Card>

      {/* Body Measurements Goals */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Ruler className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Body Measurements</CardTitle>
                <CardDescription>Set targets for body measurements (inches)</CardDescription>
              </div>
            </div>
            <Switch
              checked={goals.measurements.enabled}
              onCheckedChange={(checked) => updateGoal('measurements.enabled', checked)}
            />
          </div>
        </CardHeader>
        {goals.measurements.enabled && (
          <CardContent className="space-y-6">
            {([
              { key: 'waist' as const, label: 'Waist', isReduction: true },
              { key: 'chest' as const, label: 'Chest', isReduction: false },
              { key: 'arms' as const, label: 'Arms', isReduction: false },
              { key: 'legs' as const, label: 'Legs', isReduction: false }
            ] as const).map(({ key, label, isReduction }) => (
              <div key={key} className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="font-medium">{label}</Label>
                  <Badge variant="outline">
                    {goals.measurements[key].current}" → {goals.measurements[key].target}"
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Current</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={goals.measurements[key].current}
                      onChange={(e) => updateGoal(`measurements.${key}.current`, Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Target</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={goals.measurements[key].target}
                      onChange={(e) => updateGoal(`measurements.${key}.target`, Number(e.target.value))}
                    />
                  </div>
                </div>
                <Progress 
                  value={calculateProgress(
                    goals.measurements[key].current,
                    goals.measurements[key].target,
                    isReduction
                  )}
                  className="h-2"
                />
                <Separator />
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      {/* Strength Goals */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Dumbbell className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Strength Goals</CardTitle>
                <CardDescription>Set targets for major lifts (lbs/reps)</CardDescription>
              </div>
            </div>
            <Switch
              checked={goals.strength.enabled}
              onCheckedChange={(checked) => updateGoal('strength.enabled', checked)}
            />
          </div>
        </CardHeader>
        {goals.strength.enabled && (
          <CardContent className="space-y-6">
            {([
              { key: 'benchPress' as const, label: 'Bench Press (lbs)', icon: '🏋️' },
              { key: 'squat' as const, label: 'Squat (lbs)', icon: '🦵' },
              { key: 'deadlift' as const, label: 'Deadlift (lbs)', icon: '💪' },
              { key: 'pullups' as const, label: 'Pull-ups (reps)', icon: '🔝' }
            ] as const).map(({ key, label, icon }) => (
              <div key={key} className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="font-medium flex items-center gap-2">
                    <span>{icon}</span>
                    {label}
                  </Label>
                  <div className="flex items-center gap-2">
                    {goals.strength[key].current >= goals.strength[key].target && (
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    )}
                    <Badge variant="outline">
                      +{(
                        ((goals.strength[key].target - goals.strength[key].current) / 
                         goals.strength[key].current) * 100
                      ).toFixed(0)}% to goal
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Current</Label>
                    <Input
                      type="number"
                      value={goals.strength[key].current}
                      onChange={(e) => updateGoal(`strength.${key}.current`, Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Target</Label>
                    <Input
                      type="number"
                      value={goals.strength[key].target}
                      onChange={(e) => updateGoal(`strength.${key}.target`, Number(e.target.value))}
                    />
                  </div>
                </div>
                <Progress 
                  value={calculateProgress(
                    goals.strength[key].current,
                    goals.strength[key].target
                  )}
                  className="h-2"
                />
                <Separator />
              </div>
            ))}
          </CardContent>
        )}
      </Card>

      {/* Calorie Goals */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Calorie Goals</CardTitle>
                <CardDescription>Set daily and weekly calorie burn targets</CardDescription>
              </div>
            </div>
            <Switch
              checked={goals.calories.enabled}
              onCheckedChange={(checked) => updateGoal('calories.enabled', checked)}
            />
          </div>
        </CardHeader>
        {goals.calories.enabled && (
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Label>Daily Calorie Burn Target</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[goals.calories.dailyTarget]}
                    onValueChange={(value) => updateGoal('calories.dailyTarget', value[0])}
                    min={100}
                    max={1000}
                    step={50}
                    className="flex-1"
                  />
                  <span className="font-bold text-lg w-20 text-right">
                    {goals.calories.dailyTarget}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Recommended: 300-500 calories per day for steady progress
                </p>
              </div>
              <div className="space-y-4">
                <Label>Weekly Calorie Burn Target</Label>
                <div className="flex items-center gap-4">
                  <Slider
                    value={[goals.calories.weeklyTarget]}
                    onValueChange={(value) => updateGoal('calories.weeklyTarget', value[0])}
                    min={500}
                    max={7000}
                    step={100}
                    className="flex-1"
                  />
                  <span className="font-bold text-lg w-20 text-right">
                    {goals.calories.weeklyTarget}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Weekly target for weight management: 2000-3500 calories
                </p>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Quick Summary */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Your Goal Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {goals.weight.enabled && (
              <div className="p-4 bg-background rounded-lg text-center">
                <Weight className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Weight Target</div>
                <div className="text-xl font-bold">{goals.weight.target} lbs</div>
              </div>
            )}
            {goals.measurements.enabled && (
              <div className="p-4 bg-background rounded-lg text-center">
                <Ruler className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Waist Target</div>
                <div className="text-xl font-bold">{goals.measurements.waist.target}"</div>
              </div>
            )}
            {goals.strength.enabled && (
              <div className="p-4 bg-background rounded-lg text-center">
                <Dumbbell className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Bench Target</div>
                <div className="text-xl font-bold">{goals.strength.benchPress.target} lbs</div>
              </div>
            )}
            {goals.calories.enabled && (
              <div className="p-4 bg-background rounded-lg text-center">
                <Flame className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Daily Calories</div>
                <div className="text-xl font-bold">{goals.calories.dailyTarget}</div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
