import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Trophy, Star, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement_type: string;
  requirement_value: number;
}

interface UserAchievement {
  id: string;
  achievement_id: string;
  earned_at: string;
  achievements: Achievement;
}

interface StreakData {
  current_streak: number;
  longest_streak: number;
  total_days_active: number;
}

export const StreakDisplay = ({ userId }: { userId: string | null }) => {
  const [streakData, setStreakData] = useState<StreakData>({
    current_streak: 0,
    longest_streak: 0,
    total_days_active: 0,
  });
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [earnedAchievements, setEarnedAchievements] = useState<UserAchievement[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (!userId) return;
    fetchStreakData();
    fetchAchievements();
    fetchEarnedAchievements();
  }, [userId]);

  const fetchStreakData = async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from("user_streaks")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("Error fetching streak:", error);
      return;
    }

    if (data) {
      setStreakData(data);
    }
  };

  const fetchAchievements = async () => {
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .order("requirement_value", { ascending: true });

    if (!error && data) {
      setAchievements(data);
    }
  };

  const fetchEarnedAchievements = async () => {
    if (!userId) return;
    const { data, error } = await supabase
      .from("user_achievements")
      .select("*, achievements(*)")
      .eq("user_id", userId);

    if (!error && data) {
      setEarnedAchievements(data as UserAchievement[]);
    }
  };

  const checkAndAwardAchievements = async () => {
    if (!userId) return;
    const earnedIds = new Set(earnedAchievements.map((ea) => ea.achievement_id));

    for (const achievement of achievements) {
      if (earnedIds.has(achievement.id)) continue;

      let shouldAward = false;

      if (achievement.requirement_type === "streak") {
        shouldAward = streakData.current_streak >= achievement.requirement_value;
      } else if (achievement.requirement_type === "total_days") {
        shouldAward = streakData.total_days_active >= achievement.requirement_value;
      }

      if (shouldAward) {
        const { error } = await supabase.from("user_achievements").insert({
          user_id: userId,
          achievement_id: achievement.id,
        });

        if (!error) {
          toast({
            title: "🎉 Achievement Unlocked!",
            description: `${achievement.icon} ${achievement.name}: ${achievement.description}`,
          });
          fetchEarnedAchievements();
        }
      }
    }
  };

  useEffect(() => {
    if (achievements.length > 0 && streakData.total_days_active > 0) {
      checkAndAwardAchievements();
    }
  }, [streakData, achievements, earnedAchievements]);

  return (
    <div className="space-y-6">
      {/* Streak Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Flame className="w-8 h-8 text-orange-500" />
            <div>
              <p className="text-sm text-muted-foreground">Current Streak</p>
              <p className="text-3xl font-bold text-foreground">{streakData.current_streak}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Keep it going!</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 border-yellow-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <div>
              <p className="text-sm text-muted-foreground">Longest Streak</p>
              <p className="text-3xl font-bold text-foreground">{streakData.longest_streak}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Your best record</p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <div className="flex items-center gap-3 mb-2">
            <Star className="w-8 h-8 text-blue-500" />
            <div>
              <p className="text-sm text-muted-foreground">Total Days</p>
              <p className="text-3xl font-bold text-foreground">{streakData.total_days_active}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Days of wellness</p>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Achievements</h3>
          <Badge variant="secondary">{earnedAchievements.length}/{achievements.length}</Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement) => {
            const earned = earnedAchievements.some((ea) => ea.achievement_id === achievement.id);
            return (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  earned
                    ? "bg-primary/10 border-primary/30"
                    : "bg-muted/30 border-muted opacity-50"
                }`}
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <p className="font-semibold text-sm text-foreground">{achievement.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
                {earned && (
                  <Badge className="mt-2 text-xs" variant="default">Unlocked</Badge>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
