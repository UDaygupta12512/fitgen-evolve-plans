import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Droplet, 
  Moon, 
  Footprints, 
  Bell,
  Activity
} from "lucide-react";

interface WellnessData {
  hydration: {
    goal: number;
    current: number;
    reminders: boolean;
  };
  sleep: {
    goal: number;
    lastNight: number;
    quality: 'poor' | 'fair' | 'good' | 'excellent';
  };
  steps: {
    goal: number;
    current: number;
  };
}

export const DailyWellnessTracker = () => {
  const { toast } = useToast();
  const [wellnessData, setWellnessData] = useState<WellnessData>({
    hydration: {
      goal: 8, // 8 glasses
      current: 0,
      reminders: false
    },
    sleep: {
      goal: 8, // 8 hours
      lastNight: 0,
      quality: 'fair'
    },
    steps: {
      goal: 10000,
      current: 0
    }
  });

  const [hydrationRemindersEnabled, setHydrationRemindersEnabled] = useState(false);

  useEffect(() => {
    // Set up hydration reminders every 2 hours
    if (hydrationRemindersEnabled) {
      const interval = setInterval(() => {
        if (wellnessData.hydration.current < wellnessData.hydration.goal) {
          toast({
            title: "💧 Time to Hydrate!",
            description: "Drink a glass of water to stay on track with your hydration goals.",
            duration: 5000,
          });
        }
      }, 2 * 60 * 60 * 1000); // 2 hours in milliseconds

      return () => clearInterval(interval);
    }
  }, [hydrationRemindersEnabled, wellnessData.hydration, toast]);

  const addWaterGlass = () => {
    setWellnessData(prev => ({
      ...prev,
      hydration: {
        ...prev.hydration,
        current: Math.min(prev.hydration.current + 1, prev.hydration.goal)
      }
    }));
    
    const newCurrent = Math.min(wellnessData.hydration.current + 1, wellnessData.hydration.goal);
    if (newCurrent === wellnessData.hydration.goal) {
      toast({
        title: "🎉 Hydration Goal Achieved!",
        description: "Great job staying hydrated today!",
      });
    }
  };

  const logSleep = (hours: number, quality: 'poor' | 'fair' | 'good' | 'excellent') => {
    setWellnessData(prev => ({
      ...prev,
      sleep: {
        ...prev.sleep,
        lastNight: hours,
        quality: quality
      }
    }));
    
    toast({
      title: "Sleep Logged",
      description: `You slept for ${hours} hours with ${quality} quality.`,
    });
  };

  const updateSteps = (steps: number) => {
    setWellnessData(prev => ({
      ...prev,
      steps: {
        ...prev.steps,
        current: steps
      }
    }));
    
    if (steps >= wellnessData.steps.goal) {
      toast({
        title: "🎯 Step Goal Reached!",
        description: `Amazing! You've hit your ${wellnessData.steps.goal.toLocaleString()} step goal!`,
      });
    }
  };

  const hydrationPercentage = (wellnessData.hydration.current / wellnessData.hydration.goal) * 100;
  const sleepPercentage = (wellnessData.sleep.lastNight / wellnessData.sleep.goal) * 100;
  const stepsPercentage = (wellnessData.steps.current / wellnessData.steps.goal) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Daily Wellness Tracker</h1>
          <p className="text-xl text-muted-foreground">
            Track your daily wellness habits and stay consistent
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Hydration Card */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-blue-600" />
                Hydration
              </CardTitle>
              <CardDescription>
                {wellnessData.hydration.current} / {wellnessData.hydration.goal} glasses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={hydrationPercentage} className="h-3" />
              <Button 
                onClick={addWaterGlass} 
                className="w-full"
                disabled={wellnessData.hydration.current >= wellnessData.hydration.goal}
              >
                <Droplet className="w-4 h-4 mr-2" />
                Add Glass
              </Button>
              <div className="flex items-center justify-between">
                <Label htmlFor="reminders" className="text-sm">Reminders</Label>
                <Button
                  id="reminders"
                  variant={hydrationRemindersEnabled ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setHydrationRemindersEnabled(!hydrationRemindersEnabled);
                    toast({
                      title: hydrationRemindersEnabled ? "Reminders Off" : "Reminders On",
                      description: hydrationRemindersEnabled 
                        ? "Hydration reminders disabled" 
                        : "You'll get reminders every 2 hours",
                    });
                  }}
                >
                  <Bell className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Sleep Card */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50 border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Moon className="w-5 h-5 text-purple-600" />
                Sleep
              </CardTitle>
              <CardDescription>
                Last: {wellnessData.sleep.lastNight}h ({wellnessData.sleep.quality})
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={sleepPercentage} className="h-3" />
              <div className="space-y-2">
                <Label htmlFor="sleepHours">Hours slept</Label>
                <Input
                  id="sleepHours"
                  type="number"
                  min="0"
                  max="12"
                  step="0.5"
                  placeholder="Enter hours"
                  onBlur={(e) => {
                    const hours = parseFloat(e.target.value);
                    if (hours > 0) {
                      logSleep(hours, 'good');
                    }
                  }}
                />
              </div>
              <div className="flex gap-2">
                {(['poor', 'fair', 'good', 'excellent'] as const).map((quality) => (
                  <Button
                    key={quality}
                    variant={wellnessData.sleep.quality === quality ? "default" : "outline"}
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => logSleep(wellnessData.sleep.lastNight, quality)}
                  >
                    {quality}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Steps Card */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100/50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Footprints className="w-5 h-5 text-green-600" />
                Steps
              </CardTitle>
              <CardDescription>
                {wellnessData.steps.current.toLocaleString()} / {wellnessData.steps.goal.toLocaleString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={stepsPercentage} className="h-3" />
              <div className="space-y-2">
                <Label htmlFor="steps">Update steps</Label>
                <Input
                  id="steps"
                  type="number"
                  min="0"
                  placeholder="Enter steps"
                  onChange={(e) => {
                    const steps = parseInt(e.target.value) || 0;
                    updateSteps(steps);
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateSteps(wellnessData.steps.current + 1000)}
                >
                  +1,000
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateSteps(wellnessData.steps.current + 5000)}
                >
                  +5,000
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Daily Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Today's Wellness Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">
                  {Math.round(hydrationPercentage)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Hydration Goal</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">
                  {Math.round(sleepPercentage)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Sleep Goal</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <div className="text-3xl font-bold text-green-600">
                  {Math.round(stepsPercentage)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">Steps Goal</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
