import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import WorkoutTimer from "./WorkoutTimer";
import BodyMetricsTracker from "./BodyMetricsTracker";
import { Timer, Ruler, Dumbbell } from "lucide-react";

const InteractiveFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState("timer");

  return (
    <section className="py-16 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Interactive Fitness Tools
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Track your progress, time your workouts, and monitor your body metrics - all in one place
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="timer" className="flex items-center gap-2">
              <Timer className="w-4 h-4" />
              Timer
            </TabsTrigger>
            <TabsTrigger value="metrics" className="flex items-center gap-2">
              <Ruler className="w-4 h-4" />
              Metrics
            </TabsTrigger>
            <TabsTrigger value="exercises" className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4" />
              Exercises
            </TabsTrigger>
          </TabsList>

          <TabsContent value="timer" className="animate-fade-in">
            <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              <WorkoutTimer 
                exercise="Push-ups"
                sets={3}
                workTime={45}
                restTime={15}
              />
              <WorkoutTimer 
                exercise="Squats"
                sets={4}
                workTime={60}
                restTime={20}
              />
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="animate-fade-in">
            <div className="max-w-4xl mx-auto">
              <BodyMetricsTracker />
            </div>
          </TabsContent>

          <TabsContent value="exercises" className="animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <ExerciseLibrary />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

const ExerciseLibrary = () => {
  const exercises = [
    {
      name: "Push-ups",
      category: "Chest",
      difficulty: "Beginner",
      equipment: "None",
      description: "Classic bodyweight exercise for chest, shoulders, and triceps",
      instructions: [
        "Start in plank position with hands shoulder-width apart",
        "Lower your body until chest nearly touches the floor",
        "Push back up to starting position",
        "Keep core engaged throughout"
      ]
    },
    {
      name: "Squats",
      category: "Legs",
      difficulty: "Beginner",
      equipment: "None",
      description: "Fundamental lower body exercise targeting quads, glutes, and hamstrings",
      instructions: [
        "Stand with feet shoulder-width apart",
        "Lower down as if sitting in a chair",
        "Keep knees behind toes",
        "Push through heels to return to start"
      ]
    },
    {
      name: "Plank",
      category: "Core",
      difficulty: "Beginner",
      equipment: "None",
      description: "Isometric core exercise that builds strength and stability",
      instructions: [
        "Start in forearm plank position",
        "Keep body in straight line from head to heels",
        "Engage core and glutes",
        "Hold position for desired time"
      ]
    },
    {
      name: "Burpees",
      category: "Full Body",
      difficulty: "Intermediate",
      equipment: "None",
      description: "High-intensity full-body exercise combining strength and cardio",
      instructions: [
        "Start standing, drop to squat position",
        "Kick feet back to plank",
        "Do a push-up (optional)",
        "Jump feet back to squat, jump up with arms overhead"
      ]
    },
    {
      name: "Lunges",
      category: "Legs",
      difficulty: "Beginner",
      equipment: "None",
      description: "Unilateral leg exercise for balance and strength",
      instructions: [
        "Step forward with one leg",
        "Lower hips until both knees at 90 degrees",
        "Keep front knee behind toes",
        "Push back to starting position"
      ]
    },
    {
      name: "Mountain Climbers",
      category: "Cardio",
      difficulty: "Intermediate",
      equipment: "None",
      description: "Dynamic cardio exercise that engages core and builds endurance",
      instructions: [
        "Start in plank position",
        "Bring one knee toward chest",
        "Quickly switch legs",
        "Maintain plank position throughout"
      ]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-muted";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {exercises.map((exercise, index) => (
        <div
          key={index}
          className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-bold text-lg">{exercise.name}</h3>
            <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(exercise.difficulty)}`}>
              {exercise.difficulty}
            </span>
          </div>
          
          <div className="flex gap-2 mb-3">
            <span className="text-xs bg-fitness-primary/10 text-fitness-primary px-2 py-1 rounded">
              {exercise.category}
            </span>
            <span className="text-xs bg-fitness-secondary/10 text-fitness-secondary px-2 py-1 rounded">
              {exercise.equipment}
            </span>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{exercise.description}</p>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Instructions:</h4>
            <ol className="text-sm space-y-1 list-decimal list-inside text-muted-foreground">
              {exercise.instructions.map((instruction, i) => (
                <li key={i}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InteractiveFeaturesSection;
