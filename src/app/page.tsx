
import Link from "next/link";
import { MessageSquare, Heart, Wind, ArrowRight, Shield, Clock, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pt-16">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent font-bold text-sm border border-accent/20">
              <Smile size={18} />
              <span>Your AI Mental Wellness Companion</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-black leading-tight text-primary">
              MindFlow <span className="text-accent">AI</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Find tranquility and clarity with an intelligent chatbot designed to support your mental well-being 24/7. Anonymous, compassionate, and always here to listen.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-2xl h-16 px-8 text-lg font-bold bg-primary shadow-xl hover:shadow-2xl transition-all">
                <Link href="/chat">
                  Start Chatting <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl h-16 px-8 text-lg font-bold border-2 shadow-sm">
                <Link href="/exercises">
                  Try Exercises
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full" />
            <div className="relative bg-white/40 backdrop-blur-xl border-4 border-white rounded-[40px] p-8 shadow-2xl overflow-hidden">
               <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="font-bold">MindFlow Bot</h3>
                  <p className="text-xs text-muted-foreground">Active now</p>
                </div>
               </div>
               <div className="space-y-4 mb-8">
                <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-none text-sm max-w-[80%]">
                  "It sounds like you've been carrying a lot lately. I'm here to listen."
                </div>
                <div className="bg-primary text-white p-4 rounded-2xl rounded-tr-none text-sm ml-auto max-w-[80%]">
                  "Thank you. I've been feeling quite stressed about work."
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl rounded-tl-none text-sm max-w-[80%]">
                  "I understand. Let's try a quick breathing exercise together."
                </div>
               </div>
               <div className="flex items-center gap-2">
                <div className="h-10 flex-1 bg-muted/30 rounded-full" />
                <div className="w-10 h-10 bg-primary rounded-full" />
               </div>
            </div>
          </div>
        </div>

        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {[
            { title: "24/7 Support", desc: "Always available when you need someone to talk to.", icon: Clock },
            { title: "Anonymous", desc: "No personal data required for your conversations.", icon: Shield },
            { title: "Mood Tracking", desc: "Observe patterns in your emotional well-being.", icon: Heart },
            { title: "Wellness Tools", desc: "Guided exercises and coping strategies.", icon: Wind },
          ].map((feature, i) => (
            <Card key={i} className="border-none shadow-lg bg-white/80 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
              <CardContent className="pt-8 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-headline font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="bg-primary rounded-[40px] p-8 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-headline font-black">Ready to prioritize your mental health?</h2>
            <p className="text-xl text-primary-foreground/80">Join thousands of others using MindFlow AI as their first-level support system.</p>
            <Button asChild size="lg" variant="secondary" className="rounded-2xl h-16 px-12 text-lg font-bold shadow-xl hover:scale-105 transition-all">
              <Link href="/chat">Get Started Now</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
