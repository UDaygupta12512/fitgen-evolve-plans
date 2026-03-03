import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import Dashboard from "./Dashboard";
import { 
  Dumbbell, 
  Apple, 
  Calendar, 
  Clock, 
  Target, 
  TrendingUp, 
  Award,
  Timer,
  Zap,
  Heart,
  Activity,
  Utensils,
  Droplets,
  BarChart3,
  ChevronLeft
} from "lucide-react";

interface PlanDisplayProps {
  plan: {
    workout: any;
    diet: any;
    fitness: number;
    generation: number;
  };
  userData: any;
  onProvideFeedback: (feedback: any) => void;
  onBack: () => void;
}

const PlanDisplay = ({ plan, userData, onProvideFeedback, onBack }: PlanDisplayProps) => {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [completedWorkouts, setCompletedWorkouts] = useState<number[]>([]);
  const [feedback, setFeedback] = useState({
    difficulty: 5,
    enjoyment: 5,
    effectiveness: 5,
    comments: ""
  });

  const getDayName = (dayIndex: number) => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    return days[dayIndex % 7];
  };

  const getWorkoutTypeIcon = (type: string) => {
    switch (type) {
      case "strength": return <Dumbbell className="w-5 h-5" />;
      case "cardio": return <Heart className="w-5 h-5" />;
      case "flexibility": return <Activity className="w-5 h-5" />;
      default: return <Target className="w-5 h-5" />;
    }
  };

  const getWorkoutTypeColor = (type: string) => {
    switch (type) {
      case "strength": return "bg-fitness-primary";
      case "cardio": return "bg-fitness-secondary";
      case "flexibility": return "bg-fitness-accent";
      default: return "bg-muted";
    }
  };

  const markWorkoutComplete = (dayIndex: number) => {
    setCompletedWorkouts(prev => 
      prev.includes(dayIndex) 
        ? prev.filter(i => i !== dayIndex)
        : [...prev, dayIndex]
    );
  };

  const calculateCaloriesFromMacros = () => {
    const { protein, carbs, fats } = plan.diet.macros;
    const totalCalories = plan.diet.dailyCalories;
    return {
      protein: Math.round((protein / 100) * totalCalories / 4),
      carbs: Math.round((carbs / 100) * totalCalories / 4),
      fats: Math.round((fats / 100) * totalCalories / 9)
    };
  };

  const macroCalories = calculateCaloriesFromMacros();
  const completionRate = (completedWorkouts.length / plan.workout.weeklySchedule.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-hero p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Back Button */}
        <Button variant="outline" onClick={onBack} className="mb-4">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Evolution
        </Button>
        
        {/* Header */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-glow">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-gradient-primary p-3 rounded-full">
                <Award className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl">Your AI-Evolved Fitness Plan</CardTitle>
            <CardDescription className="text-lg">
              Optimized through {plan.generation} generations with {plan.fitness.toFixed(1)}% fitness score
            </CardDescription>
            
            <div className="flex justify-center gap-4 mt-4">
              <Badge variant="secondary" className="text-sm">
                <Target className="w-4 h-4 mr-1" />
                Goal: {userData.primaryGoal?.replace('_', ' ')}
              </Badge>
              <Badge variant="secondary" className="text-sm">
                <Timer className="w-4 h-4 mr-1" />
                {userData.timeframe} timeline
              </Badge>
              <Badge variant="secondary" className="text-sm">
                <TrendingUp className="w-4 h-4 mr-1" />
                {plan.fitness.toFixed(1)}% optimized
              </Badge>
            </div>
          </CardHeader>
        </Card>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-fitness-primary mb-2">
                {completedWorkouts.length}
              </div>
              <div className="text-sm text-muted-foreground">Workouts Completed</div>
              <Progress value={completionRate} className="mt-2" />
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-fitness-secondary mb-2">
                {plan.workout.weeklySchedule.length}
              </div>
              <div className="text-sm text-muted-foreground">Days per Week</div>
              <div className="text-xs text-muted-foreground mt-1">
                {plan.workout.restDays} rest days
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-fitness-accent mb-2">
                {Math.round(plan.diet.dailyCalories)}
              </div>
              <div className="text-sm text-muted-foreground">Daily Calories</div>
              <div className="text-xs text-muted-foreground mt-1">
                Optimized for {userData.primaryGoal}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="workout" className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4" />
              Workout Plan
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="flex items-center gap-2">
              <Apple className="w-4 h-4" />
              Nutrition Plan
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard 
              plan={plan}
              userData={userData}
              completedWorkouts={completedWorkouts}
              onNavigateToSettings={() => {}}
            />
          </TabsContent>

          <TabsContent value="workout" className="space-y-6">
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Weekly Schedule
                </CardTitle>
                <CardDescription>
                  Your personalized workout routine optimized by genetic algorithm
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {plan.workout.weeklySchedule.map((day: any, index: number) => (
                    <Card 
                      key={index} 
                      className={`transition-all duration-300 hover:shadow-lg ${
                        completedWorkouts.includes(index) ? 'ring-2 ring-fitness-primary bg-fitness-primary/5' : ''
                      }`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <div className={`p-2 rounded-full text-white ${getWorkoutTypeColor(day.type)}`}>
                              {getWorkoutTypeIcon(day.type)}
                            </div>
                            Day {day.day}
                          </CardTitle>
                          <Badge variant="outline" className="text-xs">
                            {day.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {day.duration} minutes
                        </div>
                        
                        <div className="space-y-2">
                          <div className="text-sm font-medium">Exercises:</div>
                          <div className="space-y-2">
                            {day.exercises.slice(0, 4).map((exercise: any, exIndex: number) => (
                              <div key={exIndex} className="text-sm bg-muted/30 rounded-lg p-3 space-y-1">
                                <div className="font-medium text-foreground">{exercise.name}</div>
                                <div className="text-xs text-muted-foreground space-y-0.5">
                                  {exercise.sets && exercise.reps && (
                                    <div>• {exercise.sets} sets × {exercise.reps} reps</div>
                                  )}
                                  {exercise.duration && (
                                    <div>• Duration: {exercise.duration} min{exercise.intensity ? ` at ${exercise.intensity}% intensity` : ''}</div>
                                  )}
                                  {exercise.rest && (
                                    <div>• Rest: {exercise.rest}s between sets</div>
                                  )}
                                  {exercise.notes && (
                                    <div className="italic">• {exercise.notes}</div>
                                  )}
                                </div>
                              </div>
                            ))}
                            {day.exercises.length > 4 && (
                              <div className="text-xs text-muted-foreground pl-2">
                                +{day.exercises.length - 4} more exercises
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm">
                            <span className="text-muted-foreground">Intensity: </span>
                            <span className="font-medium">{Math.round(day.intensity)}%</span>
                          </div>
                          <Button
                            variant={completedWorkouts.includes(index) ? "success" : "outline"}
                            size="sm"
                            onClick={() => markWorkoutComplete(index)}
                          >
                            {completedWorkouts.includes(index) ? "Completed" : "Mark Done"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {plan.workout.restDays > 0 && (
                  <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center gap-2 text-sm font-medium mb-2">
                      <Activity className="w-4 h-4" />
                      Rest Days: {plan.workout.restDays} per week
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Rest is crucial for recovery and muscle growth. Use these days for light stretching, walking, or complete rest.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Macros */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Daily Macros
                  </CardTitle>
                  <CardDescription>
                    Optimized macro distribution for {userData.primaryGoal}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-fitness-primary mb-1">
                      {Math.round(plan.diet.dailyCalories)}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Calories</div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    {/* Protein */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-fitness-primary"></div>
                        <span className="text-sm font-medium">Protein</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">{Math.round(plan.diet.macros.protein)}%</div>
                        <div className="text-xs text-muted-foreground">{macroCalories.protein}g</div>
                      </div>
                    </div>
                    <Progress value={plan.diet.macros.protein} className="h-2" />
                    
                    {/* Carbs */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-fitness-secondary"></div>
                        <span className="text-sm font-medium">Carbohydrates</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">{Math.round(plan.diet.macros.carbs)}%</div>
                        <div className="text-xs text-muted-foreground">{macroCalories.carbs}g</div>
                      </div>
                    </div>
                    <Progress value={plan.diet.macros.carbs} className="h-2" />
                    
                    {/* Fats */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-fitness-accent"></div>
                        <span className="text-sm font-medium">Fats</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">{Math.round(plan.diet.macros.fats)}%</div>
                        <div className="text-xs text-muted-foreground">{macroCalories.fats}g</div>
                      </div>
                    </div>
                    <Progress value={plan.diet.macros.fats} className="h-2" />
                  </div>
                </CardContent>
              </Card>
              
              {/* Meal Plan */}
              <Card className="bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Utensils className="w-5 h-5" />
                    Daily Meal Plan
                  </CardTitle>
                  <CardDescription>
                    Meal structure optimized for your goals
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-muted/30 rounded-lg space-y-1">
                      <div className="font-medium text-base flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-fitness-primary"></div>
                        Breakfast
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">{plan.diet.mealPlan.breakfast}</div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg space-y-1">
                      <div className="font-medium text-base flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-fitness-secondary"></div>
                        Lunch
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">{plan.diet.mealPlan.lunch}</div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg space-y-1">
                      <div className="font-medium text-base flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-fitness-accent"></div>
                        Dinner
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">{plan.diet.mealPlan.dinner}</div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg space-y-2">
                      <div className="font-medium text-base flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground"></div>
                        Snacks ({plan.diet.mealPlan.snackCount || 2} per day)
                      </div>
                      <div className="text-sm text-muted-foreground pl-4">{plan.diet.mealPlan.snacks}</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center gap-2 text-sm">
                    <Droplets className="w-4 h-4 text-fitness-primary" />
                    <span className="font-medium">Hydration Goal:</span>
                    <span>{plan.diet.hydration.toFixed(1)}L per day</span>
                  </div>
                  
                  {plan.diet.restrictions.length > 0 && (
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-2">Dietary Considerations:</div>
                      <div className="flex flex-wrap gap-1">
                        {plan.diet.restrictions.map((restriction: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {restriction}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Feedback Section */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Plan Feedback
            </CardTitle>
            <CardDescription>
              Help the AI learn and improve your plan with your feedback
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Difficulty Level</label>
                <div className="flex items-center gap-2">
                  <span className="text-xs">Easy</span>
                  <Progress value={feedback.difficulty * 10} className="flex-1" />
                  <span className="text-xs">Hard</span>
                </div>
                <div className="text-center text-sm text-muted-foreground">{feedback.difficulty}/10</div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Enjoyment</label>
                <div className="flex items-center gap-2">
                  <span className="text-xs">Low</span>
                  <Progress value={feedback.enjoyment * 10} className="flex-1" />
                  <span className="text-xs">High</span>
                </div>
                <div className="text-center text-sm text-muted-foreground">{feedback.enjoyment}/10</div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Effectiveness</label>
                <div className="flex items-center gap-2">
                  <span className="text-xs">Low</span>
                  <Progress value={feedback.effectiveness * 10} className="flex-1" />
                  <span className="text-xs">High</span>
                </div>
                <div className="text-center text-sm text-muted-foreground">{feedback.effectiveness}/10</div>
              </div>
            </div>
            
            <div className="flex justify-center gap-4">
              <Button variant="fitness" onClick={() => onProvideFeedback(feedback)}>
                Submit Feedback
              </Button>
              <Button variant="outline">
                Regenerate Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PlanDisplay;