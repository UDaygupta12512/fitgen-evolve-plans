import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Users, 
  Award, 
  Zap, 
  Target, 
  Activity, 
  Heart,
  Timer,
  Dumbbell,
  Apple,
  BarChart3,
  Star,
  PlayCircle,
  ArrowRight
} from "lucide-react";

const FeatureShowcase = ({ onStartEvolution }: { onStartEvolution?: () => void }) => {
  const [activeDemo, setActiveDemo] = useState<'workout' | 'nutrition' | 'progress'>('workout');
  const [animatedStats, setAnimatedStats] = useState({
    users: 0,
    workouts: 0,
    success: 0
  });

  // Animate stats on mount
  useEffect(() => {
    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;
    
    const targetStats = {
      users: 12547,
      workouts: 89632,
      success: 94
    };

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      
      setAnimatedStats({
        users: Math.floor(targetStats.users * easeOut),
        workouts: Math.floor(targetStats.workouts * easeOut),
        success: Math.floor(targetStats.success * easeOut)
      });

      if (progress >= 1) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const demoWorkout = {
    day: "Monday",
    type: "Upper Body Strength",
    duration: "45 min",
    exercises: [
      { name: "Bench Press", sets: "4x8-10", rest: "90s" },
      { name: "Pull-ups", sets: "3x6-8", rest: "90s" },  
      { name: "Shoulder Press", sets: "3x10-12", rest: "60s" },
      { name: "Barbell Rows", sets: "4x8-10", rest: "90s" }
    ]
  };

  const demoNutrition = {
    calories: 2100,
    protein: 140,
    carbs: 210,
    fats: 70,
    meals: [
      { name: "Breakfast", calories: 450, description: "Oatmeal with berries & protein" },
      { name: "Lunch", calories: 620, description: "Grilled chicken with quinoa" },
      { name: "Dinner", calories: 580, description: "Salmon with sweet potato" },
      { name: "Snacks", calories: 450, description: "Greek yogurt & almonds" }
    ]
  };

  const testimonials = [
    {
      name: "Sarah M.",
      goal: "Weight Loss",
      result: "Lost 25 lbs in 4 months",
      rating: 5,
      quote: "The AI really understood my busy schedule and created a plan I could actually stick to!"
    },
    {
      name: "Mike R.",
      goal: "Muscle Gain", 
      result: "Gained 15 lbs muscle",
      rating: 5,
      quote: "Never thought an algorithm could design better workouts than my trainer!"
    },
    {
      name: "Emma L.",
      goal: "General Fitness",
      result: "Improved overall health",
      rating: 5,
      quote: "The genetic algorithm approach is genius - my plan evolved as I got stronger!"
    }
  ];

  return (
    <div className="space-y-16 py-16">
      {/* Live Statistics */}
      <section className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Join Thousands of <span className="bg-gradient-primary bg-clip-text text-transparent">Success Stories</span>
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          Our AI has already transformed lives with scientifically-backed, personalized fitness plans
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-fitness-primary mb-2">
              {animatedStats.users.toLocaleString()}+
            </div>
            <div className="text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-fitness-secondary mb-2">
              {animatedStats.workouts.toLocaleString()}+
            </div>
            <div className="text-muted-foreground">Workouts Generated</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-fitness-accent mb-2">
              {animatedStats.success}%
            </div>
            <div className="text-muted-foreground">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            See Your <span className="bg-gradient-primary bg-clip-text text-transparent">AI Plan</span> in Action
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience how our genetic algorithm creates perfectly tailored plans
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1 flex">
              <Button
                variant={activeDemo === 'workout' ? 'fitness' : 'ghost'}
                size="sm"
                onClick={() => setActiveDemo('workout')}
                className="flex items-center gap-2"
              >
                <Dumbbell className="w-4 h-4" />
                Workout Plan
              </Button>
              <Button
                variant={activeDemo === 'nutrition' ? 'fitness' : 'ghost'}
                size="sm"
                onClick={() => setActiveDemo('nutrition')}
                className="flex items-center gap-2"
              >
                <Apple className="w-4 h-4" />
                Nutrition Plan
              </Button>
              <Button
                variant={activeDemo === 'progress' ? 'fitness' : 'ghost'}
                size="sm"
                onClick={() => setActiveDemo('progress')}
                className="flex items-center gap-2"
              >
                <BarChart3 className="w-4 h-4" />
                Progress Tracking
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Demo Content */}
            <Card className="bg-white/95 backdrop-blur-sm shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {activeDemo === 'workout' && <Dumbbell className="w-5 h-5 text-fitness-primary" />}
                  {activeDemo === 'nutrition' && <Apple className="w-5 h-5 text-fitness-secondary" />}
                  {activeDemo === 'progress' && <BarChart3 className="w-5 h-5 text-fitness-accent" />}
                  
                  {activeDemo === 'workout' && 'Sample Workout Day'}
                  {activeDemo === 'nutrition' && 'Daily Nutrition Plan'}
                  {activeDemo === 'progress' && 'Progress Analytics'}
                </CardTitle>
                <CardDescription>
                  {activeDemo === 'workout' && 'AI-optimized exercise selection and programming'}
                  {activeDemo === 'nutrition' && 'Macro-balanced meal planning for your goals'}
                  {activeDemo === 'progress' && 'Real-time tracking and plan adaptation'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {activeDemo === 'workout' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{demoWorkout.type}</Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Timer className="w-4 h-4" />
                        {demoWorkout.duration}
                      </div>
                    </div>
                    <div className="space-y-3">
                      {demoWorkout.exercises.map((exercise, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div>
                            <div className="font-medium">{exercise.name}</div>
                            <div className="text-sm text-muted-foreground">{exercise.sets}</div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Rest: {exercise.rest}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeDemo === 'nutrition' && (
                  <div className="space-y-4">
                    <div className="text-center p-4 bg-fitness-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-fitness-primary">{demoNutrition.calories}</div>
                      <div className="text-sm text-muted-foreground">Daily Calories</div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold">{demoNutrition.protein}g</div>
                        <div className="text-xs text-muted-foreground">Protein</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold">{demoNutrition.carbs}g</div>
                        <div className="text-xs text-muted-foreground">Carbs</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold">{demoNutrition.fats}g</div>
                        <div className="text-xs text-muted-foreground">Fats</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {demoNutrition.meals.map((meal, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                          <div>
                            <div className="font-medium text-sm">{meal.name}</div>
                            <div className="text-xs text-muted-foreground">{meal.description}</div>
                          </div>
                          <div className="text-sm font-medium">{meal.calories} cal</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeDemo === 'progress' && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>Strength Progress</span>
                        <span className="font-medium">+23%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                      
                      <div className="flex items-center justify-between text-sm">
                        <span>Endurance Progress</span>
                        <span className="font-medium">+18%</span>
                      </div>
                      <Progress value={60} className="h-2" />
                      
                      <div className="flex items-center justify-between text-sm">
                        <span>Goal Achievement</span>
                        <span className="font-medium">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="text-center p-3 bg-fitness-secondary/10 rounded-lg">
                        <div className="text-lg font-bold text-fitness-secondary">12</div>
                        <div className="text-xs text-muted-foreground">Workouts Done</div>
                      </div>
                      <div className="text-center p-3 bg-fitness-accent/10 rounded-lg">
                        <div className="text-lg font-bold text-fitness-accent">8.2</div>
                        <div className="text-xs text-muted-foreground">Fitness Score</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold mb-4">Ready to Get Your Personalized Plan?</h3>
                <p className="text-muted-foreground mb-6">
                  Our genetic algorithm will analyze your goals, preferences, and constraints to create 
                  the perfect fitness plan that evolves with your progress.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-fitness-primary/20 p-2 rounded-full">
                      <Target className="w-4 h-4 text-fitness-primary" />
                    </div>
                    <span className="text-sm">Goal-specific optimization</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-fitness-secondary/20 p-2 rounded-full">
                      <Activity className="w-4 h-4 text-fitness-secondary" />
                    </div>
                    <span className="text-sm">Adaptive plan evolution</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-fitness-accent/20 p-2 rounded-full">
                      <Heart className="w-4 h-4 text-fitness-accent" />
                    </div>
                    <span className="text-sm">Health-conscious approach</span>
                  </div>
                </div>
                
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="mt-6 group"
                  type="button"
                  onClick={onStartEvolution}
                >
                  <PlayCircle className="w-6 h-6 mr-2 group-hover:animate-pulse" />
                  Create My Plan Now
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white/5 backdrop-blur-sm rounded-2xl p-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Real Results from <span className="bg-gradient-primary bg-clip-text text-transparent">Real People</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            See how our AI-powered approach transforms lives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                    <CardDescription className="text-fitness-primary font-medium">
                      {testimonial.goal}
                    </CardDescription>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-warning fill-warning" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <blockquote className="text-sm text-muted-foreground mb-4 italic">
                  "{testimonial.quote}"
                </blockquote>
                <Badge variant="secondary" className="bg-fitness-secondary/20 text-fitness-secondary">
                  {testimonial.result}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default FeatureShowcase;