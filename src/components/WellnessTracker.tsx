import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Calendar, Dumbbell, Utensils, Heart, Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { StreakDisplay } from "./StreakDisplay";

type YogaLog = {
  id: string;
  practice_date: string;
  exercises: any;
  duration_minutes: number;
  notes: string | null;
};

type MealLog = {
  id: string;
  meal_date: string;
  meal_type: string;
  meal_name: string;
  ingredients: string[];
  dosha_aligned: boolean;
  notes: string | null;
};

type WellnessHabit = {
  id: string;
  habit_date: string;
  habit_type: string;
  completed: boolean;
  notes: string | null;
};

const commonHabits = [
  "Morning meditation",
  "Drink 8 glasses of water",
  "Oil massage",
  "Adequate sleep (7-8 hours)",
  "Mindful eating",
  "Gratitude practice",
];

export const WellnessTracker = () => {
  // Using a guest user ID since authentication is disabled
  const GUEST_USER_ID = "00000000-0000-0000-0000-000000000000";
  const [yogaLogs, setYogaLogs] = useState<YogaLog[]>([]);
  const [mealLogs, setMealLogs] = useState<MealLog[]>([]);
  const [wellnessHabits, setWellnessHabits] = useState<WellnessHabit[]>([]);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: yoga } = await supabase
      .from("yoga_logs")
      .select("*")
      .order("practice_date", { ascending: false })
      .limit(10);

    const { data: meals } = await supabase
      .from("meal_logs")
      .select("*")
      .order("meal_date", { ascending: false })
      .limit(20);

    const { data: habits } = await supabase
      .from("wellness_habits")
      .select("*")
      .gte("habit_date", format(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), "yyyy-MM-dd"))
      .order("habit_date", { ascending: false });

    if (yoga) setYogaLogs(yoga as any);
    if (meals) setMealLogs(meals as any);
    if (habits) setWellnessHabits(habits as any);
  };

  const updateStreak = async () => {
    // Streak tracking disabled without authentication
  };

  const addYogaLog = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const exercises = formData.get("exercises") as string;
    const duration = parseInt(formData.get("duration") as string);
    const notes = formData.get("notes") as string;

    const exerciseArray = exercises.split(",").map((ex) => ({
      name: ex.trim(),
      duration: "As practiced",
    }));

    const { error } = await supabase.from("yoga_logs").insert({
      user_id: GUEST_USER_ID,
      practice_date: selectedDate,
      exercises: exerciseArray,
      duration_minutes: duration,
      notes: notes || null,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Yoga practice logged!" });
      loadData();
      e.currentTarget.reset();
    }
  };

  const [mealType, setMealType] = useState("breakfast");
  const [doshaAligned, setDoshaAligned] = useState(true);

  const addMealLog = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const mealName = formData.get("meal_name") as string;
    const ingredients = (formData.get("ingredients") as string).split(",").map((i) => i.trim());
    const notes = formData.get("notes") as string;

    const { error } = await supabase.from("meal_logs").insert({
      user_id: GUEST_USER_ID,
      meal_date: selectedDate,
      meal_type: mealType,
      meal_name: mealName,
      ingredients,
      dosha_aligned: doshaAligned,
      notes: notes || null,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Meal logged!" });
      loadData();
      e.currentTarget.reset();
    }
  };

  const toggleHabit = async (habitType: string) => {
    const existing = wellnessHabits.find(
      (h) => h.habit_date === selectedDate && h.habit_type === habitType
    );

    if (existing) {
      const { error } = await supabase
        .from("wellness_habits")
        .update({ completed: !existing.completed })
        .eq("id", existing.id);

      if (!error) {
        loadData();
        toast({ title: "Updated", description: "Habit status updated!" });
      }
    } else {
      const { error } = await supabase.from("wellness_habits").insert({
        user_id: GUEST_USER_ID,
        habit_date: selectedDate,
        habit_type: habitType,
        completed: true,
      });

      if (!error) {
        loadData();
        updateStreak();
        toast({ title: "Success", description: "Habit tracked!" });
      }
    }
  };

  const deleteLog = async (table: "yoga_logs" | "meal_logs" | "wellness_habits", id: string) => {
    const { error } = await supabase.from(table).delete().eq("id", id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Deleted", description: "Entry removed successfully!" });
      loadData();
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-16">
          <div>
            <Badge variant="secondary" className="mb-4">
              <Heart className="w-4 h-4 mr-2" />
              Your Wellness Journey
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Progress Tracker
            </h2>
            <p className="text-xl text-muted-foreground">
              Log your daily yoga practice, meals, and wellness habits
            </p>
          </div>
        </div>

        <StreakDisplay userId={null} />

        <div className="mb-8 mt-8">
          <Label>Select Date</Label>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="max-w-xs"
          />
        </div>

        <Tabs defaultValue="yoga" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="yoga">
              <Dumbbell className="w-4 h-4 mr-2" />
              Yoga Practice
            </TabsTrigger>
            <TabsTrigger value="meals">
              <Utensils className="w-4 h-4 mr-2" />
              Meals
            </TabsTrigger>
            <TabsTrigger value="habits">
              <Calendar className="w-4 h-4 mr-2" />
              Daily Habits
            </TabsTrigger>
          </TabsList>

          <TabsContent value="yoga" className="space-y-6">
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Log Yoga Practice
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Log Yoga Practice</DialogTitle>
                </DialogHeader>
                <form onSubmit={addYogaLog} className="space-y-4">
                  <div>
                    <Label>Exercises (comma-separated)</Label>
                    <Input name="exercises" placeholder="Mountain Pose, Warrior II, Tree Pose" required />
                  </div>
                  <div>
                    <Label>Duration (minutes)</Label>
                    <Input name="duration" type="number" min="1" required />
                  </div>
                  <div>
                    <Label>Notes</Label>
                    <Textarea name="notes" placeholder="How did you feel?" />
                  </div>
                  <Button type="submit">Save Practice</Button>
                </form>
              </DialogContent>
            </Dialog>

            <div className="grid gap-4">
              {yogaLogs.map((log) => (
                <Card key={log.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">{format(new Date(log.practice_date), "MMMM d, yyyy")}</p>
                      <p className="text-lg font-semibold">{log.duration_minutes} minutes</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => deleteLog("yoga_logs", log.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {Array.isArray(log.exercises) && log.exercises.map((ex: any, i: number) => (
                      <Badge key={i} variant="secondary">{ex.name}</Badge>
                    ))}
                  </div>
                  {log.notes && <p className="text-sm text-muted-foreground italic">{log.notes}</p>}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="meals" className="space-y-6">
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Log Meal
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Log Meal</DialogTitle>
                </DialogHeader>
                <form onSubmit={addMealLog} className="space-y-4">
                  <div>
                    <Label>Meal Type</Label>
                    <select
                      className="w-full rounded-md border border-input bg-background px-3 py-2"
                      value={mealType}
                      onChange={(e) => setMealType(e.target.value)}
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>
                  <div>
                    <Label>Meal Name</Label>
                    <Input name="meal_name" placeholder="e.g., Kitchari Bowl" required />
                  </div>
                  <div>
                    <Label>Ingredients (comma-separated)</Label>
                    <Input name="ingredients" placeholder="Rice, Lentils, Vegetables" required />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      checked={doshaAligned}
                      onCheckedChange={(checked) => setDoshaAligned(!!checked)}
                      id="dosha_aligned" 
                    />
                    <Label htmlFor="dosha_aligned">Dosha-aligned meal</Label>
                  </div>
                  <div>
                    <Label>Notes</Label>
                    <Textarea name="notes" placeholder="Any observations?" />
                  </div>
                  <Button type="submit">Save Meal</Button>
                </form>
              </DialogContent>
            </Dialog>

            <div className="grid gap-4">
              {mealLogs.map((log) => (
                <Card key={log.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge>{log.meal_type}</Badge>
                        {log.dosha_aligned && <Badge variant="secondary">Dosha-Aligned</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{format(new Date(log.meal_date), "MMMM d, yyyy")}</p>
                      <h4 className="text-lg font-semibold">{log.meal_name}</h4>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => deleteLog("meal_logs", log.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Ingredients:</strong> {log.ingredients?.join(", ")}
                  </p>
                  {log.notes && <p className="text-sm text-muted-foreground italic mt-2">{log.notes}</p>}
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="habits" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Daily Wellness Habits</h3>
              <div className="space-y-3">
                {commonHabits.map((habit) => {
                  const habitLog = wellnessHabits.find(
                    (h) => h.habit_date === selectedDate && h.habit_type === habit
                  );
                  return (
                    <div key={habit} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                      <div className="flex items-center space-x-3">
                        <Checkbox
                          checked={habitLog?.completed || false}
                          onCheckedChange={() => toggleHabit(habit)}
                        />
                        <Label className="cursor-pointer">{habit}</Label>
                      </div>
                      {habitLog?.completed && <Badge variant="secondary">✓ Done</Badge>}
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Recent Habit History</h3>
              <div className="space-y-2">
                {wellnessHabits
                  .filter((h) => h.completed)
                  .slice(0, 10)
                  .map((habit) => (
                    <div key={habit.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium">{habit.habit_type}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(habit.habit_date), "MMMM d, yyyy")}
                        </p>
                      </div>
                      <Badge>Completed</Badge>
                    </div>
                  ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};
