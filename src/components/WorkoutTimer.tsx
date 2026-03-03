import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RotateCcw, Timer, Zap, Coffee } from "lucide-react";
import { toast } from "sonner";

interface WorkoutTimerProps {
  exercise?: string;
  sets?: number;
  workTime?: number;
  restTime?: number;
}

const WorkoutTimer = ({ 
  exercise = "Exercise", 
  sets = 3, 
  workTime = 45, 
  restTime = 15 
}: WorkoutTimerProps) => {
  const [currentSet, setCurrentSet] = useState(1);
  const [timeLeft, setTimeLeft] = useState(workTime);
  const [isActive, setIsActive] = useState(false);
  const [isResting, setIsResting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && !isComplete) {
      interval = setInterval(() => {
        setTimeLeft((time) => {
          if (time <= 1) {
            // Time's up for current phase
            if (isResting) {
              // Rest is over, start next set
              if (currentSet < sets) {
                setCurrentSet(currentSet + 1);
                setIsResting(false);
                toast.success(`Set ${currentSet + 1} starting!`);
                playBeep();
                return workTime;
              } else {
                // All sets complete
                setIsComplete(true);
                setIsActive(false);
                toast.success("Workout complete! Great job! 💪");
                playComplete();
                return 0;
              }
            } else {
              // Work is over, start rest
              setIsResting(true);
              toast("Rest time! Take a breather 😌");
              playBeep();
              return restTime;
            }
          }
          return time - 1;
        });
      }, 1000);
    } else if (!isActive && interval) {
      clearInterval(interval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, isResting, currentSet, sets, workTime, restTime, isComplete]);

  const playBeep = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.3;
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  const playComplete = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    [600, 800, 1000].forEach((freq, i) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.2;
      
      const startTime = audioContext.currentTime + (i * 0.15);
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.15);
    });
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
    if (!isActive) {
      toast.info(isResting ? "Rest timer started" : "Workout timer started");
    }
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsResting(false);
    setCurrentSet(1);
    setTimeLeft(workTime);
    setIsComplete(false);
    toast("Timer reset");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = isResting ? restTime : workTime;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <Card className="bg-gradient-to-br from-white to-fitness-primary/5 shadow-glow border-0">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-3">
          <div className={`p-3 rounded-full ${isResting ? 'bg-fitness-accent/20' : 'bg-fitness-primary/20'} animate-pulse`}>
            {isResting ? <Coffee className="w-6 h-6 text-fitness-accent" /> : <Timer className="w-6 h-6 text-fitness-primary" />}
          </div>
        </div>
        <CardTitle className="text-2xl">{exercise}</CardTitle>
        <CardDescription>
          {isComplete ? (
            <Badge variant="secondary" className="text-sm">
              <Zap className="w-3 h-3 mr-1" />
              Completed!
            </Badge>
          ) : (
            <span>Set {currentSet} of {sets}</span>
          )}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Timer Display */}
        <div className="text-center space-y-4">
          <div className={`text-7xl font-bold transition-all duration-300 ${
            isResting ? 'text-fitness-accent' : 'text-fitness-primary'
          }`}>
            {formatTime(timeLeft)}
          </div>
          
          <Badge variant={isResting ? "outline" : "default"} className="text-lg px-4 py-2">
            {isResting ? "Rest Time" : "Work Time"}
          </Badge>

          <Progress value={progress} className="h-3" />
        </div>

        {/* Set Indicators */}
        <div className="flex justify-center gap-2">
          {Array.from({ length: sets }).map((_, i) => (
            <div
              key={i}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                i < currentSet - 1
                  ? 'bg-fitness-primary text-white'
                  : i === currentSet - 1
                  ? isResting 
                    ? 'bg-fitness-accent text-white animate-pulse'
                    : 'bg-fitness-primary text-white animate-pulse'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-3 justify-center">
          <Button
            variant={isActive ? "outline" : "fitness"}
            size="lg"
            onClick={toggleTimer}
            disabled={isComplete}
            className="flex-1"
          >
            {isActive ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                {timeLeft === workTime && currentSet === 1 ? 'Start' : 'Resume'}
              </>
            )}
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={resetTimer}
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 text-center pt-4 border-t">
          <div>
            <div className="text-2xl font-bold text-fitness-primary">{workTime}s</div>
            <div className="text-xs text-muted-foreground">Work</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-fitness-accent">{restTime}s</div>
            <div className="text-xs text-muted-foreground">Rest</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-fitness-secondary">{sets * (workTime + restTime)}s</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkoutTimer;
