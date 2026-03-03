import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Users, 
  Zap, 
  Target, 
  TrendingUp, 
  Shuffle, 
  Award,
  ArrowRight,
  X
} from "lucide-react";

interface HowItWorksProps {
  onClose?: () => void;
}

const HowItWorks = ({ onClose }: HowItWorksProps) => {
  const steps = [
    {
      icon: Users,
      title: "Population Creation",
      description: "Generate hundreds of diverse fitness plans as the initial population",
      details: "Our AI creates a diverse population of 200+ fitness plans with random combinations of exercises, schedules, and nutrition approaches."
    },
    {
      icon: Target,
      title: "Fitness Evaluation",
      description: "Each plan is scored based on your goals, constraints, and preferences",
      details: "Plans are evaluated on goal alignment (40%), constraint satisfaction (30%), plan balance (20%), and personal preferences (10%)."
    },
    {
      icon: Award,
      title: "Selection Process",
      description: "Top-performing plans are selected for the next generation",
      details: "Using tournament selection, the best plans compete and winners are chosen to create offspring for evolution."
    },
    {
      icon: Shuffle,
      title: "Crossover & Mutation",
      description: "Successful plans are combined and varied to create new solutions",
      details: "Plans exchange successful components through crossover, while mutations introduce beneficial variations and prevent stagnation."
    },
    {
      icon: TrendingUp,
      title: "Evolution Process",
      description: "Plans evolve over multiple generations to find optimal solutions",
      details: "Through 50+ generations, plans continuously improve, adapting to find the perfect balance for your unique requirements."
    },
    {
      icon: Zap,
      title: "Final Optimization",
      description: "The best-evolved plan is selected and refined for you",
      details: "The highest-scoring plan undergoes final optimization, ensuring it meets all your needs while being practical and effective."
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background/95 backdrop-blur-sm rounded-2xl shadow-glow max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b p-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Brain className="w-8 h-8 text-fitness-primary" />
              How Genetic Algorithm Works
            </h2>
            <p className="text-muted-foreground mt-2">
              Discover how AI evolves your perfect fitness plan through natural selection
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-6 h-6" />
          </Button>
        </div>

        <div className="p-6 space-y-8">
          {/* Introduction */}
          <Card className="bg-gradient-primary/10 border-fitness-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-6 h-6 text-fitness-primary" />
                Evolutionary Intelligence
              </CardTitle>
              <CardDescription className="text-lg">
                Our genetic algorithm mimics natural evolution to create the most effective fitness plan 
                tailored specifically for your body, goals, and lifestyle constraints.
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Process Steps */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center mb-8">The Evolution Process</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <Card key={index} className="relative group hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 relative">
                      <div className="bg-gradient-primary p-4 rounded-full w-16 h-16 flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <Badge 
                        variant="secondary" 
                        className="absolute -top-2 -right-2 bg-fitness-secondary text-white"
                      >
                        {index + 1}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.details}
                    </p>
                  </CardContent>
                  
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute -right-8 top-1/2 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-fitness-primary/50" />
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Key Benefits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6 text-fitness-accent" />
                Why Genetic Algorithms Excel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-fitness-primary/20 p-2 rounded-full mt-1">
                      <Target className="w-4 h-4 text-fitness-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Multi-Objective Optimization</h4>
                      <p className="text-sm text-muted-foreground">
                        Simultaneously optimizes for multiple goals like muscle gain, fat loss, and schedule constraints.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-fitness-secondary/20 p-2 rounded-full mt-1">
                      <Shuffle className="w-4 h-4 text-fitness-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Exploration & Exploitation</h4>
                      <p className="text-sm text-muted-foreground">
                        Balances trying new approaches with refining successful strategies.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-fitness-accent/20 p-2 rounded-full mt-1">
                      <TrendingUp className="w-4 h-4 text-fitness-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Continuous Improvement</h4>
                      <p className="text-sm text-muted-foreground">
                        Each generation builds upon the successes of the previous one.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-fitness-primary/20 p-2 rounded-full mt-1">
                      <Brain className="w-4 h-4 text-fitness-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Adaptive Intelligence</h4>
                      <p className="text-sm text-muted-foreground">
                        Learns from your feedback to create increasingly personalized plans.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center">
            <Button variant="hero" size="xl" onClick={onClose} className="group">
              <Zap className="w-6 h-6 mr-2 group-hover:animate-pulse" />
              Start Your Evolution Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;