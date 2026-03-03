import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dumbbell, Clock, Target, TrendingUp, Zap, Award } from "lucide-react";

interface WorkoutProgram {
  id: string;
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  goal: string;
  duration: string;
  daysPerWeek: number;
  description: string;
  exercises: string[];
  benefits: string[];
  icon: any;
}

const WorkoutPrograms = ({ onSelectProgram }: { onSelectProgram?: (program: WorkoutProgram) => void }) => {
  const programs: WorkoutProgram[] = [
    {
      id: "beginner-weight-loss",
      name: "Fat Burn Starter",
      level: "Beginner",
      goal: "Weight Loss",
      duration: "4 weeks",
      daysPerWeek: 3,
      description: "Perfect for beginners starting their weight loss journey with low-impact cardio and bodyweight exercises.",
      exercises: ["Walking", "Bodyweight Squats", "Push-ups (modified)", "Planks", "Jumping Jacks"],
      benefits: ["Burns 300-400 calories per session", "Builds foundational strength", "Easy on joints"],
      icon: Target
    },
    {
      id: "intermediate-weight-loss",
      name: "HIIT Fat Shredder",
      level: "Intermediate",
      goal: "Weight Loss",
      duration: "6 weeks",
      daysPerWeek: 4,
      description: "High-intensity interval training combined with strength work for maximum calorie burn.",
      exercises: ["Burpees", "Mountain Climbers", "Kettlebell Swings", "Jump Squats", "Battle Ropes"],
      benefits: ["Burns 500-700 calories per session", "Boosts metabolism for 24+ hours", "Improves cardiovascular fitness"],
      icon: Zap
    },
    {
      id: "beginner-muscle-gain",
      name: "Muscle Builder Basics",
      level: "Beginner",
      goal: "Muscle Gain",
      duration: "8 weeks",
      daysPerWeek: 3,
      description: "Full-body strength training program focused on compound movements and progressive overload.",
      exercises: ["Squats", "Deadlifts", "Bench Press", "Rows", "Overhead Press"],
      benefits: ["Build lean muscle mass", "Increase overall strength", "Learn proper form"],
      icon: Dumbbell
    },
    {
      id: "intermediate-muscle-gain",
      name: "Hypertrophy Builder",
      level: "Intermediate",
      goal: "Muscle Gain",
      duration: "12 weeks",
      daysPerWeek: 4,
      description: "Upper/lower split focusing on muscle hypertrophy with moderate-high volume training.",
      exercises: ["Incline Bench Press", "Romanian Deadlifts", "Pull-ups", "Leg Press", "Dumbbell Rows"],
      benefits: ["Maximize muscle growth", "Balanced development", "Progressive overload protocol"],
      icon: TrendingUp
    },
    {
      id: "advanced-muscle-gain",
      name: "Mass Building Protocol",
      level: "Advanced",
      goal: "Muscle Gain",
      duration: "16 weeks",
      daysPerWeek: 5,
      description: "Push/pull/legs split with advanced techniques like drop sets and supersets.",
      exercises: ["Heavy Squats", "Weighted Pull-ups", "Barbell Rows", "Dips", "Front Squats"],
      benefits: ["Advanced muscle building", "Peak strength gains", "Elite performance"],
      icon: Award
    },
    {
      id: "beginner-endurance",
      name: "Endurance Foundation",
      level: "Beginner",
      goal: "Endurance",
      duration: "6 weeks",
      daysPerWeek: 3,
      description: "Build cardiovascular endurance with progressive running and cardio sessions.",
      exercises: ["Easy Running", "Cycling", "Swimming", "Rowing", "Elliptical"],
      benefits: ["Improve stamina", "Heart health", "Fat burning"],
      icon: Clock
    },
    {
      id: "intermediate-strength",
      name: "Strength Power Program",
      level: "Intermediate",
      goal: "Strength",
      duration: "10 weeks",
      daysPerWeek: 4,
      description: "Focus on major lifts with periodized programming for maximum strength gains.",
      exercises: ["Back Squats", "Bench Press", "Deadlifts", "Overhead Press", "Power Cleans"],
      benefits: ["Increase 1RM lifts", "Explosive power", "Athletic performance"],
      icon: Dumbbell
    },
    {
      id: "advanced-hiit",
      name: "Elite Athletic Performance",
      level: "Advanced",
      goal: "General Fitness",
      duration: "8 weeks",
      daysPerWeek: 5,
      description: "Complete athletic development combining strength, power, speed, and endurance.",
      exercises: ["Olympic Lifts", "Plyometrics", "Sprint Intervals", "Heavy Lifts", "Agility Drills"],
      benefits: ["Peak athletic condition", "All-around fitness", "Performance excellence"],
      icon: Award
    },
  ];

  const levelColors = {
    Beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    Intermediate: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Advanced: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  };

  return (
    <div className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Dumbbell className="w-4 h-4 mr-2" />
            Pre-Built Programs
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Workout Programs
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from our expertly designed workout programs tailored to your fitness level and goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <Card key={program.id} className="hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-gradient-primary p-2 rounded-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge className={levelColors[program.level]}>
                      {program.level}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{program.name}</CardTitle>
                  <CardDescription>{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Target className="w-4 h-4 text-fitness-primary" />
                      <span className="text-muted-foreground">{program.goal}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-fitness-secondary" />
                      <span className="text-muted-foreground">{program.duration}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Key Exercises:</p>
                    <div className="flex flex-wrap gap-1">
                      {program.exercises.slice(0, 3).map((exercise, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {exercise}
                        </Badge>
                      ))}
                      {program.exercises.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{program.exercises.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold mb-2">Benefits:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {program.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-fitness-primary mt-0.5">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <div className="text-sm text-center text-muted-foreground mb-3">
                      {program.daysPerWeek} days per week
                    </div>
                    <Button 
                      className="w-full"
                      onClick={() => onSelectProgram?.(program)}
                    >
                      Select Program
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkoutPrograms;
