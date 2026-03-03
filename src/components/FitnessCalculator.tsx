import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, Activity, Target, Zap } from "lucide-react";

const FitnessCalculator = ({ onStartEvolution }: { onStartEvolution?: () => void }) => {
  const [formData, setFormData] = useState({
    age: "",
    weight: "",
    height: "",
    gender: "",
    activityLevel: "",
    goal: ""
  });
  
  const [results, setResults] = useState<any>(null);

  const calculateMetrics = () => {
    const age = parseInt(formData.age);
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    
    if (!age || !weight || !height || !formData.gender || !formData.activityLevel || !formData.goal) {
      return;
    }

    // BMI Calculation
    const heightInMeters = height * 0.0254; // Convert inches to meters
    const bmi = weight * 0.453592 / (heightInMeters * heightInMeters); // Convert lbs to kg

    // BMR Calculation (Mifflin-St Jeor Equation)
    const weightInKg = weight * 0.453592;
    const heightInCm = height * 2.54;
    
    let bmr;
    if (formData.gender === 'male') {
      bmr = 88.362 + (13.397 * weightInKg) + (4.799 * heightInCm) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weightInKg) + (3.098 * heightInCm) - (4.330 * age);
    }

    // Activity multipliers
    const activityMultipliers: { [key: string]: number } = {
      'sedentary': 1.2,
      'light': 1.375,
      'moderate': 1.55,
      'very': 1.725,
      'extreme': 1.9
    };

    const tdee = bmr * activityMultipliers[formData.activityLevel];

    // Goal-based calorie adjustment
    let targetCalories = tdee;
    let macros = { protein: 25, carbs: 45, fats: 30 };
    let workoutDays = 3;
    
    switch (formData.goal) {
      case 'weight_loss':
        targetCalories = tdee - 500; // 1 lb per week
        macros = { protein: 30, carbs: 35, fats: 35 };
        workoutDays = 4;
        break;
      case 'muscle_gain':
        targetCalories = tdee + 300;
        macros = { protein: 35, carbs: 45, fats: 20 };
        workoutDays = 5;
        break;
      case 'strength':
        targetCalories = tdee + 200;
        macros = { protein: 30, carbs: 40, fats: 30 };
        workoutDays = 4;
        break;
      case 'endurance':
        targetCalories = tdee + 250;
        macros = { protein: 20, carbs: 55, fats: 25 };
        workoutDays = 5;
        break;
      default:
        workoutDays = 3;
    }

    // BMI Category
    let bmiCategory = '';
    let bmiColor = '';
    if (bmi < 18.5) {
      bmiCategory = 'Underweight';
      bmiColor = 'text-blue-600';
    } else if (bmi < 25) {
      bmiCategory = 'Normal';
      bmiColor = 'text-green-600';
    } else if (bmi < 30) {
      bmiCategory = 'Overweight';
      bmiColor = 'text-yellow-600';
    } else {
      bmiCategory = 'Obese';
      bmiColor = 'text-red-600';
    }

    setResults({
      bmi: bmi.toFixed(1),
      bmiCategory,
      bmiColor,
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      macros,
      workoutDays,
      proteinGrams: Math.round((macros.protein / 100) * targetCalories / 4),
      carbsGrams: Math.round((macros.carbs / 100) * targetCalories / 4),
      fatsGrams: Math.round((macros.fats / 100) * targetCalories / 9)
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="bg-gradient-primary bg-clip-text text-transparent">Free Fitness Calculator</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Get instant insights into your fitness metrics and see what a personalized plan could do for you
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="w-6 h-6 text-fitness-primary" />
              Personal Metrics
            </CardTitle>
            <CardDescription>
              Enter your details to get personalized fitness insights
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="calc-age">Age</Label>
                <Input
                  id="calc-age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={(e) => handleInputChange("age", e.target.value)}
                />
              </div>
              <div>
                <Label>Gender</Label>
                <RadioGroup 
                  value={formData.gender} 
                  onValueChange={(value) => handleInputChange("gender", value)}
                  className="flex flex-row gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="calc-male" />
                    <Label htmlFor="calc-male" className="text-sm">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="calc-female" />
                    <Label htmlFor="calc-female" className="text-sm">Female</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="calc-weight">Weight (lbs)</Label>
                <Input
                  id="calc-weight"
                  type="number"
                  placeholder="150"
                  value={formData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="calc-height">Height (inches)</Label>
                <Input
                  id="calc-height"
                  type="number"
                  placeholder="68"
                  value={formData.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label>Activity Level</Label>
              <Select value={formData.activityLevel} onValueChange={(value) => handleInputChange("activityLevel", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                  <SelectItem value="light">Lightly Active (1-3 days/week)</SelectItem>
                  <SelectItem value="moderate">Moderately Active (3-5 days/week)</SelectItem>
                  <SelectItem value="very">Very Active (6-7 days/week)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Primary Goal</Label>
              <Select value={formData.goal} onValueChange={(value) => handleInputChange("goal", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weight_loss">Weight Loss</SelectItem>
                  <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                  <SelectItem value="strength">Strength Building</SelectItem>
                  <SelectItem value="endurance">Endurance Improvement</SelectItem>
                  <SelectItem value="general">General Fitness</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              variant="fitness" 
              className="w-full" 
              onClick={calculateMetrics}
              disabled={!formData.age || !formData.weight || !formData.height || !formData.gender || !formData.activityLevel || !formData.goal}
            >
              <Zap className="w-4 h-4 mr-2" />
              Calculate My Metrics
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-glow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-6 h-6 text-fitness-secondary" />
              Your Fitness Profile
            </CardTitle>
            <CardDescription>
              {results ? "Based on your information" : "Fill out the form to see your personalized metrics"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {results ? (
              <div className="space-y-6">
                {/* BMI */}
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold mb-1">{results.bmi}</div>
                  <div className="text-sm text-muted-foreground">Body Mass Index</div>
                  <Badge variant="outline" className={`mt-2 ${results.bmiColor}`}>
                    {results.bmiCategory}
                  </Badge>
                </div>

                {/* Calories */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-fitness-primary/10 rounded-lg">
                    <div className="text-lg font-bold text-fitness-primary">{results.bmr}</div>
                    <div className="text-xs text-muted-foreground">Base Metabolic Rate</div>
                  </div>
                  <div className="text-center p-3 bg-fitness-secondary/10 rounded-lg">
                    <div className="text-lg font-bold text-fitness-secondary">{results.targetCalories}</div>
                    <div className="text-xs text-muted-foreground">Daily Calories</div>
                  </div>
                </div>

                {/* Macros */}
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Recommended Macros
                  </h4>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-fitness-primary">{results.proteinGrams}g</div>
                      <div className="text-xs text-muted-foreground">Protein ({results.macros.protein}%)</div>
                    </div>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-fitness-secondary">{results.carbsGrams}g</div>
                      <div className="text-xs text-muted-foreground">Carbs ({results.macros.carbs}%)</div>
                    </div>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-fitness-accent">{results.fatsGrams}g</div>
                      <div className="text-xs text-muted-foreground">Fats ({results.macros.fats}%)</div>
                    </div>
                  </div>
                </div>

                {/* Workout Recommendation */}
                <div className="p-4 bg-gradient-primary/10 rounded-lg">
                  <h4 className="font-semibold mb-2">Recommended Training</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Based on your goal, we recommend <strong>{results.workoutDays} workout days per week</strong>
                  </p>
                  <Button 
                    variant="hero" 
                    size="sm" 
                    className="w-full" 
                    type="button"
                    onClick={onStartEvolution}
                  >
                    Get My Complete AI Plan
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Complete the form to see your personalized fitness metrics</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FitnessCalculator;