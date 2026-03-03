import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Brain, Target, Zap } from "lucide-react";
import heroImage from "@/assets/fitness-hero.jpg";
import HowItWorks from "./HowItWorks";
import FeatureShowcase from "./FeatureShowcase";
import FitnessCalculator from "./FitnessCalculator";
import InteractiveFeaturesSection from "./InteractiveFeaturesSection";
import CertificationCourses from "./CertificationCourses";
import WellnessBlog from "./WellnessBlog";
import AyurvedicRecommendations from "./AyurvedicRecommendations";

const Hero = ({ onStartEvolution }: { onStartEvolution?: () => void }) => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        {/* Enhanced Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-fitness-primary/15 to-fitness-secondary/15 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-l from-fitness-accent/10 to-fitness-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-gradient-to-br from-fitness-secondary/15 to-fitness-accent/15 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-10 right-1/4 w-60 h-60 bg-gradient-to-bl from-fitness-primary/8 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-slide-up">
            <Badge variant="secondary" className="mb-6 bg-white/20 text-foreground border-white/30">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered Fitness Evolution
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Personalized{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Fitness Plans
              </span>
              <br />
              Evolved by AI
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Harness the power of Genetic Algorithms to create perfectly tailored workout and diet plans 
              that evolve with your progress, preferences, and goals.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button variant="hero" size="xl" className="group" type="button" onClick={onStartEvolution}>
                <Target className="w-6 h-6 mr-2 group-hover:animate-pulse" />
                Start Your Evolution
              </Button>
              <Button 
                variant="outline" 
                size="xl" 
                className="bg-white/10 border-white/30 text-foreground hover:bg-white/20"
                onClick={() => setShowHowItWorks(true)}
              >
                <Activity className="w-6 h-6 mr-2" />
                How It Works
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Brain className="w-12 h-12 text-fitness-primary mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-foreground mb-2">AI Optimization</h3>
                <p className="text-muted-foreground">Genetic algorithms evolve your perfect plan through thousands of iterations</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Zap className="w-12 h-12 text-fitness-secondary mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Adaptive Learning</h3>
                <p className="text-muted-foreground">Plans adapt in real-time based on your feedback and progress data</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                <Target className="w-12 h-12 text-fitness-accent mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Goal Focused</h3>
                <p className="text-muted-foreground">Every aspect optimized for your specific fitness and health objectives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <div className="bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeatureShowcase onStartEvolution={onStartEvolution} />
        </div>
      </div>

      {/* Fitness Calculator */}
      <div className="bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FitnessCalculator onStartEvolution={onStartEvolution} />
        </div>
      </div>

      {/* Interactive Features */}
      <InteractiveFeaturesSection />

      {/* Certification Courses */}
      <CertificationCourses />

      {/* Ayurvedic Recommendations */}
      <AyurvedicRecommendations />

      {/* Wellness Blog */}
      <WellnessBlog />
      
      {showHowItWorks && (
        <HowItWorks onClose={() => setShowHowItWorks(false)} />
      )}
    </div>
  );
};

export default Hero;