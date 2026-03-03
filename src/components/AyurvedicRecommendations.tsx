import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Leaf, Sun, Moon, Sparkles } from "lucide-react";

type Dosha = "vata" | "pitta" | "kapha" | null;

type Recipe = {
  name: string;
  ingredients: string[];
  instructions: string;
};

type YogaExercise = {
  name: string;
  benefit: string;
  duration: string;
};

const AyurvedicRecommendations = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Dosha>(null);
  const [showQuiz, setShowQuiz] = useState(false);

  const doshas = [
    {
      name: "Vata",
      element: "Air & Space",
      icon: Sparkles,
      characteristics: ["Creative", "Energetic", "Quick-thinking", "Flexible"],
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      name: "Pitta",
      element: "Fire & Water",
      icon: Sun,
      characteristics: ["Focused", "Ambitious", "Organized", "Athletic"],
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      name: "Kapha",
      element: "Earth & Water",
      icon: Moon,
      characteristics: ["Calm", "Stable", "Nurturing", "Strong"],
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
  ];

  const questions = [
    {
      question: "What best describes your body frame?",
      options: [
        { text: "Thin, light, difficulty gaining weight", dosha: "vata" },
        { text: "Medium build, athletic, moderate weight", dosha: "pitta" },
        { text: "Larger frame, solid, tendency to gain weight", dosha: "kapha" },
      ],
    },
    {
      question: "How would you describe your energy levels?",
      options: [
        { text: "Variable, bursts of energy followed by fatigue", dosha: "vata" },
        { text: "Consistent, strong, intense", dosha: "pitta" },
        { text: "Steady, enduring, but slow to start", dosha: "kapha" },
      ],
    },
    {
      question: "What's your typical sleep pattern?",
      options: [
        { text: "Light sleeper, easily disturbed", dosha: "vata" },
        { text: "Moderate sleep, wake refreshed", dosha: "pitta" },
        { text: "Deep, long sleeper, hard to wake", dosha: "kapha" },
      ],
    },
    {
      question: "How do you handle stress?",
      options: [
        { text: "Feel anxious, worried, scattered", dosha: "vata" },
        { text: "Become irritable, frustrated, critical", dosha: "pitta" },
        { text: "Withdraw, become lethargic, depressed", dosha: "kapha" },
      ],
    },
    {
      question: "What's your natural temperature preference?",
      options: [
        { text: "Always cold, prefer warmth", dosha: "vata" },
        { text: "Run hot, prefer cool environments", dosha: "pitta" },
        { text: "Moderate temperature, dislike cold & damp", dosha: "kapha" },
      ],
    },
  ];

  const recommendations = {
    vata: {
      lifestyle: [
        "Maintain regular daily routines",
        "Keep warm and avoid cold, windy weather",
        "Practice grounding activities like yoga and meditation",
        "Get adequate rest and avoid overstimulation",
      ],
      rituals: [
        "Wake at consistent times",
        "Self-massage with warm sesame oil",
        "Eat warm, cooked, nourishing meals",
        "Evening meditation before bed",
      ],
      diet: "Warm, moist, grounding foods. Favor sweet, sour, and salty tastes. Avoid raw, cold, and dry foods.",
      recipes: [
        {
          name: "Warming Oatmeal Bowl",
          ingredients: ["Oats", "Almond milk", "Cinnamon", "Dates", "Ghee", "Almonds"],
          instructions: "Cook oats with warm almond milk. Add cinnamon, chopped dates, a spoonful of ghee, and topped with soaked almonds. Serve warm."
        },
        {
          name: "Kitchari (Mung Dal Rice)",
          ingredients: ["Basmati rice", "Split mung dal", "Ghee", "Cumin", "Turmeric", "Vegetables"],
          instructions: "Sauté cumin in ghee, add rice and dal. Cook with turmeric and seasonal vegetables until soft. Season with salt."
        },
        {
          name: "Sweet Potato Soup",
          ingredients: ["Sweet potato", "Ginger", "Coconut milk", "Cumin", "Coriander"],
          instructions: "Roast sweet potatoes, blend with coconut milk, ginger, and spices. Heat and serve with fresh herbs."
        }
      ],
      yogaExercises: [
        { name: "Mountain Pose (Tadasana)", benefit: "Grounding and stability", duration: "2-3 minutes" },
        { name: "Warrior II (Virabhadrasana II)", benefit: "Builds strength and confidence", duration: "1 minute each side" },
        { name: "Tree Pose (Vrksasana)", benefit: "Balance and focus", duration: "1 minute each side" },
        { name: "Child's Pose (Balasana)", benefit: "Calming and restorative", duration: "3-5 minutes" },
        { name: "Seated Forward Bend", benefit: "Grounding and calming", duration: "2-3 minutes" }
      ],
      weightLoss: [
        "Eat warm, cooked meals at regular times",
        "Include healthy fats like ghee and avocado",
        "Practice gentle, grounding exercises like yoga and walking",
        "Avoid skipping meals as it increases anxiety",
        "Stay hydrated with warm water throughout the day",
        "Get 7-8 hours of quality sleep"
      ]
    },
    pitta: {
      lifestyle: [
        "Stay cool and avoid excessive heat",
        "Balance work with leisure and relaxation",
        "Practice moderate, cooling exercises",
        "Cultivate patience and compassion",
      ],
      rituals: [
        "Morning meditation in cool space",
        "Cooling coconut oil massage",
        "Eat at regular times without rushing",
        "Evening nature walks",
      ],
      diet: "Cool, refreshing foods. Favor sweet, bitter, and astringent tastes. Avoid spicy, salty, and fried foods.",
      recipes: [
        {
          name: "Cooling Cucumber Raita",
          ingredients: ["Cucumber", "Plain yogurt", "Mint", "Coriander", "Cumin powder"],
          instructions: "Grate cucumber, mix with yogurt, fresh mint, coriander, and a pinch of cumin. Chill before serving."
        },
        {
          name: "Coconut Rice with Vegetables",
          ingredients: ["Basmati rice", "Coconut milk", "Green beans", "Carrots", "Curry leaves"],
          instructions: "Cook rice in coconut milk. Stir-fry vegetables with curry leaves and mix into the rice. Serve at room temperature."
        },
        {
          name: "Refreshing Melon Salad",
          ingredients: ["Watermelon", "Cucumber", "Mint", "Lime", "Coconut water"],
          instructions: "Dice watermelon and cucumber. Toss with fresh mint, lime juice, and a splash of coconut water."
        }
      ],
      yogaExercises: [
        { name: "Moon Salutation (Chandra Namaskar)", benefit: "Cooling and calming", duration: "5-10 minutes" },
        { name: "Fish Pose (Matsyasana)", benefit: "Opens chest, reduces tension", duration: "1-2 minutes" },
        { name: "Legs Up the Wall", benefit: "Calms nervous system", duration: "5-10 minutes" },
        { name: "Cobra Pose (Bhujangasana)", benefit: "Gentle backbend, cooling", duration: "1 minute" },
        { name: "Corpse Pose (Shavasana)", benefit: "Deep relaxation", duration: "10-15 minutes" }
      ],
      weightLoss: [
        "Practice moderate intensity exercises, avoid overheating",
        "Eat cooling foods like cucumbers, melons, and leafy greens",
        "Avoid spicy, fried, and oily foods",
        "Practice mindful eating without rushing",
        "Include bitter and astringent tastes in meals",
        "Stay hydrated with room temperature or cool water"
      ]
    },
    kapha: {
      lifestyle: [
        "Stay active with regular vigorous exercise",
        "Seek variety and new experiences",
        "Keep environment warm and dry",
        "Challenge yourself mentally and physically",
      ],
      rituals: [
        "Wake early (before 6 AM)",
        "Dry brushing before shower",
        "Light breakfast or skip it",
        "Evening stimulating activities",
      ],
      diet: "Light, warm, spicy foods. Favor pungent, bitter, and astringent tastes. Avoid heavy, oily, and sweet foods.",
      recipes: [
        {
          name: "Spicy Lentil Soup",
          ingredients: ["Red lentils", "Ginger", "Garlic", "Cayenne", "Turmeric", "Spinach"],
          instructions: "Sauté ginger, garlic, and spices. Add lentils and water, cook until soft. Stir in fresh spinach before serving."
        },
        {
          name: "Quinoa Vegetable Stir-Fry",
          ingredients: ["Quinoa", "Broccoli", "Bell peppers", "Ginger", "Black pepper", "Mustard seeds"],
          instructions: "Cook quinoa. Stir-fry vegetables with ginger, mustard seeds, and black pepper. Mix with quinoa and serve hot."
        },
        {
          name: "Ginger Turmeric Tea",
          ingredients: ["Fresh ginger", "Turmeric", "Black pepper", "Lemon", "Honey"],
          instructions: "Boil water with sliced ginger and turmeric. Strain, add a pinch of black pepper, lemon juice, and a touch of honey."
        }
      ],
      yogaExercises: [
        { name: "Sun Salutation (Surya Namaskar)", benefit: "Energizing and metabolism boost", duration: "10-15 minutes" },
        { name: "Warrior I (Virabhadrasana I)", benefit: "Builds heat and strength", duration: "1 minute each side" },
        { name: "Plank Pose", benefit: "Core strength and energy", duration: "30-60 seconds" },
        { name: "Bow Pose (Dhanurasana)", benefit: "Stimulates metabolism", duration: "30 seconds, 2-3 times" },
        { name: "Camel Pose (Ustrasana)", benefit: "Opens chest, energizing", duration: "1 minute" }
      ],
      weightLoss: [
        "Practice vigorous, energizing exercises daily",
        "Eat light, warm, and spicy foods",
        "Avoid heavy, oily, sweet, and cold foods",
        "Consider intermittent fasting or lighter breakfast",
        "Include bitter and pungent tastes to stimulate digestion",
        "Stay active throughout the day, avoid sedentary habits"
      ]
    },
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateDosha(newAnswers);
    }
  };

  const calculateDosha = (finalAnswers: string[]) => {
    const counts = { vata: 0, pitta: 0, kapha: 0 };
    finalAnswers.forEach((answer) => {
      counts[answer as keyof typeof counts]++;
    });

    const dominant = Object.keys(counts).reduce((a, b) =>
      counts[a as keyof typeof counts] > counts[b as keyof typeof counts] ? a : b
    ) as Dosha;

    setResult(dominant);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
    setShowQuiz(false);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Leaf className="w-4 h-4 mr-2" />
            Ancient Wisdom
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Ayurvedic Recommendations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover your unique mind-body constitution and receive personalized wellness guidance
          </p>
        </div>

        {!showQuiz && !result && (
          <>
            {/* Dosha Overview */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {doshas.map((dosha, index) => {
                const Icon = dosha.icon;
                return (
                  <Card key={index} className={`p-8 ${dosha.bgColor} border-border`}>
                    <div className="text-center">
                      <div className={`inline-flex p-4 ${dosha.bgColor} rounded-full mb-4`}>
                        <Icon className={`w-10 h-10 ${dosha.color}`} />
                      </div>
                      <h3 className={`text-2xl font-bold mb-2 ${dosha.color}`}>{dosha.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{dosha.element}</p>
                      <div className="space-y-2">
                        {dosha.characteristics.map((char, i) => (
                          <Badge key={i} variant="outline" className="mr-2">
                            {char}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="text-center">
              <Button size="lg" onClick={() => setShowQuiz(true)}>
                <Leaf className="w-5 h-5 mr-2" />
                Discover Your Dosha
              </Button>
            </div>
          </>
        )}

        {/* Quiz Section */}
        {showQuiz && !result && (
          <Card className="max-w-2xl mx-auto p-8">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 w-8 rounded-full ${
                        i <= currentQuestion ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {questions[currentQuestion].question}
              </h3>
            </div>

            <RadioGroup onValueChange={handleAnswer}>
              <div className="space-y-4">
                {questions[currentQuestion].options.map((option, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                    onClick={() => handleAnswer(option.dosha)}
                  >
                    <RadioGroupItem value={option.dosha} id={`option-${i}`} />
                    <Label htmlFor={`option-${i}`} className="cursor-pointer flex-1">
                      {option.text}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </Card>
        )}

        {/* Results Section */}
        {result && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 mb-8 text-center">
              <h3 className="text-3xl font-bold text-foreground mb-4">
                Your Dominant Dosha: <span className="text-primary capitalize">{result}</span>
              </h3>
              <p className="text-muted-foreground">
                Based on your responses, here are personalized recommendations for your wellness journey
              </p>
            </Card>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <Card className="p-8">
                <h4 className="text-2xl font-bold text-foreground mb-4">Lifestyle Recommendations</h4>
                <ul className="space-y-3">
                  {recommendations[result].lifestyle.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Leaf className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-8">
                <h4 className="text-2xl font-bold text-foreground mb-4">Daily Rituals</h4>
                <ul className="space-y-3">
                  {recommendations[result].rituals.map((ritual, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Sun className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{ritual}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card className="p-8 bg-primary/5 border-primary/20">
              <h4 className="text-2xl font-bold text-foreground mb-4">Dietary Guidelines</h4>
              <p className="text-muted-foreground">{recommendations[result].diet}</p>
            </Card>

            <Card className="p-8 mt-8">
              <h4 className="text-2xl font-bold text-foreground mb-6">Ayurvedic Recipes & Meal Plans</h4>
              <div className="grid md:grid-cols-3 gap-6">
                {recommendations[result].recipes.map((recipe, i) => (
                  <div key={i} className="p-4 rounded-lg bg-muted/50 border border-border">
                    <h5 className="text-lg font-semibold text-foreground mb-3">{recipe.name}</h5>
                    <div className="mb-3">
                      <p className="text-sm font-medium text-muted-foreground mb-1">Ingredients:</p>
                      <p className="text-sm text-muted-foreground">{recipe.ingredients.join(", ")}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Instructions:</p>
                      <p className="text-sm text-muted-foreground">{recipe.instructions}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 mt-8">
              <h4 className="text-2xl font-bold text-foreground mb-6">Recommended Yoga Exercises</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {recommendations[result].yogaExercises.map((exercise, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border">
                    <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h5 className="font-semibold text-foreground mb-1">{exercise.name}</h5>
                      <p className="text-sm text-muted-foreground mb-1">{exercise.benefit}</p>
                      <p className="text-xs text-muted-foreground">Duration: {exercise.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 mt-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <h4 className="text-2xl font-bold text-foreground mb-4">Weight Management Tips</h4>
              <ul className="space-y-3">
                {recommendations[result].weightLoss.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Sun className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <div className="text-center mt-8">
              <Button variant="outline" onClick={resetQuiz}>
                Take Quiz Again
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AyurvedicRecommendations;
