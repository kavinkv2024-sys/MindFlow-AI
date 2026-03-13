
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Heart, Wind, Home, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Chat", href: "/chat", icon: MessageSquare },
  { name: "Mood", href: "/mood", icon: Heart },
  { name: "Exercises", href: "/exercises", icon: Wind },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-t md:top-0 md:bottom-auto md:border-t-0 md:border-b h-16 px-4">
      <div className="max-w-4xl mx-auto h-full flex items-center justify-between">
        <Link href="/" className="hidden md:flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground transition-transform group-hover:scale-110">
            <Heart size={18} fill="currentColor" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">MindFlow AI</span>
        </Link>
        
        <div className="flex items-center justify-around w-full md:w-auto md:gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-1 rounded-full transition-all text-xs md:text-sm font-medium",
                  isActive 
                    ? "text-primary bg-primary/10" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                )}
              >
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
