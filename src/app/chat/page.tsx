
import { Navbar } from "@/components/layout/Navbar";
import { ChatInterface } from "@/components/chat/ChatInterface";

export default function ChatPage() {
  return (
    <div className="min-h-screen pt-4 pb-20 md:pb-0 md:pt-20 bg-background">
      <Navbar />
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-headline font-black text-primary mb-2">Private Chat</h1>
          <p className="text-muted-foreground font-medium">Your safe space for expression and reflection.</p>
        </header>
        <ChatInterface />
      </main>
    </div>
  );
}
