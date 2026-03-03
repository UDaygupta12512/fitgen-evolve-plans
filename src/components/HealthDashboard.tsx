import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  LineChart, 
  Line, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart
} from "recharts";
import { 
  TrendingUp,
  TrendingDown,
  Activity,
  Weight,
  Ruler,
  Flame,
  Dumbbell,
  Calendar,
  Target,
  Award,
  ArrowUp,
  ArrowDown,
  Minus,
  Settings
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { GoalSettings, GoalData } from "./GoalSettings";

// Weekly data
const weeklyWeightData = [
  { date: 'Mon', weight: 176.5, target: 175 },
  { date: 'Tue', weight: 176.2, target: 175 },
  { date: 'Wed', weight: 176.0, target: 175 },
  { date: 'Thu', weight: 175.8, target: 175 },
  { date: 'Fri', weight: 175.5, target: 175 },
  { date: 'Sat', weight: 176.0, target: 175 },
  { date: 'Sun', weight: 175.6, target: 175 },
];

const weeklyCaloriesData = [
  { date: 'Mon', burned: 450, target: 400 },
  { date: 'Tue', burned: 380, target: 400 },
  { date: 'Wed', burned: 520, target: 400 },
  { date: 'Thu', burned: 410, target: 400 },
  { date: 'Fri', burned: 490, target: 400 },
  { date: 'Sat', burned: 550, target: 400 },
  { date: 'Sun', burned: 320, target: 400 },
];

// Monthly data
const monthlyWeightData = [
  { date: 'Week 1', weight: 185, target: 175 },
  { date: 'Week 2', weight: 183, target: 175 },
  { date: 'Week 3', weight: 181, target: 175 },
  { date: 'Week 4', weight: 179, target: 175 },
];

const monthlyCaloriesData = [
  { date: 'Week 1', burned: 2800, target: 2800 },
  { date: 'Week 2', burned: 3100, target: 2800 },
  { date: 'Week 3', burned: 2950, target: 2800 },
  { date: 'Week 4', burned: 3120, target: 2800 },
];

const monthlyMeasurementsData = [
  { date: 'Week 1', chest: 42, waist: 36, arms: 15, legs: 24 },
  { date: 'Week 2', chest: 42.5, waist: 35.5, arms: 15.2, legs: 24.2 },
  { date: 'Week 3', chest: 43, waist: 35, arms: 15.5, legs: 24.5 },
  { date: 'Week 4', chest: 43.5, waist: 34.5, arms: 15.8, legs: 24.8 },
];

const monthlyStrengthData = [
  { exercise: 'Bench Press', week1: 135, current: 155, improvement: 15 },
  { exercise: 'Squat', week1: 185, current: 225, improvement: 22 },
  { exercise: 'Deadlift', week1: 225, current: 265, improvement: 18 },
  { exercise: 'Pull-ups', week1: 8, current: 16, improvement: 100 },
];

// Trend analysis helper
const calculateTrend = (data: number[]): 'up' | 'down' | 'stable' => {
  if (data.length < 2) return 'stable';
  const change = data[data.length - 1] - data[0];
  if (Math.abs(change) < 0.5) return 'stable';
  return change > 0 ? 'up' : 'down';
};

const calculatePercentageChange = (start: number, end: number): number => {
  return Math.round(((end - start) / start) * 100);
};

interface TrendCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
  isPositive: boolean;
  icon: React.ReactNode;
  color: string;
}

