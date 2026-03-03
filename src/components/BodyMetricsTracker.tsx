import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ruler, Scale, TrendingDown, TrendingUp, Target, Plus, Activity } from "lucide-react";
import { toast } from "sonner";

interface Measurement {
  date: string;
  weight: number;
  bodyFat?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  arms?: number;
  thighs?: number;
}

const BodyMetricsTracker = () => {
  const [measurements, setMeasurements] = useState<Measurement[]>([
    { date: "2025-01-01", weight: 165, bodyFat: 22, chest: 38, waist: 32, hips: 38, arms: 13, thighs: 22 },
    { date: "2025-02-01", weight: 162, bodyFat: 20, chest: 39, waist: 31, hips: 37, arms: 13.5, thighs: 21.5 },
  ]);

  const [newMeasurement, setNewMeasurement] = useState({
    weight: "",
    bodyFat: "",
    chest: "",
    waist: "",
    hips: "",
    arms: "",
    thighs: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setNewMeasurement(prev => ({ ...prev, [field]: value }));
  };

  const addMeasurement = () => {
    if (!newMeasurement.weight) {
      toast.error("Please enter at least your weight");
      return;
    }

    const measurement: Measurement = {
      date: new Date().toISOString().split('T')[0],
      weight: parseFloat(newMeasurement.weight),
      bodyFat: newMeasurement.bodyFat ? parseFloat(newMeasurement.bodyFat) : undefined,
      chest: newMeasurement.chest ? parseFloat(newMeasurement.chest) : undefined,
      waist: newMeasurement.waist ? parseFloat(newMeasurement.waist) : undefined,
      hips: newMeasurement.hips ? parseFloat(newMeasurement.hips) : undefined,
      arms: newMeasurement.arms ? parseFloat(newMeasurement.arms) : undefined,
      thighs: newMeasurement.thighs ? parseFloat(newMeasurement.thighs) : undefined,
    };

    setMeasurements(prev => [...prev, measurement]);
    setNewMeasurement({
      weight: "",
      bodyFat: "",
      chest: "",
      waist: "",
      hips: "",
      arms: "",
      thighs: "",
    });
    toast.success("Measurement recorded! 📊");
  };

  const getProgress = (measurements: Measurement[], field: keyof Measurement) => {
    if (measurements.length < 2) return null;
    const latest = measurements[measurements.length - 1][field] as number;
    const previous = measurements[measurements.length - 2][field] as number;
    if (!latest || !previous) return null;
    const change = latest - previous;
    return { change, percentage: ((change / previous) * 100).toFixed(1) };
  };

  const weightProgress = getProgress(measurements, 'weight');
  const bodyFatProgress = getProgress(measurements, 'bodyFat');

  const renderBodyVisualization = () => {
    const latest = measurements[measurements.length - 1];
    
    return (
      <div className="relative w-full max-w-xs mx-auto h-96">
        {/* Simplified body outline */}
        <svg viewBox="0 0 200 400" className="w-full h-full">
          {/* Head */}
          <circle cx="100" cy="30" r="25" fill="hsl(var(--fitness-primary))" opacity="0.2" />
          
          {/* Body */}
          <ellipse cx="100" cy="120" rx="40" ry="60" fill="hsl(var(--fitness-primary))" opacity="0.2" />
          
          {/* Arms */}
          <ellipse cx="55" cy="120" rx="12" ry="50" fill="hsl(var(--fitness-secondary))" opacity="0.2" />
          <ellipse cx="145" cy="120" rx="12" ry="50" fill="hsl(var(--fitness-secondary))" opacity="0.2" />
          
          {/* Waist */}
          <ellipse cx="100" cy="180" rx="35" ry="15" fill="hsl(var(--fitness-accent))" opacity="0.2" />
          
          {/* Hips/Thighs */}
          <ellipse cx="100" cy="220" rx="45" ry="20" fill="hsl(var(--fitness-primary))" opacity="0.2" />
          
          {/* Legs */}
          <ellipse cx="80" cy="310" rx="15" ry="80" fill="hsl(var(--fitness-secondary))" opacity="0.2" />
          <ellipse cx="120" cy="310" rx="15" ry="80" fill="hsl(var(--fitness-secondary))" opacity="0.2" />
          
          {/* Labels */}
          <text x="160" y="85" fontSize="12" fill="hsl(var(--foreground))">
            Chest: {latest.chest || '-'}"
          </text>
          <text x="160" y="125" fontSize="12" fill="hsl(var(--foreground))">
            Arms: {latest.arms || '-'}"
          </text>
          <text x="160" y="185" fontSize="12" fill="hsl(var(--foreground))">
            Waist: {latest.waist || '-'}"
          </text>
          <text x="160" y="225" fontSize="12" fill="hsl(var(--foreground))">
            Hips: {latest.hips || '-'}"
          </text>
          <text x="160" y="280" fontSize="12" fill="hsl(var(--foreground))">
            Thighs: {latest.thighs || '-'}"
          </text>
        </svg>
      </div>
    );
  };

  return (
    <Card className="bg-white/95 backdrop-blur-sm shadow-glow">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-gradient-primary p-2 rounded-full">
            <Ruler className="w-5 h-5 text-white" />
          </div>
          <CardTitle>Body Metrics Tracker</CardTitle>
        </div>
        <CardDescription>
          Track your body measurements and visualize your progress over time
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="add">Add New</TabsTrigger>
            <TabsTrigger value="body">Body Map</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-fitness-primary/10 to-fitness-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Scale className="w-5 h-5 text-fitness-primary" />
                    {weightProgress && (
                      weightProgress.change < 0 ? 
                        <TrendingDown className="w-5 h-5 text-green-600" /> : 
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div className="text-2xl font-bold text-fitness-primary">
                    {measurements[measurements.length - 1].weight} lbs
                  </div>
                  <div className="text-sm text-muted-foreground">Current Weight</div>
                  {weightProgress && (
                    <Badge variant="outline" className="mt-2">
                      {weightProgress.change > 0 ? '+' : ''}{weightProgress.change.toFixed(1)} lbs
                    </Badge>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-fitness-secondary/10 to-fitness-secondary/5">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="w-5 h-5 text-fitness-secondary" />
                    {bodyFatProgress && (
                      bodyFatProgress.change < 0 ? 
                        <TrendingDown className="w-5 h-5 text-green-600" /> : 
                        <TrendingUp className="w-5 h-5 text-orange-600" />
                    )}
                  </div>
                  <div className="text-2xl font-bold text-fitness-secondary">
                    {measurements[measurements.length - 1].bodyFat || '-'}%
                  </div>
                  <div className="text-sm text-muted-foreground">Body Fat</div>
                  {bodyFatProgress && (
                    <Badge variant="outline" className="mt-2">
                      {bodyFatProgress.change > 0 ? '+' : ''}{bodyFatProgress.change.toFixed(1)}%
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Measurements */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Recent Measurements
              </h4>
              <div className="space-y-2">
                {measurements.slice(-3).reverse().map((m, i) => (
                  <div key={i} className="p-3 bg-muted/30 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{new Date(m.date).toLocaleDateString()}</span>
                      <Badge variant="secondary">{m.weight} lbs</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                      {m.bodyFat && <span>BF: {m.bodyFat}%</span>}
                      {m.waist && <span>Waist: {m.waist}"</span>}
                      {m.chest && <span>Chest: {m.chest}"</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="add" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="weight">Weight (lbs) *</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="165.5"
                  value={newMeasurement.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="bodyFat">Body Fat %</Label>
                <Input
                  id="bodyFat"
                  type="number"
                  step="0.1"
                  placeholder="18.5"
                  value={newMeasurement.bodyFat}
                  onChange={(e) => handleInputChange("bodyFat", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="chest">Chest (inches)</Label>
                <Input
                  id="chest"
                  type="number"
                  step="0.1"
                  placeholder="38"
                  value={newMeasurement.chest}
                  onChange={(e) => handleInputChange("chest", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="waist">Waist (inches)</Label>
                <Input
                  id="waist"
                  type="number"
                  step="0.1"
                  placeholder="32"
                  value={newMeasurement.waist}
                  onChange={(e) => handleInputChange("waist", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="hips">Hips (inches)</Label>
                <Input
                  id="hips"
                  type="number"
                  step="0.1"
                  placeholder="38"
                  value={newMeasurement.hips}
                  onChange={(e) => handleInputChange("hips", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="arms">Arms (inches)</Label>
                <Input
                  id="arms"
                  type="number"
                  step="0.1"
                  placeholder="13"
                  value={newMeasurement.arms}
                  onChange={(e) => handleInputChange("arms", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="thighs">Thighs (inches)</Label>
              <Input
                id="thighs"
                type="number"
                step="0.1"
                placeholder="22"
                value={newMeasurement.thighs}
                onChange={(e) => handleInputChange("thighs", e.target.value)}
              />
            </div>

            <Button variant="fitness" className="w-full" onClick={addMeasurement}>
              <Plus className="w-4 h-4 mr-2" />
              Record Measurement
            </Button>
          </TabsContent>

          <TabsContent value="body" className="space-y-4">
            <div className="text-center mb-4">
              <h4 className="font-semibold mb-2">Current Measurements</h4>
              <p className="text-sm text-muted-foreground">
                Visual representation of your latest body measurements
              </p>
            </div>
            {renderBodyVisualization()}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default BodyMetricsTracker;
