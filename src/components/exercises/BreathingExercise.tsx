
"use client";

import { useState, useEffect } from "react";
import { Play, Square, Info, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Pause">("Inhale");
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          const next = prev + 1;
          if (next >= 4) {
            setPhase((currentPhase) => {
              if (currentPhase === "Inhale") return "Hold";
              if (currentPhase === "Hold") return "Exhale";
              if (currentPhase === "Exhale") return "Pause";
              return "Inhale";
            });
            return 0;
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const toggleExercise = () => {
    setIsActive(!isActive);
    if (!isActive) {
      setTimer(0);
      setPhase("Inhale");
    }
  };

  return (
    <Card className="max-w-xl mx-auto border-none shadow-2xl bg-white/80 backdrop-blur-md overflow-hidden">
      <CardHeader className="bg-accent/10 border-b border-accent/20">
        <CardTitle className="font-headline text-3xl text-primary flex items-center gap-3">
          <Wind className="text-accent animate-pulse" />
          Box Breathing
        </CardTitle>
        <CardDescription className="text-base">
          A simple technique to reduce stress and center your mind. 
          Follow the prompt: 4s inhale, 4s hold, 4s exhale, 4s pause.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-12 flex flex-col items-center">
        <div className="relative w-64 h-64 flex items-center justify-center mb-12">
          {/* Animated background circles */}
          <div className={`absolute inset-0 bg-accent/20 rounded-full transition-all duration-[4000ms] ${isActive && phase === "Inhale" ? "scale-150 opacity-100" : "scale-100 opacity-50"}`} />
          <div className={`absolute inset-0 bg-primary/20 rounded-full transition-all duration-[4000ms] ${isActive && phase === "Exhale" ? "scale-100 opacity-100" : "scale-150 opacity-0"}`} />
          
          <div className={`z-10 w-48 h-48 rounded-full bg-white shadow-2xl flex flex-col items-center justify-center border-4 border-accent/30 transition-all duration-1000 ${isActive ? 'animate-breathe' : ''}`}>
            <span className="text-3xl font-headline font-bold text-primary mb-1 uppercase tracking-tighter">
              {isActive ? phase : "Ready?"}
            </span>
            {isActive && <span className="text-5xl font-headline font-black text-accent">{4 - timer}</span>}
          </div>
        </div>

        <div className="w-full space-y-6">
          <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest">
            <span>Progress through cycle</span>
            <span>{phase}</span>
          </div>
          <Progress value={(timer / 4) * 100} className="h-2 bg-muted" />
          
          <div className="flex gap-4">
            <Button 
              onClick={toggleExercise} 
              className={`flex-1 h-14 rounded-2xl text-lg font-bold transition-all shadow-lg ${isActive ? "bg-muted text-foreground hover:bg-muted/80" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}
            >
              {isActive ? (
                <>
                  <Square className="mr-2 h-5 w-5 fill-current" /> Stop Session
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5 fill-current" /> Start Breathing
                </>
              )}
            </Button>
            <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-2">
              <Info className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