const TrendCard = ({ title, value, change, trend, isPositive, icon, color }: TrendCardProps) => {
  const TrendIcon = trend === 'up' ? ArrowUp : trend === 'down' ? ArrowDown : Minus;
  const trendColor = isPositive ? 'text-green-600' : trend === 'stable' ? 'text-muted-foreground' : 'text-red-600';

  return (
    <Card className={`bg-gradient-to-br ${color} border-opacity-50`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            <div className={`flex items-center gap-1 mt-1 ${trendColor}`}>
              <TrendIcon className="w-4 h-4" />
              <span className="text-sm font-medium">{change}</span>
            </div>
          </div>
          <div className="p-2 bg-background/50 rounded-lg">{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
};

export const HealthDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('month');
  const [activeTab, setActiveTab] = useState('summary');
  const [goals, setGoals] = useState<GoalData | null>(() => {
    const saved = localStorage.getItem('fitnessGoals');
    return saved ? JSON.parse(saved) : null;
  });

  // Update goals when they change
  const handleGoalsUpdate = (newGoals: GoalData) => {
    setGoals(newGoals);
  };
  // Get data based on selected period
  const weightData = selectedPeriod === 'week' ? weeklyWeightData : monthlyWeightData;
  const caloriesData = selectedPeriod === 'week' ? weeklyCaloriesData : monthlyCaloriesData;
  const measurementsData = monthlyMeasurementsData;
  const strengthData = monthlyStrengthData;

  // Calculate metrics
  const currentWeight = weightData[weightData.length - 1].weight;
  const startWeight = weightData[0].weight;
  const weightChange = startWeight - currentWeight;
  const weightTrend = calculateTrend(weightData.map(d => d.weight));
  
  const totalCalories = caloriesData.reduce((sum, d) => sum + d.burned, 0);
  const avgCalories = Math.round(totalCalories / caloriesData.length);
  const caloriesTrend = calculateTrend(caloriesData.map(d => d.burned));
  
  const waistChange = measurementsData[0].waist - measurementsData[measurementsData.length - 1].waist;
  const chestChange = measurementsData[measurementsData.length - 1].chest - measurementsData[0].chest;
  
  const avgStrengthImprovement = Math.round(
    strengthData.reduce((sum, d) => sum + d.improvement, 0) / strengthData.length
  );

  // Summary insights
  const getSummaryInsights = () => {
    const insights = [];
    
    if (weightChange > 0) {
      insights.push({
        type: 'success',
        title: 'Weight Loss Progress',
        description: `You've lost ${weightChange.toFixed(1)} lbs this ${selectedPeriod}. Great job staying consistent!`
      });
    }
    
    if (avgCalories >= 400) {
      insights.push({
        type: 'success',
        title: 'Active Lifestyle',
        description: `Averaging ${avgCalories} calories burned per ${selectedPeriod === 'week' ? 'day' : 'week'}. Keep up the momentum!`
      });
    }
    
    if (avgStrengthImprovement > 15) {
      insights.push({
        type: 'success',
        title: 'Strength Gains',
        description: `Your strength has improved by ${avgStrengthImprovement}% on average across all exercises!`
      });
    }
    
    if (waistChange > 0) {
      insights.push({
        type: 'info',
        title: 'Body Composition',
        description: `Waist reduced by ${waistChange.toFixed(1)}" while chest increased by ${chestChange.toFixed(1)}". Muscle is replacing fat!`
      });
    }
    
    return insights;
  };

  const insights = getSummaryInsights();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Health Reports Dashboard</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Track your progress with detailed visual analytics
          </p>
          
          {/* Period Selector */}
          <div className="flex justify-center gap-2">
            <Button
              variant={selectedPeriod === 'week' ? 'default' : 'outline'}
              onClick={() => setSelectedPeriod('week')}
              className="gap-2"
            >
              <Calendar className="w-4 h-4" />
              This Week
            </Button>
            <Button
              variant={selectedPeriod === 'month' ? 'default' : 'outline'}
              onClick={() => setSelectedPeriod('month')}
              className="gap-2"
            >
              <Calendar className="w-4 h-4" />
              This Month
            </Button>
          </div>
        </div>

        {/* Quick Stats with Trends */}
        <div className="grid md:grid-cols-4 gap-4">
          <TrendCard
            title="Current Weight"
            value={`${currentWeight} lbs`}
            change={`${weightChange > 0 ? '-' : '+'}${Math.abs(weightChange).toFixed(1)} lbs`}
            trend={weightTrend}
            isPositive={weightChange > 0}
            icon={<Weight className="w-6 h-6 text-blue-600" />}
            color="from-blue-50 to-blue-100/50"
          />
          <TrendCard
            title="Waist Change"
            value={`${measurementsData[measurementsData.length - 1].waist}"`}
            change={`-${waistChange.toFixed(1)}"`}
            trend="down"
            isPositive={true}
            icon={<Ruler className="w-6 h-6 text-purple-600" />}
            color="from-purple-50 to-purple-100/50"
          />
          <TrendCard
            title={selectedPeriod === 'week' ? 'Weekly Calories' : 'Monthly Calories'}
            value={totalCalories.toLocaleString()}
            change={`Avg: ${avgCalories}/day`}
            trend={caloriesTrend}
            isPositive={caloriesTrend === 'up'}
            icon={<Flame className="w-6 h-6 text-orange-600" />}
            color="from-orange-50 to-orange-100/50"
          />
          <TrendCard
            title="Strength Gain"
            value={`+${avgStrengthImprovement}%`}
            change="Across all lifts"
            trend="up"
            isPositive={true}
            icon={<Dumbbell className="w-6 h-6 text-green-600" />}
            color="from-green-50 to-green-100/50"
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="goals" className="gap-1">
              <Settings className="w-3 h-3" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="weight">Weight</TabsTrigger>
            <TabsTrigger value="measurements">Measurements</TabsTrigger>
            <TabsTrigger value="calories">Calories</TabsTrigger>
            <TabsTrigger value="strength">Strength</TabsTrigger>
          </TabsList>

          {/* Goals Tab */}
          <TabsContent value="goals">
            <GoalSettings onGoalsUpdate={handleGoalsUpdate} />
          </TabsContent>

          {/* Summary View with Trend Analysis */}
          <TabsContent value="summary">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Trend Overview Chart */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    {selectedPeriod === 'week' ? 'Weekly' : 'Monthly'} Progress Overview
                  </CardTitle>
                  <CardDescription>
                    Combined view of your key metrics over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={350}>
                    <ComposedChart data={weightData}>
                      <defs>
                        <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" stroke="#6b7280" />
                      <YAxis yAxisId="left" stroke="#3b82f6" domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      />
                      <Legend />
                      <Area 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="weight" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        fill="url(#colorWeight)" 
                        name="Weight (lbs)"
                      />
                      <Line 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="target" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Target (lbs)"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {insights.map((insight, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg border ${
                        insight.type === 'success' 
                          ? 'bg-green-50 border-green-200' 
                          : 'bg-blue-50 border-blue-200'
                      }`}
                    >
                      <h4 className={`font-semibold mb-1 ${
                        insight.type === 'success' ? 'text-green-800' : 'text-blue-800'
                      }`}>
                        {insight.title}
                      </h4>
                      <p className={`text-sm ${
                        insight.type === 'success' ? 'text-green-700' : 'text-blue-700'
                      }`}>
                        {insight.description}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Goal Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Goal Progress
                  </CardTitle>
                  {!goals && (
                    <CardDescription>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto" 
                        onClick={() => setActiveTab('goals')}
                      >
                        Set your custom goals →
                      </Button>
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Weight Goal</span>
                      <span className="text-sm text-muted-foreground">
                        {currentWeight} / {goals?.weight.target ?? 175} lbs
                      </span>
                    </div>
                    <Progress 
                      value={Math.min(((startWeight - currentWeight) / (startWeight - (goals?.weight.target ?? 175))) * 100, 100)} 
                      className="h-3"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {(currentWeight - (goals?.weight.target ?? 175)).toFixed(1)} lbs to go
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Waist Goal</span>
                      <span className="text-sm text-muted-foreground">
                        {measurementsData[measurementsData.length - 1].waist}" / {goals?.measurements.waist.target ?? 32}"
                      </span>
                    </div>
                    <Progress 
                      value={Math.min(((36 - measurementsData[measurementsData.length - 1].waist) / (36 - (goals?.measurements.waist.target ?? 32))) * 100, 100)} 
                      className="h-3"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {(measurementsData[measurementsData.length - 1].waist - (goals?.measurements.waist.target ?? 32)).toFixed(1)}" to go
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Calorie Target</span>
                      <span className="text-sm text-muted-foreground">
                        {avgCalories} / {goals?.calories.dailyTarget ?? 400} avg/day
                      </span>
                    </div>
                    <Progress 
                      value={Math.min((avgCalories / (goals?.calories.dailyTarget ?? 400)) * 100, 100)} 
                      className="h-3"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {avgCalories >= (goals?.calories.dailyTarget ?? 400) ? 'Goal achieved!' : `${(goals?.calories.dailyTarget ?? 400) - avgCalories} more needed`}
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Strength Goal (+20%)</span>
                      <span className="text-sm text-muted-foreground">
                        +{avgStrengthImprovement}% achieved
                      </span>
                    </div>
                    <Progress 
                      value={Math.min((avgStrengthImprovement / 20) * 100, 100)} 
                      className="h-3"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      {avgStrengthImprovement >= 20 ? 'Goal achieved!' : `${20 - avgStrengthImprovement}% more to go`}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Period Comparison */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    {selectedPeriod === 'week' ? 'Weekly' : 'Monthly'} Trend Analysis
                  </CardTitle>
                  <CardDescription>
                    How your metrics have changed over the {selectedPeriod}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Weight className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold">{weightChange > 0 ? '-' : '+'}{Math.abs(weightChange).toFixed(1)} lbs</div>
                      <div className="text-xs text-muted-foreground">Weight Change</div>
                      <Badge variant={weightChange > 0 ? "default" : "destructive"} className="mt-2">
                        {calculatePercentageChange(startWeight, currentWeight)}%
                      </Badge>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Ruler className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-lg font-bold">-{waistChange.toFixed(1)}"</div>
                      <div className="text-xs text-muted-foreground">Waist Change</div>
                      <Badge variant="default" className="mt-2">
                        -{calculatePercentageChange(measurementsData[0].waist, measurementsData[measurementsData.length - 1].waist)}%
                      </Badge>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Flame className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                      <div className="text-lg font-bold">{totalCalories.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Calories Burned</div>
                      <Badge variant={caloriesTrend === 'up' ? "default" : "secondary"} className="mt-2">
                        {caloriesTrend === 'up' ? '↑ Improving' : caloriesTrend === 'down' ? '↓ Declining' : '→ Stable'}
                      </Badge>
                    </div>
                    <div className="text-center p-4 bg-muted/30 rounded-lg">
                      <Dumbbell className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="text-lg font-bold">+{avgStrengthImprovement}%</div>
                      <div className="text-xs text-muted-foreground">Strength Gain</div>
                      <Badge variant="default" className="mt-2">
                        Excellent
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Weight Progress */}
          <TabsContent value="weight">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Weight className="w-5 h-5" />
                  Body Weight Progress ({selectedPeriod === 'week' ? 'Weekly' : 'Monthly'})
                </CardTitle>
                <CardDescription>
                  Track your weight changes over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={weightData}>
                    <defs>
                      <linearGradient id="colorWeightArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      fill="url(#colorWeightArea)" 
                      name="Current Weight"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="target" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Target Weight"
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">Trend Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    {weightChange > 0 
                      ? `You've lost ${weightChange.toFixed(1)} lbs this ${selectedPeriod} - excellent progress! At this rate, you'll reach your target of 175 lbs in approximately ${Math.ceil((currentWeight - 175) / (weightChange / (selectedPeriod === 'week' ? 1 : 4)))} weeks.`
                      : `Your weight has been stable this ${selectedPeriod}. Consider adjusting your calorie intake or exercise routine to continue progress.`
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Body Measurements */}
          <TabsContent value="measurements">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="w-5 h-5" />
                  Body Measurements (Monthly)
                </CardTitle>
                <CardDescription>
                  Track changes in body composition (inches)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={measurementsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="chest" stroke="#3b82f6" strokeWidth={2} name="Chest" />
                    <Line type="monotone" dataKey="waist" stroke="#ef4444" strokeWidth={2} name="Waist" />
                    <Line type="monotone" dataKey="arms" stroke="#10b981" strokeWidth={2} name="Arms" />
                    <Line type="monotone" dataKey="legs" stroke="#f59e0b" strokeWidth={2} name="Legs" />
                  </LineChart>
                </ResponsiveContainer>
                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-1">Gains</h4>
                    <p className="text-sm text-green-700">
                      Chest: +{chestChange.toFixed(1)}" | Arms: +{(measurementsData[measurementsData.length - 1].arms - measurementsData[0].arms).toFixed(1)}" | Legs: +{(measurementsData[measurementsData.length - 1].legs - measurementsData[0].legs).toFixed(1)}"
                    </p>
                  </div>
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-red-800 mb-1">Fat Loss</h4>
                    <p className="text-sm text-red-700">
                      Waist: -{waistChange.toFixed(1)}"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calories Burned */}
          <TabsContent value="calories">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="w-5 h-5" />
                  Calories Burned ({selectedPeriod === 'week' ? 'Daily' : 'Weekly'})
                </CardTitle>
                <CardDescription>
                  {selectedPeriod === 'week' ? 'Daily' : 'Weekly'} calorie burn tracking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={caloriesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Bar dataKey="burned" fill="#f59e0b" name="Calories Burned" radius={[8, 8, 0, 0]} />
                    <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">{selectedPeriod === 'week' ? 'Weekly' : 'Monthly'} Summary</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{totalCalories.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Total Burned</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{avgCalories}</div>
                      <div className="text-xs text-muted-foreground">{selectedPeriod === 'week' ? 'Daily' : 'Weekly'} Average</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600">
                        {caloriesData.filter(d => d.burned >= d.target).length}/{caloriesData.length}
                      </div>
                      <div className="text-xs text-muted-foreground">{selectedPeriod === 'week' ? 'Days' : 'Weeks'} Hit Goal</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Strength Improvements */}
          <TabsContent value="strength">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5" />
                  Strength Progress (Monthly)
                </CardTitle>
                <CardDescription>
                  Track weight lifted and improvement percentage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={strengthData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" stroke="#6b7280" />
                    <YAxis dataKey="exercise" type="category" stroke="#6b7280" width={100} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Bar dataKey="week1" fill="#93c5fd" name="Week 1" />
                    <Bar dataKey="current" fill="#3b82f6" name="Current" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Improvements</h4>
                    <div className="space-y-2 text-sm text-blue-700">
                      {strengthData.map((item, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span>{item.exercise}:</span>
                          <Badge variant="secondary">+{item.improvement}%</Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Achievement</h4>
                    <p className="text-sm text-green-700">
                      You've increased your overall strength by an average of {avgStrengthImprovement}% across all major lifts this month!
                    </p>
                    <div className="mt-3">
                      <div className="text-xs text-green-600 mb-1">Average Improvement</div>
                      <Progress value={Math.min(avgStrengthImprovement * 5, 100)} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};