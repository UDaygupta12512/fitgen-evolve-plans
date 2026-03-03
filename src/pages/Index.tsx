import { useState } from "react";
import Hero from "@/components/Hero";
import OnboardingFlow from "@/components/OnboardingFlow";
import GeneticAlgorithm from "@/components/GeneticAlgorithm";
import PlanDisplay from "@/components/PlanDisplay";
import { FitnessChatbot } from "@/components/FitnessChatbot";
import { WellnessTracker } from "@/components/WellnessTracker";
import { DailyWellnessTracker } from "@/components/DailyWellnessTracker";
import WorkoutPrograms from "@/components/WorkoutPrograms";
import AyurvedicRecommendations from "@/components/AyurvedicRecommendations";
import FitnessReport from "@/components/FitnessReport";
import { HealthDashboard } from "@/components/HealthDashboard";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [currentStep, setCurrentStep] = useState<'hero' | 'onboarding' | 'evolution' | 'plan' | 'tracker' | 'programs' | 'ayurveda' | 'report' | 'wellness' | 'health'>('hero');
  const [userData, setUserData] = useState<any>(null);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const handleOnboardingComplete = (data: any) => {
    setUserData(data);
    setCurrentStep('evolution');
  };

  const handlePlanGenerated = (plan: any) => {
    setGeneratedPlan(plan);
    setCurrentStep('plan');
  };

  const handleProvideFeedback = (feedback: any) => {
    console.log('User feedback:', feedback);
    // In a real app, this would be sent to the backend for plan adaptation
  };

  const startOnboarding = () => {
    console.log('[Index] Start Your Evolution clicked');
    setCurrentStep('onboarding');
  };
  
  const goBack = () => {
    console.log('[Index] goBack called, currentStep:', currentStep);
    if (currentStep === 'onboarding') {
      setCurrentStep('hero');
    } else if (currentStep === 'evolution') {
      setCurrentStep('onboarding');
    } else if (currentStep === 'plan') {
      setCurrentStep('evolution');
    } else if (currentStep === 'tracker' || currentStep === 'wellness' || currentStep === 'health') {
      setCurrentStep('hero');
    }
  };
  
  return (
    <>
      {currentStep === 'hero' && (
        <>
          <Hero onStartEvolution={startOnboarding} />
          {/* Navigation Buttons */}
          <div className="py-12 bg-gradient-to-b from-background to-muted/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-auto py-6 flex-col gap-2"
                  onClick={() => setCurrentStep('programs')}
                >
                  <span className="text-lg font-bold">Workout Programs</span>
                  <span className="text-sm text-muted-foreground">Pre-built fitness routines</span>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-auto py-6 flex-col gap-2"
                  onClick={() => setCurrentStep('ayurveda')}
                >
                  <span className="text-lg font-bold">Ayurvedic Wellness</span>
                  <span className="text-sm text-muted-foreground">Discover your dosha</span>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-auto py-6 flex-col gap-2"
                  onClick={() => setCurrentStep('wellness')}
                >
                  <span className="text-lg font-bold">Wellness Tracker</span>
                  <span className="text-sm text-muted-foreground">Track daily habits</span>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-auto py-6 flex-col gap-2"
                  onClick={() => setCurrentStep('health')}
                >
                  <span className="text-lg font-bold">Health Reports</span>
                  <span className="text-sm text-muted-foreground">Visual progress charts</span>
                </Button>
                {generatedPlan && (
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="h-auto py-6 flex-col gap-2"
                    onClick={() => setCurrentStep('report')}
                  >
                    <span className="text-lg font-bold">Fitness Report</span>
                    <span className="text-sm text-muted-foreground">View your progress</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
      
      {currentStep === 'onboarding' && (
        <OnboardingFlow onComplete={handleOnboardingComplete} onBack={goBack} />
      )}
      
      {currentStep === 'evolution' && (
        <GeneticAlgorithm 
          userData={userData} 
          onPlanGenerated={handlePlanGenerated}
          onBack={goBack}
        />
      )}
      
      {currentStep === 'plan' && (
        <PlanDisplay 
          plan={generatedPlan}
          userData={userData}
          onProvideFeedback={handleProvideFeedback}
          onBack={goBack}
        />
      )}

      {currentStep === 'tracker' && (
        <WellnessTracker />
      )}

      {currentStep === 'programs' && (
        <div className="min-h-screen">
          <div className="p-4">
            <Button variant="outline" onClick={() => setCurrentStep('hero')}>
              ← Back to Home
            </Button>
          </div>
          <WorkoutPrograms onSelectProgram={(program) => {
            console.log('Selected program:', program);
            setCurrentStep('hero');
          }} />
        </div>
      )}

      {currentStep === 'ayurveda' && (
        <div className="min-h-screen">
          <div className="p-4">
            <Button variant="outline" onClick={() => setCurrentStep('hero')}>
              ← Back to Home
            </Button>
          </div>
          <AyurvedicRecommendations />
        </div>
      )}

      {currentStep === 'report' && generatedPlan && userData && (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Button variant="outline" onClick={() => setCurrentStep('hero')}>
                ← Back to Home
              </Button>
            </div>
            <FitnessReport 
              userData={userData} 
              plan={generatedPlan} 
              completedWorkouts={[0, 1, 2]}
              achievements={[
                { id: 1, name: "First Step", description: "Complete your first workout", unlocked: true },
                { id: 2, name: "Week Warrior", description: "Complete 7 workouts", unlocked: false },
                { id: 3, name: "Consistency King", description: "5-day workout streak", unlocked: false },
              ]}
            />
          </div>
        </div>
      )}

      {currentStep === 'wellness' && (
        <div className="min-h-screen">
          <div className="p-4">
            <Button variant="outline" onClick={() => setCurrentStep('hero')}>
              ← Back to Home
            </Button>
          </div>
          <DailyWellnessTracker />
        </div>
      )}

      {currentStep === 'health' && (
        <div className="min-h-screen">
          <div className="p-4">
            <Button variant="outline" onClick={() => setCurrentStep('hero')}>
              ← Back to Home
            </Button>
          </div>
          <HealthDashboard />
        </div>
      )}
      
      <FitnessChatbot />
    </>
  );
};

export default Index;