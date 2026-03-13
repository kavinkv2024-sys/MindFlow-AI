
"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { aiChatConversation } from "@/ai/flows/ai-chat-conversation-flow";
import { emergencyResourceIdentification, EmergencyResourceIdentificationOutput } from "@/ai/flows/emergency-resource-identification";
import { providePersonalizedWellnessSuggestions } from "@/ai/flows/personalized-wellness-suggestions";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
  suggestions?: { category: string; tip: string }[];
};

export function ChatInterface() {
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emergencyResources, setEmergencyResources] = useState<EmergencyResourceIdentificationOutput | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    // Initialize messages on client-side to avoid hydration mismatch with new Date()
    setMessages([
      {
        id: "initial",
        role: "bot",
        content: "Hello! I'm MindFlow AI. I'm here to listen and support you. How are you feeling today?",
        timestamp: new Date(),
      },
    ]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // 1. Check for emergency distress
      const crisisResult = await emergencyResourceIdentification({ userMessage: input });
      if (crisisResult.isDistressed) {
        setEmergencyResources(crisisResult);
      } else {
        setEmergencyResources(null);
      }

      // 2. Regular Chat Response
      const chatResponse = await aiChatConversation({ message: input });
      
      // 3. Optional Wellness Suggestions (if message is long enough or seems relevant)
      let wellnessData = null;
      if (input.length > 20) {
        wellnessData = await providePersonalizedWellnessSuggestions({ feelingsOrSituation: input });
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: chatResponse.response,
        timestamp: new Date(),
        suggestions: wellnessData?.suggestions,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "bot",
          content: "I'm sorry, I'm having a bit of trouble connecting right now. Please try again in a moment.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) {
    return (
      <div className="flex flex-col h-[calc(100vh-140px)] max-w-3xl mx-auto px-4 gap-4">
        <Card className="flex-1 flex flex-col shadow-xl border-none overflow-hidden bg-white/50 backdrop-blur-sm animate-pulse">
          <div className="flex-1 p-6 space-y-4">
            <div className="h-12 w-3/4 bg-muted rounded-2xl" />
            <div className="h-12 w-1/2 bg-muted rounded-2xl ml-auto" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-3xl mx-auto px-4 gap-4">
      {emergencyResources && (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive animate-in fade-in slide-in-from-top-4">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Support is available</AlertTitle>
          <AlertDescription className="space-y-2">
            <p>{emergencyResources.chatResponse}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {emergencyResources.emergencyResources.map((res, i) => (
                <div key={i} className="bg-destructive text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  {res.name}: {res.contact}
                </div>
              ))}
            </div>
          </AlertDescription>
        </Alert>
      )}

      <Card className="flex-1 flex flex-col shadow-xl border-none overflow-hidden bg-white/50 backdrop-blur-sm">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2",
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                  msg.role === "bot" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                )}>
                  {msg.role === "bot" ? <Bot size={18} /> : <User size={18} />}
                </div>
                <div className={cn("flex flex-col gap-2 max-w-[85%]", msg.role === "user" ? "items-end" : "items-start")}>
                  <div className={cn(
                    "px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed",
                    msg.role === "bot" 
                      ? "bg-white border text-foreground rounded-tl-none" 
                      : "bg-primary text-primary-foreground rounded-tr-none"
                  )}>
                    {msg.content}
                  </div>
                  
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {msg.suggestions.map((s, idx) => (
                        <div key={idx} className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 border border-secondary/20">
                          <Sparkles size={12} className="text-accent" />
                          <span className="font-bold opacity-70 uppercase tracking-tighter">{s.category}:</span>
                          <span>{s.tip}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <span className="text-[10px] text-muted-foreground px-1 uppercase tracking-widest font-bold opacity-60">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <Bot size={18} />
                </div>
                <div className="bg-white border px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground italic">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t bg-white/80">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="rounded-full border-muted focus-visible:ring-primary h-12 px-6"
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              size="icon"
              className="rounded-full h-12 w-12 shrink-0 bg-primary hover:bg-primary/90 transition-all shadow-lg"
            >
              <Send size={20} />
            </Button>
          </form>
          <p className="text-[10px] text-center mt-3 text-muted-foreground font-medium uppercase tracking-widest opacity-60">
            Confidential and Anonymous Session
          </p>
        </div>
      </Card>
    </div>
  );
}
