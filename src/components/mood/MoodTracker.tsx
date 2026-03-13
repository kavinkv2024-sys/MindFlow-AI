
"use client";

import { useState, useEffect } from "react";
import { Smile, Frown, Meh, Sun, CloudRain, Heart, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { format } from "date-fns";

type MoodEntry = {
  date: string;
  mood: number; // 1-5
  label: string;
};

const MOODS = [
  { value: 1, icon: Frown, label: "Very Low", color: "text-red-500", bg: "bg-red-50" },
  { value: 2, icon: CloudRain, label: "Down", color: "text-orange-500", bg: "bg-orange-50" },
  { value: 3, icon: Meh, label: "Balanced", color: "text-yellow-500", bg: "bg-yellow-50" },
  { value: 4, icon: Smile, label: "Good", color: "text-green-500", bg: "bg-green-50" },
  { value: 5, icon: Sun, label: "Excellent", color: "text-blue-500", bg: "bg-blue-50" },
];

export function MoodTracker() {
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("mindflow_mood_history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const handleLogMood = (value: number, label: string) => {
    const newEntry: MoodEntry = {
      date: format(new Date(), "MMM dd"),
      mood: value,
      label,
    };

    const newHistory = [...history, newEntry].slice(-7); // Keep last 7 entries
    setHistory(newHistory);
    localStorage.setItem("mindflow_mood_history", JSON.stringify(newHistory));
    setSelectedMood(value);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm overflow-hidden">
        <CardHeader className="text-center bg-primary/5 pb-8">
          <CardTitle className="font-headline text-3xl text-primary flex items-center justify-center gap-2">
            <Heart className="fill-primary" />
            How are you feeling today?
          </CardTitle>
          <CardDescription className="text-lg">Select a mood to track your emotional well-being</CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="flex flex-wrap justify-center gap-6">
            {MOODS.map((mood) => {
              const Icon = mood.icon;
              const isActive = selectedMood === mood.value;
              return (
                <button
                  key={mood.value}
                  onClick={() => handleLogMood(mood.value, mood.label)}
                  className={`flex flex-col items-center gap-3 transition-all transform hover:scale-110 active:scale-95 ${
                    isActive ? "scale-110" : "grayscale opacity-70 hover:grayscale-0 hover:opacity-100"
                  }`}
                >
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center ${mood.bg} ${mood.color} shadow-inner`}>
                    <Icon size={40} strokeWidth={2.5} />
                  </div>
                  <span className={`text-sm font-bold uppercase tracking-widest ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                    {mood.label}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {history.length > 0 && (
        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <TrendingUp className="text-accent" />
              Mood Trends
            </CardTitle>
            <CardDescription>Visualizing your emotional state over the past sessions</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 6]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorMood)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {history.length === 0 && (
        <div className="text-center py-12 px-4 rounded-3xl border-2 border-dashed border-muted bg-muted/20">
          <Sparkles className="mx-auto text-accent mb-4 h-12 w-12" />
          <h3 className="font-headline text-xl font-bold">Start your journey</h3>
          <p className="text-muted-foreground">Log your first mood to see patterns emerge over time.</p>
        </div>
      )}
    </div>
  );
}
