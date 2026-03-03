import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Heart, Sparkles } from "lucide-react";

const CertificationCourses = () => {
  const courses = [
    {
      title: "Certified Personal Trainer",
      description: "Comprehensive program covering exercise science, program design, and client management",
      duration: "12 weeks",
      level: "Professional",
      icon: Award,
    },
    {
      title: "Sports Nutrition Specialist",
      description: "Master nutrition principles, meal planning, and dietary strategies for optimal performance",
      duration: "8 weeks",
      level: "Advanced",
      icon: BookOpen,
    },
  ];

  const yogaExercises = [
    {
      name: "Sun Salutation (Surya Namaskar)",
      benefits: "Full body warm-up, improves flexibility, energizes",
      difficulty: "Beginner",
    },
    {
      name: "Warrior Pose Series",
      benefits: "Builds strength, improves balance, increases stamina",
      difficulty: "Intermediate",
    },
    {
      name: "Tree Pose (Vrksasana)",
      benefits: "Enhances focus, strengthens legs, improves balance",
      difficulty: "Beginner",
    },
    {
      name: "Child's Pose (Balasana)",
      benefits: "Reduces stress, gentle stretch, calming",
      difficulty: "Beginner",
    },
    {
      name: "Downward Dog (Adho Mukha Svanasana)",
      benefits: "Strengthens arms, stretches hamstrings, energizes",
      difficulty: "Beginner",
    },
    {
      name: "Cobra Pose (Bhujangasana)",
      benefits: "Opens chest, strengthens spine, improves posture",
      difficulty: "Intermediate",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Professional Development
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Fitness Certification Courses
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Advance your career with industry-recognized certifications and master the art of wellness
          </p>
        </div>

        {/* Certification Courses */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow bg-card border-border">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{course.title}</h3>
                    <div className="flex gap-2 mb-3">
                      <Badge variant="outline">{course.duration}</Badge>
                      <Badge variant="secondary">{course.level}</Badge>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">{course.description}</p>
                <Button className="w-full">Enroll Now</Button>
              </Card>
            );
          })}
        </div>

        {/* Yoga Exercises Recommendation */}
        <div className="bg-card rounded-2xl p-8 border border-border">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Heart className="w-8 h-8 text-accent" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-foreground">Recommended Yoga Exercises</h3>
              <p className="text-muted-foreground">Perfect poses to enhance flexibility and mindfulness</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {yogaExercises.map((exercise, index) => (
              <div
                key={index}
                className="p-6 bg-muted/30 rounded-lg border border-border/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg font-semibold text-foreground">{exercise.name}</h4>
                  <Badge variant="outline" className="text-xs">
                    {exercise.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{exercise.benefits}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationCourses;
