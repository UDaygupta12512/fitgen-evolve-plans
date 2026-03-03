import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dna, Brain, Zap, TrendingUp, Timer, Target, ChevronLeft } from "lucide-react";

interface GeneticAlgorithmProps {
  userData: any;
  onPlanGenerated: (plan: any) => void;
  onBack: () => void;
}

interface Individual {
  id: string;
  workoutPlan: any;
  dietPlan: any;
  fitness: number;
  generation: number;
}

const GeneticAlgorithm = ({ userData, onPlanGenerated, onBack }: GeneticAlgorithmProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentGeneration, setCurrentGeneration] = useState(0);
  const [population, setPopulation] = useState<Individual[]>([]);
  const [bestFitness, setBestFitness] = useState(0);
  const [evolutionLog, setEvolutionLog] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const MAX_GENERATIONS = 50;
  const POPULATION_SIZE = 20;
  const MUTATION_RATE = 0.1;
  const ELITE_SIZE = 4;

  // Enhanced workout templates with more detailed structure
  const workoutTemplates = {
    weight_loss: {
      cardio: 55,
      strength: 35,
      flexibility: 10,
      exercises: {
        cardio: ["HIIT Intervals", "Running", "Cycling", "Jump Rope", "Burpees", "Mountain Climbers"],
        strength: ["Circuit Training", "Bodyweight Squats", "Push-ups", "Lunges", "Plank"],
        flexibility: ["Dynamic Stretching", "Yoga Flow", "Cool Down Stretches"]
      },
      intensity: { min: 70, max: 85 },
      restBetweenSets: { min: 30, max: 60 },
      caloriesBurned: { min: 300, max: 500 }
    },
    muscle_gain: {
      cardio: 15,
      strength: 75,
      flexibility: 10,
      exercises: {
        cardio: ["Light Cardio Warm-up", "Post-workout Walk"],
        strength: ["Deadlifts", "Squats", "Bench Press", "Pull-ups", "Rows", "Overhead Press", "Dips"],
        flexibility: ["Static Stretching", "Foam Rolling", "Mobility Work"]
      },
      intensity: { min: 75, max: 90 },
      restBetweenSets: { min: 60, max: 180 },
      caloriesBurned: { min: 200, max: 350 }
    },
    strength: {
      cardio: 10,
      strength: 80,
      flexibility: 10,
      exercises: {
        cardio: ["5-min Warm-up"],
        strength: ["Heavy Squats", "Deadlifts", "Bench Press", "Overhead Press", "Barbell Rows"],
        flexibility: ["Dynamic Warm-up", "Post-workout Stretching"]
      },
      intensity: { min: 80, max: 95 },
      restBetweenSets: { min: 120, max: 300 },
      caloriesBurned: { min: 150, max: 300 }
    },
    endurance: {
      cardio: 70,
      strength: 20,
      flexibility: 10,
      exercises: {
        cardio: ["Long Runs", "Cycling", "Swimming", "Rowing", "Elliptical"],
        strength: ["Functional Strength", "Core Work", "Light Resistance"],
        flexibility: ["Dynamic Stretching", "Recovery Yoga"]
      },
      intensity: { min: 60, max: 75 },
      restBetweenSets: { min: 20, max: 45 },
      caloriesBurned: { min: 400, max: 700 }
    },
    general: {
      cardio: 40,
      strength: 40,
      flexibility: 20,
      exercises: {
        cardio: ["Moderate Cardio", "Walking", "Light Jogging", "Dancing"],
        strength: ["Bodyweight Training", "Light Weights", "Resistance Bands"],
        flexibility: ["Full Body Stretching", "Yoga", "Pilates"]
      },
      intensity: { min: 60, max: 75 },
      restBetweenSets: { min: 45, max: 90 },
      caloriesBurned: { min: 250, max: 400 }
    }
  };

  // Diet templates based on goals
  const dietTemplates = {
    weight_loss: {
      calories: -500, // deficit
      protein: 30,
      carbs: 35,
      fats: 35,
      meals: ["Lean protein", "Vegetables", "Complex carbs", "Healthy fats"]
    },
    muscle_gain: {
      calories: 300, // surplus
      protein: 35,
      carbs: 45,
      fats: 20,
      meals: ["High protein", "Complex carbs", "Post-workout nutrition"]
    },
    strength: {
      calories: 200,
      protein: 30,
      carbs: 40,
      fats: 30,
      meals: ["Protein focus", "Energy foods", "Recovery nutrition"]
    },
    endurance: {
      calories: 100,
      protein: 25,
      carbs: 55,
      fats: 20,
      meals: ["Carb loading", "Hydration focus", "Endurance nutrition"]
    },
    general: {
      calories: 0,
      protein: 25,
      carbs: 45,
      fats: 30,
      meals: ["Balanced nutrition", "Variety", "Whole foods"]
    }
  };

  // Generate initial population
  const generateInitialPopulation = (): Individual[] => {
    const population: Individual[] = [];
    
    for (let i = 0; i < POPULATION_SIZE; i++) {
      const individual: Individual = {
        id: `gen0_${i}`,
        workoutPlan: generateRandomWorkoutPlan(),
        dietPlan: generateRandomDietPlan(),
        fitness: 0,
        generation: 0
      };
      
      individual.fitness = calculateFitness(individual);
      population.push(individual);
    }
    
    return population.sort((a, b) => b.fitness - a.fitness);
  };

  const generateRandomWorkoutPlan = () => {
    const template = workoutTemplates[userData.primaryGoal as keyof typeof workoutTemplates] || workoutTemplates.general;
    
    return {
      weeklySchedule: Array.from({ length: parseInt(userData.workoutDays) || 3 }, (_, day) => {
        const workoutType = getRandomWorkoutType(template);
        return {
          day: day + 1,
          type: workoutType,
          duration: parseInt(userData.workoutDuration) || 45,
          exercises: getDetailedExercises(template, userData.equipment, workoutType),
          intensity: Math.random() * 100
        };
      }),
      restDays: 7 - (parseInt(userData.workoutDays) || 3),
      progressionRate: Math.random() * 0.1 + 0.05
    };
  };

  const generateRandomDietPlan = () => {
    const template = dietTemplates[userData.primaryGoal as keyof typeof dietTemplates] || dietTemplates.general;
    const baseCalories = calculateBaseCalories();
    
    return {
      dailyCalories: baseCalories + template.calories + (Math.random() * 200 - 100),
      macros: {
        protein: template.protein + (Math.random() * 10 - 5),
        carbs: template.carbs + (Math.random() * 10 - 5),
        fats: template.fats + (Math.random() * 10 - 5)
      },
      mealPlan: generateMealPlan(template),
      restrictions: userData.allergies.concat(userData.dietaryRestrictions),
      hydration: Math.random() * 2 + 2 // 2-4 liters
    };
  };

  const calculateBaseCalories = () => {
    const weight = parseFloat(userData.weight) || 150;
    const height = parseFloat(userData.height) || 68;
    const age = parseFloat(userData.age) || 25;
    
    let bmr;
    if (userData.gender === 'male') {
      bmr = 88.362 + (13.397 * weight * 0.453592) + (4.799 * height * 2.54) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight * 0.453592) + (3.098 * height * 2.54) - (4.330 * age);
    }
    
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725
    };
    
    return bmr * (activityMultipliers[userData.activityLevel as keyof typeof activityMultipliers] || 1.375);
  };

  const getRandomWorkoutType = (template: any) => {
    const types = ["cardio", "strength", "flexibility"];
    const weights = [template.cardio, template.strength, template.flexibility];
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
    
    let random = Math.random() * totalWeight;
    for (let i = 0; i < types.length; i++) {
      random -= weights[i];
      if (random <= 0) return types[i];
    }
    return types[0];
  };

  const getDetailedExercises = (template: any, equipment: string[], workoutType: string) => {
    const exercisePool = template.exercises[workoutType] || template.exercises.strength;
    
    const filteredExercises = exercisePool
      .filter((exercise: string) => {
        if (equipment.includes("None (Bodyweight)")) {
          return !exercise.includes("Barbell") && !exercise.includes("Dumbbell") && !exercise.includes("Heavy");
        }
        if (!equipment.includes("Barbell") && !equipment.includes("Free Weights")) {
          return !exercise.includes("Barbell") && !exercise.includes("Heavy");
        }
        return true;
      })
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 2) + 4);

    return filteredExercises.map((exercise: string) => {
      if (workoutType === 'strength') {
        return {
          name: exercise,
          sets: Math.floor(Math.random() * 2) + 3, // 3-4 sets
          reps: Math.floor(Math.random() * 5) + 8, // 8-12 reps
          rest: template.restBetweenSets.min + Math.floor(Math.random() * (template.restBetweenSets.max - template.restBetweenSets.min)),
          notes: "Focus on proper form"
        };
      } else if (workoutType === 'cardio') {
        return {
          name: exercise,
          duration: Math.floor(Math.random() * 10) + 5, // 5-15 minutes
          intensity: template.intensity.min + Math.floor(Math.random() * (template.intensity.max - template.intensity.min)),
          notes: "Maintain steady pace"
        };
      } else {
        return {
          name: exercise,
          duration: Math.floor(Math.random() * 3) + 2, // 2-5 minutes
          sets: Math.floor(Math.random() * 2) + 2, // 2-3 sets
          notes: "Hold each stretch for 20-30 seconds"
        };
      }
    });
  };

  const generateMealPlan = (template: any) => {
    const mealExamples = {
      weight_loss: {
        breakfast: [
          "Greek yogurt with berries and almonds (300 cal)",
          "Egg white omelet with vegetables (250 cal)",
          "Oatmeal with protein powder and banana (320 cal)",
          "Smoothie bowl with spinach, berries, and chia seeds (280 cal)"
        ],
        lunch: [
          "Grilled chicken salad with olive oil dressing (400 cal)",
          "Turkey wrap with whole wheat tortilla and vegetables (380 cal)",
          "Quinoa bowl with lean protein and roasted vegetables (420 cal)",
          "Tuna salad with mixed greens (350 cal)"
        ],
        dinner: [
          "Baked salmon with steamed broccoli and sweet potato (450 cal)",
          "Lean beef stir-fry with vegetables and brown rice (480 cal)",
          "Grilled chicken breast with asparagus and quinoa (420 cal)",
          "Turkey chili with mixed vegetables (400 cal)"
        ],
        snacks: [
          "Apple with almond butter",
          "Protein shake",
          "Carrots with hummus",
          "Mixed nuts (handful)"
        ]
      },
      muscle_gain: {
        breakfast: [
          "Scrambled eggs with cheese, whole wheat toast (500 cal)",
          "Protein pancakes with peanut butter and banana (550 cal)",
          "Oatmeal with whole milk, protein powder, nuts (600 cal)",
          "Breakfast burrito with eggs, cheese, avocado (580 cal)"
        ],
        lunch: [
          "Chicken breast with brown rice and vegetables (650 cal)",
          "Beef burger with sweet potato fries (700 cal)",
          "Pasta with ground turkey and marinara sauce (680 cal)",
          "Salmon with quinoa and mixed vegetables (620 cal)"
        ],
        dinner: [
          "Steak with mashed potatoes and green beans (750 cal)",
          "Chicken pasta with cream sauce and broccoli (720 cal)",
          "Grilled fish with rice and roasted vegetables (680 cal)",
          "Turkey meatballs with whole wheat pasta (700 cal)"
        ],
        snacks: [
          "Protein shake with banana",
          "Greek yogurt with granola",
          "Trail mix with dried fruit",
          "Cheese and whole grain crackers"
        ]
      },
      strength: {
        breakfast: [
          "Eggs with whole grain toast and avocado (480 cal)",
          "Protein smoothie with oats and banana (520 cal)",
          "Greek yogurt parfait with nuts and honey (450 cal)",
          "Breakfast sandwich with egg, cheese, ham (500 cal)"
        ],
        lunch: [
          "Grilled chicken with quinoa and roasted vegetables (580 cal)",
          "Beef and vegetable stir-fry with rice (620 cal)",
          "Turkey sandwich with whole grain bread and salad (560 cal)",
          "Salmon bowl with brown rice and avocado (600 cal)"
        ],
        dinner: [
          "Lean beef with sweet potato and broccoli (650 cal)",
          "Chicken thighs with rice and mixed vegetables (680 cal)",
          "Pork tenderloin with roasted potatoes (620 cal)",
          "Fish tacos with whole wheat tortillas (600 cal)"
        ],
        snacks: [
          "Protein bar",
          "Cottage cheese with fruit",
          "Hard-boiled eggs",
          "Nut butter on rice cakes"
        ]
      },
      endurance: {
        breakfast: [
          "Whole grain cereal with banana and milk (420 cal)",
          "Bagel with peanut butter and honey (450 cal)",
          "Overnight oats with berries and seeds (400 cal)",
          "Pancakes with fruit and maple syrup (480 cal)"
        ],
        lunch: [
          "Pasta salad with chicken and vegetables (550 cal)",
          "Rice bowl with beans and vegetables (520 cal)",
          "Sandwich with lean meat and fruit (500 cal)",
          "Quinoa salad with chickpeas and feta (540 cal)"
        ],
        dinner: [
          "Chicken with whole wheat pasta and marinara (600 cal)",
          "Salmon with brown rice and steamed vegetables (580 cal)",
          "Turkey meatballs with spaghetti (620 cal)",
          "Vegetable stir-fry with tofu and noodles (560 cal)"
        ],
        snacks: [
          "Energy balls",
          "Fruit with nut butter",
          "Granola bars",
          "Banana with honey"
        ]
      },
      general: {
        breakfast: [
          "Oatmeal with fruit and nuts (380 cal)",
          "Eggs with whole grain toast (400 cal)",
          "Smoothie with protein powder (360 cal)",
          "Greek yogurt with berries and granola (420 cal)"
        ],
        lunch: [
          "Grilled chicken wrap with vegetables (480 cal)",
          "Quinoa bowl with mixed vegetables (450 cal)",
          "Tuna sandwich with side salad (460 cal)",
          "Turkey and vegetable soup with bread (440 cal)"
        ],
        dinner: [
          "Baked fish with roasted vegetables (520 cal)",
          "Chicken stir-fry with brown rice (540 cal)",
          "Lean ground beef with sweet potato (560 cal)",
          "Vegetarian chili with cornbread (500 cal)"
        ],
        snacks: [
          "Fresh fruit",
          "Yogurt",
          "Nuts and seeds",
          "Vegetables with dip"
        ]
      }
    };

    const goalKey = userData.primaryGoal as keyof typeof mealExamples;
    const meals = mealExamples[goalKey] || mealExamples.general;

    return {
      breakfast: meals.breakfast[Math.floor(Math.random() * meals.breakfast.length)],
      lunch: meals.lunch[Math.floor(Math.random() * meals.lunch.length)],
      dinner: meals.dinner[Math.floor(Math.random() * meals.dinner.length)],
      snacks: meals.snacks[Math.floor(Math.random() * meals.snacks.length)],
      snackCount: Math.floor(Math.random() * 2) + 2 // 2-3 snacks per day
    };
  };

  // Fitness function - evaluates how good a plan is
  const calculateFitness = (individual: Individual): number => {
    let fitness = 0;
    
    // Goal alignment (40% of fitness)
    fitness += evaluateGoalAlignment(individual) * 0.4;
    
    // Constraint satisfaction (30% of fitness)
    fitness += evaluateConstraints(individual) * 0.3;
    
    // Plan balance and feasibility (20% of fitness)
    fitness += evaluateBalance(individual) * 0.2;
    
    // User preference alignment (10% of fitness)
    fitness += evaluatePreferences(individual) * 0.1;
    
    return Math.max(0, Math.min(100, fitness));
  };

  const evaluateGoalAlignment = (individual: Individual): number => {
    const goal = userData.primaryGoal;
    const template = workoutTemplates[goal as keyof typeof workoutTemplates] || workoutTemplates.general;
    
    let score = 0;
    
    // Check workout type distribution
    const workoutTypes = individual.workoutPlan.weeklySchedule.map((day: any) => day.type);
    const strengthRatio = workoutTypes.filter((type: string) => type === "strength").length / workoutTypes.length;
    const cardioRatio = workoutTypes.filter((type: string) => type === "cardio").length / workoutTypes.length;
    
    score += (1 - Math.abs(strengthRatio - template.strength / 100)) * 50;
    score += (1 - Math.abs(cardioRatio - template.cardio / 100)) * 50;
    
    return score;
  };

  const evaluateConstraints = (individual: Individual): number => {
    let score = 100;
    
    // Check allergies and dietary restrictions
    userData.allergies.forEach((allergy: string) => {
      if (JSON.stringify(individual.dietPlan).toLowerCase().includes(allergy.toLowerCase())) {
        score -= 20;
      }
    });
    
    // Check equipment constraints
    const hasRequiredEquipment = individual.workoutPlan.weeklySchedule.every((day: any) => {
      return day.exercises.every((exercise: any) => {
        const exerciseName = typeof exercise === "string" ? exercise : (exercise?.name ?? "");
        if (userData.equipment.includes("None (Bodyweight)")) {
          return !exerciseName.includes("Barbell") && !exerciseName.includes("Dumbbell");
        }
        return true;
      });
    });
    
    if (!hasRequiredEquipment) score -= 30;
    
    // Check time constraints
    const avgWorkoutTime = individual.workoutPlan.weeklySchedule.reduce((sum: number, day: any) => sum + day.duration, 0) / individual.workoutPlan.weeklySchedule.length;
    const targetTime = parseInt(userData.workoutDuration) || 45;
    score -= Math.abs(avgWorkoutTime - targetTime) / targetTime * 20;
    
    return Math.max(0, score);
  };

  const evaluateBalance = (individual: Individual): number => {
    let score = 0;
    
    // Check macro balance
    const macros = individual.dietPlan.macros;
    const totalMacros = macros.protein + macros.carbs + macros.fats;
    score += (1 - Math.abs(totalMacros - 100) / 100) * 50;
    
    // Check workout frequency
    const workoutDays = individual.workoutPlan.weeklySchedule.length;
    const idealDays = parseInt(userData.workoutDays) || 3;
    score += (1 - Math.abs(workoutDays - idealDays) / 7) * 50;
    
    return score;
  };

  const evaluatePreferences = (individual: Individual): number => {
    let score = 0;
    
    // Check preferred workout types
    const workoutTypes = individual.workoutPlan.weeklySchedule.map((day: any) => day.type);
    userData.preferredWorkouts.forEach((preferred: string) => {
      if (workoutTypes.some((type: string) => preferred.toLowerCase().includes(type))) {
        score += 20;
      }
    });
    
    return Math.min(100, score);
  };

  // Genetic Algorithm Operations
  const crossover = (parent1: Individual, parent2: Individual): Individual => {
    const child: Individual = {
      id: `gen${currentGeneration + 1}_${Math.random().toString(36).substr(2, 9)}`,
      workoutPlan: {
        ...parent1.workoutPlan,
        weeklySchedule: parent1.workoutPlan.weeklySchedule.map((day: any, index: number) => 
          Math.random() > 0.5 ? day : parent2.workoutPlan.weeklySchedule[index] || day
        )
      },
      dietPlan: {
        ...parent1.dietPlan,
        dailyCalories: (parent1.dietPlan.dailyCalories + parent2.dietPlan.dailyCalories) / 2,
        macros: {
          protein: (parent1.dietPlan.macros.protein + parent2.dietPlan.macros.protein) / 2,
          carbs: (parent1.dietPlan.macros.carbs + parent2.dietPlan.macros.carbs) / 2,
          fats: (parent1.dietPlan.macros.fats + parent2.dietPlan.macros.fats) / 2
        }
      },
      fitness: 0,
      generation: currentGeneration + 1
    };
    
    child.fitness = calculateFitness(child);
    return child;
  };

  const mutate = (individual: Individual): Individual => {
    if (Math.random() > MUTATION_RATE) return individual;
    
    const mutated = { ...individual };
    
    // Mutate workout plan
    if (Math.random() > 0.5) {
      const dayIndex = Math.floor(Math.random() * mutated.workoutPlan.weeklySchedule.length);
      mutated.workoutPlan.weeklySchedule[dayIndex] = {
        ...mutated.workoutPlan.weeklySchedule[dayIndex],
        intensity: Math.random() * 100,
        duration: mutated.workoutPlan.weeklySchedule[dayIndex].duration + (Math.random() * 20 - 10)
      };
    }
    
    // Mutate diet plan
    if (Math.random() > 0.5) {
      mutated.dietPlan.dailyCalories += Math.random() * 200 - 100;
      mutated.dietPlan.macros.protein += Math.random() * 10 - 5;
      mutated.dietPlan.macros.carbs += Math.random() * 10 - 5;
      mutated.dietPlan.macros.fats += Math.random() * 10 - 5;
    }
    
    mutated.fitness = calculateFitness(mutated);
    return mutated;
  };

  const selection = (population: Individual[]): Individual[] => {
    // Tournament selection
    const selected: Individual[] = [];
    
    for (let i = 0; i < POPULATION_SIZE - ELITE_SIZE; i++) {
      const tournament = [];
      for (let j = 0; j < 3; j++) {
        tournament.push(population[Math.floor(Math.random() * population.length)]);
      }
      tournament.sort((a, b) => b.fitness - a.fitness);
      selected.push(tournament[0]);
    }
    
    return selected;
  };

  const evolveGeneration = () => {
    setPopulation(currentPop => {
      // Keep elite individuals
      const elite = currentPop.slice(0, ELITE_SIZE);
      
      // Select parents for reproduction
      const parents = selection(currentPop);
      
      // Create new offspring
      const offspring: Individual[] = [];
      for (let i = 0; i < POPULATION_SIZE - ELITE_SIZE; i += 2) {
        const parent1 = parents[i % parents.length];
        const parent2 = parents[(i + 1) % parents.length];
        
        offspring.push(mutate(crossover(parent1, parent2)));
        if (offspring.length < POPULATION_SIZE - ELITE_SIZE) {
          offspring.push(mutate(crossover(parent2, parent1)));
        }
      }
      
      const newPopulation = [...elite, ...offspring].sort((a, b) => b.fitness - a.fitness);
      
      // Update best fitness
      setBestFitness(newPopulation[0].fitness);
      
      // Log evolution progress
      setEvolutionLog(prev => [
        ...prev.slice(-4),
        `Generation ${currentGeneration + 1}: Best fitness ${newPopulation[0].fitness.toFixed(1)}`
      ]);
      
      return newPopulation;
    });
  };

  const runEvolution = async () => {
    setIsRunning(true);
    setCurrentGeneration(0);
    setProgress(0);
    setEvolutionLog([]);
    
    // Initialize population
    const initialPop = generateInitialPopulation();
    setPopulation(initialPop);
    setBestFitness(initialPop[0].fitness);
    setEvolutionLog([`Generation 0: Best fitness ${initialPop[0].fitness.toFixed(1)}`]);
    
    // Evolution loop
    for (let gen = 0; gen < MAX_GENERATIONS; gen++) {
      await new Promise(resolve => setTimeout(resolve, 100)); // Visual delay
      
      setCurrentGeneration(gen + 1);
      setProgress(((gen + 1) / MAX_GENERATIONS) * 100);
      
      evolveGeneration();
      
      // Early stopping if we reach high fitness
      if (bestFitness > 95) break;
    }
    
    setIsRunning(false);
  };

  const handleComplete = () => {
    if (population.length > 0) {
      const bestIndividual = population[0];
      onPlanGenerated({
        workout: bestIndividual.workoutPlan,
        diet: bestIndividual.dietPlan,
        fitness: bestIndividual.fitness,
        generation: bestIndividual.generation
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero p-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <Card className="bg-white/98 backdrop-blur-md shadow-2xl border-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-fitness-primary/5 to-fitness-secondary/5"></div>
          <CardHeader className="text-center relative z-10 pb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="bg-gradient-primary p-4 rounded-full shadow-2xl">
                  <Dna className="w-10 h-10 text-white animate-pulse" />
                </div>
                <div className="absolute -inset-1 bg-gradient-primary rounded-full blur opacity-30 animate-pulse"></div>
              </div>
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-fitness-primary to-fitness-secondary bg-clip-text text-transparent mb-3">
              AI Fitness Evolution
            </CardTitle>
            <CardDescription className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced genetic algorithms crafting your perfect personalized fitness and nutrition plan
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="mb-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  console.log('[GeneticAlgorithm] Back button clicked');
                  onBack();
                }}
                className="hover:bg-muted"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Onboarding
              </Button>
            </div>
            
            {!isRunning && currentGeneration === 0 && (
              <div className="text-center space-y-4">
                <Button variant="hero" size="xl" onClick={runEvolution}>
                  <Brain className="w-6 h-6 mr-2" />
                  Start Evolution
                </Button>
              </div>
            )}
            
            {(isRunning || currentGeneration > 0) && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-white to-fitness-primary/5 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="bg-fitness-primary/10 rounded-full p-3 inline-block mb-3">
                        <Timer className="w-8 h-8 text-fitness-primary" />
                      </div>
                      <div className="text-3xl font-bold text-fitness-primary mb-1">{currentGeneration}</div>
                      <div className="text-sm text-muted-foreground font-medium">Generation</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-white to-fitness-secondary/5 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="bg-fitness-secondary/10 rounded-full p-3 inline-block mb-3">
                        <TrendingUp className="w-8 h-8 text-fitness-secondary" />
                      </div>
                      <div className="text-3xl font-bold text-fitness-secondary mb-1">{bestFitness.toFixed(1)}%</div>
                      <div className="text-sm text-muted-foreground font-medium">Best Fitness</div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-white to-fitness-accent/5 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="bg-fitness-accent/10 rounded-full p-3 inline-block mb-3">
                        <Target className="w-8 h-8 text-fitness-accent" />
                      </div>
                      <div className="text-3xl font-bold text-fitness-accent mb-1">{POPULATION_SIZE}</div>
                      <div className="text-sm text-muted-foreground font-medium">Population Size</div>
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Evolution Progress</span>
                    <span className="text-sm text-muted-foreground">{progress.toFixed(1)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 flex items-center">
                    <Zap className="w-4 h-4 mr-2" />
                    Evolution Log
                  </h4>
                  <div className="bg-muted rounded-lg p-4 max-h-32 overflow-y-auto space-y-1">
                    {evolutionLog.map((log, index) => (
                      <div key={index} className="text-sm font-mono">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
                
                {!isRunning && currentGeneration > 0 && (
                  <div className="text-center space-y-4">
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Evolution Complete! Best fitness: {bestFitness.toFixed(1)}%
                    </Badge>
                    <div className="flex gap-4 justify-center">
                      <Button variant="fitness" size="lg" onClick={handleComplete}>
                        View Your Plan
                      </Button>
                      <Button variant="outline" size="lg" onClick={runEvolution}>
                        Re-evolve
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GeneticAlgorithm;
