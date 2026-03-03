import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Target, User, AlertTriangle, Dumbbell, Apple } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const OnboardingFlow = ({ onComplete, onBack }: { onComplete: (data: any) => void; onBack: () => void }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    // Personal Info
    name: "",
    age: "",
    weight: "",
    height: "",
    gender: "",
    activityLevel: "",
    
    // Goals
    primaryGoal: "",
    targetWeight: "",
    timeframe: "",
    
    // Preferences & Constraints
    allergies: [] as string[],
    dietaryRestrictions: [] as string[],
    preferredWorkouts: [] as string[],
    equipment: [] as string[],
    workoutDays: "",
    workoutDuration: "",
    
    // Medical
    injuries: "",
    medications: "",
    medicalConditions: [] as string[]
  });

  const steps = [
    {
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: User,
      fields: ["name", "age", "weight", "height", "gender", "activityLevel"]
    },
    {
      title: "Fitness Goals",
      description: "What do you want to achieve?",
      icon: Target,
      fields: ["primaryGoal", "targetWeight", "timeframe"]
    },
    {
      title: "Workout Preferences",
      description: "Your training style and equipment",
      icon: Dumbbell,
      fields: ["preferredWorkouts", "equipment", "workoutDays", "workoutDuration"]
    },
    {
      title: "Dietary Preferences",
      description: "Food preferences and restrictions",
      icon: Apple,
      fields: ["allergies", "dietaryRestrictions"]
    },
    {
      title: "Medical Information",
      description: "Important health considerations",
      icon: AlertTriangle,
      fields: ["injuries", "medications", "medicalConditions"]
    }
  ];

  const commonAllergies = ["Nuts", "Dairy", "Gluten", "Shellfish", "Eggs", "Soy"];
  const dietaryOptions = ["Vegetarian", "Vegan", "Keto", "Paleo", "Mediterranean", "Low Carb"];
  const workoutTypes = ["Strength Training", "Cardio", "HIIT", "Yoga", "Pilates", "CrossFit", "Swimming", "Running"];
  const equipmentOptions = ["Dumbbells", "Barbell", "Resistance Bands", "Pull-up Bar", "Kettlebells", "None (Bodyweight)"];
  const medicalConditions = ["Diabetes", "High Blood Pressure", "Heart Condition", "Joint Issues", "Back Problems"];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter((item: string) => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }));
  };

  const validateCurrentStep = (): boolean => {
    const currentFields = steps[currentStep].fields;
    
    // Step 0: Personal Information - all fields required
    if (currentStep === 0) {
      if (!formData.name.trim()) {
        toast({ title: "Name is required", variant: "destructive" });
        return false;
      }
      if (!formData.age || parseInt(formData.age) < 13 || parseInt(formData.age) > 120) {
        toast({ title: "Please enter a valid age (13-120)", variant: "destructive" });
        return false;
      }
      if (!formData.weight || parseInt(formData.weight) <= 0) {
        toast({ title: "Please enter a valid weight", variant: "destructive" });
        return false;
      }
      if (!formData.height || parseInt(formData.height) <= 0) {
        toast({ title: "Please enter a valid height", variant: "destructive" });
        return false;
      }
      if (!formData.gender) {
        toast({ title: "Please select your gender", variant: "destructive" });
        return false;
      }
      if (!formData.activityLevel) {
        toast({ title: "Please select your activity level", variant: "destructive" });
        return false;
      }
    }
    
    // Step 1: Fitness Goals - all fields required
    if (currentStep === 1) {
      if (!formData.primaryGoal) {
        toast({ title: "Please select your primary goal", variant: "destructive" });
        return false;
      }
      if ((formData.primaryGoal === "weight_loss" || formData.primaryGoal === "muscle_gain") && !formData.targetWeight) {
        toast({ title: "Please enter your target weight", variant: "destructive" });
        return false;
      }
      if (!formData.timeframe) {
        toast({ title: "Please select your timeline", variant: "destructive" });
        return false;
      }
    }
    
    // Step 2: Workout Preferences - at least one workout type and equipment
    if (currentStep === 2) {
      if (formData.preferredWorkouts.length === 0) {
        toast({ title: "Please select at least one workout type", variant: "destructive" });
        return false;
      }
      if (formData.equipment.length === 0) {
        toast({ title: "Please select available equipment", variant: "destructive" });
        return false;
      }
      if (!formData.workoutDays || parseInt(formData.workoutDays) < 1 || parseInt(formData.workoutDays) > 7) {
        toast({ title: "Please enter workout days (1-7)", variant: "destructive" });
        return false;
      }
      if (!formData.workoutDuration || parseInt(formData.workoutDuration) < 10) {
        toast({ title: "Please enter workout duration (at least 10 minutes)", variant: "destructive" });
        return false;
      }
    }
    
    // Step 3 and 4 are optional
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) {
      return;
    }
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;
  const currentStepData = steps[currentStep];
  const StepIcon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur-sm shadow-glow">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-primary p-3 rounded-full">
              <StepIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">{currentStepData.title}</CardTitle>
          <CardDescription className="text-lg">{currentStepData.description}</CardDescription>
          <Progress value={progress} className="mt-4" />
          <div className="text-sm text-muted-foreground mt-2">
            Step {currentStep + 1} of {steps.length}
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 0: Personal Information */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange("age", e.target.value)}
                    placeholder="25"
                  />
                </div>
                <div>
                  <Label>Gender</Label>
                  <RadioGroup value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="other" id="other" />
                      <Label htmlFor="other">Other</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange("weight", e.target.value)}
                    placeholder="150"
                  />
                </div>
                <div>
                  <Label htmlFor="height">Height (inches)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => handleInputChange("height", e.target.value)}
                    placeholder="68"
                  />
                </div>
              </div>

              <div>
                <Label>Current Activity Level</Label>
                <RadioGroup value={formData.activityLevel} onValueChange={(value) => handleInputChange("activityLevel", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sedentary" id="sedentary" />
                    <Label htmlFor="sedentary">Sedentary (little to no exercise)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light">Lightly Active (1-3 days/week)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="moderate" id="moderate" />
                    <Label htmlFor="moderate">Moderately Active (3-5 days/week)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="very" id="very" />
                    <Label htmlFor="very">Very Active (6-7 days/week)</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 1: Fitness Goals */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label>Primary Goal</Label>
                <RadioGroup value={formData.primaryGoal} onValueChange={(value) => handleInputChange("primaryGoal", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="weight_loss" id="weight_loss" />
                    <Label htmlFor="weight_loss">Weight Loss</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="muscle_gain" id="muscle_gain" />
                    <Label htmlFor="muscle_gain">Muscle Gain</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="strength" id="strength" />
                    <Label htmlFor="strength">Strength Building</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="endurance" id="endurance" />
                    <Label htmlFor="endurance">Endurance Improvement</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="general" id="general" />
                    <Label htmlFor="general">General Fitness</Label>
                  </div>
                </RadioGroup>
              </div>

              {(formData.primaryGoal === "weight_loss" || formData.primaryGoal === "muscle_gain") && (
                <div>
                  <Label htmlFor="targetWeight">Target Weight (lbs)</Label>
                  <Input
                    id="targetWeight"
                    type="number"
                    value={formData.targetWeight}
                    onChange={(e) => handleInputChange("targetWeight", e.target.value)}
                    placeholder="140"
                  />
                </div>
              )}

              <div>
                <Label>Timeline</Label>
                <RadioGroup value={formData.timeframe} onValueChange={(value) => handleInputChange("timeframe", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1month" id="1month" />
                    <Label htmlFor="1month">1 Month</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3months" id="3months" />
                    <Label htmlFor="3months">3 Months</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="6months" id="6months" />
                    <Label htmlFor="6months">6 Months</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1year" id="1year" />
                    <Label htmlFor="1year">1 Year</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 2: Workout Preferences */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label>Preferred Workout Types (select all that apply)</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {workoutTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.preferredWorkouts.includes(type)}
                        onCheckedChange={() => handleArrayToggle("preferredWorkouts", type)}
                      />
                      <Label htmlFor={type} className="text-sm">{type}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Available Equipment</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {equipmentOptions.map((equipment) => (
                    <div key={equipment} className="flex items-center space-x-2">
                      <Checkbox
                        id={equipment}
                        checked={formData.equipment.includes(equipment)}
                        onCheckedChange={() => handleArrayToggle("equipment", equipment)}
                      />
                      <Label htmlFor={equipment} className="text-sm">{equipment}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="workoutDays">Workout Days per Week</Label>
                  <Input
                    id="workoutDays"
                    type="number"
                    min="1"
                    max="7"
                    value={formData.workoutDays}
                    onChange={(e) => handleInputChange("workoutDays", e.target.value)}
                    placeholder="3"
                  />
                </div>
                <div>
                  <Label htmlFor="workoutDuration">Workout Duration (minutes)</Label>
                  <Input
                    id="workoutDuration"
                    type="number"
                    value={formData.workoutDuration}
                    onChange={(e) => handleInputChange("workoutDuration", e.target.value)}
                    placeholder="45"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Dietary Preferences */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label>Food Allergies</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {commonAllergies.map((allergy) => (
                    <div key={allergy} className="flex items-center space-x-2">
                      <Checkbox
                        id={allergy}
                        checked={formData.allergies.includes(allergy)}
                        onCheckedChange={() => handleArrayToggle("allergies", allergy)}
                      />
                      <Label htmlFor={allergy} className="text-sm">{allergy}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Dietary Preferences</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {dietaryOptions.map((diet) => (
                    <div key={diet} className="flex items-center space-x-2">
                      <Checkbox
                        id={diet}
                        checked={formData.dietaryRestrictions.includes(diet)}
                        onCheckedChange={() => handleArrayToggle("dietaryRestrictions", diet)}
                      />
                      <Label htmlFor={diet} className="text-sm">{diet}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Medical Information */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <Label>Medical Conditions</Label>
                <div className="grid grid-cols-1 gap-2 mt-2">
                  {medicalConditions.map((condition) => (
                    <div key={condition} className="flex items-center space-x-2">
                      <Checkbox
                        id={condition}
                        checked={formData.medicalConditions.includes(condition)}
                        onCheckedChange={() => handleArrayToggle("medicalConditions", condition)}
                      />
                      <Label htmlFor={condition} className="text-sm">{condition}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="injuries">Current Injuries or Physical Limitations</Label>
                <Textarea
                  id="injuries"
                  value={formData.injuries}
                  onChange={(e) => handleInputChange("injuries", e.target.value)}
                  placeholder="Describe any injuries or limitations..."
                />
              </div>

              <div>
                <Label htmlFor="medications">Current Medications</Label>
                <Textarea
                  id="medications"
                  value={formData.medications}
                  onChange={(e) => handleInputChange("medications", e.target.value)}
                  placeholder="List any medications you're taking..."
                />
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-between items-center">
          <div className="flex gap-2">
            {currentStep === 0 ? (
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index <= currentStep ? "bg-fitness-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <Button
            type="button"
            variant="fitness"
            onClick={nextStep}
          >
            {currentStep === steps.length - 1 ? "Generate Plan" : "Next"}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default OnboardingFlow;