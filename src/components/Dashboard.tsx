import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  Share2, 
  Download, 
  Settings,
  Target,
  Activity,
  Clock,
  Flame,
  Trophy,
  Users,
  BarChart3,
  Heart,
  Zap,
  ChevronRight,
  Star
} from "lucide-react";

interface DashboardProps {
  plan: any;
  userData: any;
  completedWorkouts: number[];
  onNavigateToSettings?: () => void;
}

const Dashboard = ({ plan, userData, completedWorkouts, onNavigateToSettings }: DashboardProps) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'all'>('week');

  // Calculate stats
  const completionRate = (completedWorkouts.length / plan.workout.weeklySchedule.length) * 100;
  const totalCaloriesBurned = completedWorkouts.length * 300; // Estimated
  const currentStreak = 3; // Mock data
  const totalWorkouts = completedWorkouts.length;
  const weeklyGoal = plan.workout.weeklySchedule.length;

  // Achievement data
  const achievements = [
    { id: 1, name: "First Step", description: "Complete your first workout", unlocked: totalWorkouts >= 1, icon: Trophy },
    { id: 2, name: "Week Warrior", description: "Complete 7 workouts", unlocked: totalWorkouts >= 7, icon: Award },
    { id: 3, name: "Consistency King", description: "5-day workout streak", unlocked: currentStreak >= 5, icon: Flame },
    { id: 4, name: "Goal Crusher", description: "Complete weekly goal", unlocked: completionRate >= 100, icon: Target },
  ];

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const nextAchievement = achievements.find(a => !a.unlocked);

  // Weekly progress data (mock)
  const weeklyProgress = [
    { day: 'Mon', completed: true, calories: 350 },
    { day: 'Tue', completed: true, calories: 280 },
    { day: 'Wed', completed: false, calories: 0 },
    { day: 'Thu', completed: true, calories: 320 },
    { day: 'Fri', completed: false, calories: 0 },
    { day: 'Sat', completed: false, calories: 0 },
    { day: 'Sun', completed: false, calories: 0 },
  ];

  const exportPlan = () => {
    const planData = {
      user: userData.name,
      goal: userData.primaryGoal,
      plan: plan,
      progress: { completedWorkouts, completionRate }
    };
    
    const dataStr = JSON.stringify(planData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'fitness-plan.json';
    link.click();
  };

  const sharePlan = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My AI-Generated Fitness Plan',
        text: `Check out my personalized fitness plan optimized by genetic algorithm! ${plan.fitness.toFixed(1)}% fitness score.`,
        url: window.location.href
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-primary/10 border-fitness-primary/20">
          <CardContent className="p-6 text-center">
            <Activity className="w-8 h-8 text-fitness-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-fitness-primary">{totalWorkouts}</div>
            <div className="text-sm text-muted-foreground">Workouts Done</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-secondary/10 border-fitness-secondary/20">
          <CardContent className="p-6 text-center">
            <Flame className="w-8 h-8 text-fitness-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-fitness-secondary">{currentStreak}</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-accent/10 border-fitness-accent/20">
          <CardContent className="p-6 text-center">
            <Zap className="w-8 h-8 text-fitness-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-fitness-accent">{totalCaloriesBurned}</div>
            <div className="text-sm text-muted-foreground">Calories Burned</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6 text-center">
            <Trophy className="w-8 h-8 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-warning">{unlockedAchievements.length}</div>
            <div className="text-sm text-muted-foreground">Achievements</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Weekly Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  This Week's Progress
                </CardTitle>
                <CardDescription>
                  {completedWorkouts.length} of {weeklyGoal} workouts completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Progress value={completionRate} className="h-3" />
                  <div className="grid grid-cols-7 gap-2">
                    {weeklyProgress.map((day, index) => (
                      <div key={index} className="text-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium mb-1 ${
                          day.completed 
                            ? 'bg-fitness-primary text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {day.day[0]}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {day.calories > 0 ? `${day.calories}` : '-'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>
                  Manage your fitness journey
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={exportPlan}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Plan
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={sharePlan}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Progress
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={onNavigateToSettings}>
                  <Settings className="w-4 h-4 mr-2" />
                  Adjust Preferences
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => window.location.hash = 'report'}>
                  <Download className="w-4 h-4 mr-2" />
                  Generate Fitness Report
                </Button>
                <Separator />
                <div className="text-sm text-muted-foreground">
                  <p>Plan Fitness Score: <span className="font-semibold text-fitness-primary">{plan.fitness.toFixed(1)}%</span></p>
                  <p>Generated: {plan.generation} generations</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Next Achievement */}
          {nextAchievement && (
            <Card className="bg-gradient-to-r from-fitness-primary/5 to-fitness-secondary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Next Milestone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-fitness-primary/20 p-2 rounded-full">
                      <nextAchievement.icon className="w-5 h-5 text-fitness-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{nextAchievement.name}</h4>
                      <p className="text-sm text-muted-foreground">{nextAchievement.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Fitness Progress
                </CardTitle>
                <CardDescription>Your journey over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span>Strength</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <span>Endurance</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <span>Flexibility</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <span>Overall Progress</span>
                    <span className="font-medium">{Math.round((78+65+45)/3)}%</span>
                  </div>
                  <Progress value={(78+65+45)/3} className="h-3" />
                </div>
              </CardContent>
            </Card>

            {/* Body Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  Body Metrics
                </CardTitle>
                <CardDescription>Track your body changes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <div className="text-lg font-bold">{userData.weight || 150}</div>
                    <div className="text-xs text-muted-foreground">Current Weight</div>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <div className="text-lg font-bold">{userData.targetWeight || 140}</div>
                    <div className="text-xs text-muted-foreground">Target Weight</div>
                  </div>
                  <div className="p-3 bg-fitness-primary/10 rounded-lg">
                    <div className="text-lg font-bold text-fitness-primary">22.1</div>
                    <div className="text-xs text-muted-foreground">BMI</div>
                  </div>
                  <div className="p-3 bg-fitness-secondary/10 rounded-lg">
                    <div className="text-lg font-bold text-fitness-secondary">18%</div>
                    <div className="text-xs text-muted-foreground">Body Fat</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement) => (
              <Card 
                key={achievement.id} 
                className={`transition-all duration-300 ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-r from-fitness-primary/10 to-fitness-secondary/10 border-fitness-primary/20' 
                    : 'opacity-60'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      achievement.unlocked 
                        ? 'bg-fitness-primary text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <achievement.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold flex items-center gap-2">
                        {achievement.name}
                        {achievement.unlocked && <Star className="w-4 h-4 text-warning fill-warning" />}
                      </h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      {achievement.unlocked && (
                        <Badge variant="secondary" className="mt-1">
                          Unlocked!
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Performance Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-fitness-primary/10 rounded-lg">
                  <h4 className="font-semibold text-fitness-primary mb-2">💪 Strength Trending Up</h4>
                  <p className="text-sm text-muted-foreground">
                    Your strength workouts show 23% improvement over the last 2 weeks. Keep focusing on progressive overload.
                  </p>
                </div>
                
                <div className="p-4 bg-fitness-secondary/10 rounded-lg">
                  <h4 className="font-semibold text-fitness-secondary mb-2">🏃 Cardio Consistency</h4>
                  <p className="text-sm text-muted-foreground">
                    Great job maintaining cardio routine! Your endurance has improved by 15% this month.
                  </p>
                </div>
                
                <div className="p-4 bg-fitness-accent/10 rounded-lg">
                  <h4 className="font-semibold text-fitness-accent mb-2">🥗 Nutrition Balance</h4>
                  <p className="text-sm text-muted-foreground">
                    Your macro adherence is at 87%. Consider increasing protein intake by 10g for better recovery.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="bg-fitness-primary p-1 rounded-full mt-1">
                      <Clock className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium">Workout Timing</h5>
                      <p className="text-xs text-muted-foreground">
                        Your performance peaks at 6 PM. Consider scheduling strength training then.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="bg-fitness-secondary p-1 rounded-full mt-1">
                      <Activity className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium">Recovery Focus</h5>
                      <p className="text-xs text-muted-foreground">
                        Add 10 minutes of stretching after strength sessions for better recovery.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <div className="bg-fitness-accent p-1 rounded-full mt-1">
                      <Target className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <h5 className="text-sm font-medium">Goal Adjustment</h5>
                      <p className="text-xs text-muted-foreground">
                        Based on progress, you might reach your goal 2 weeks early. Consider setting a new target.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;