import { useState, useEffect } from "react";
import { UselessChatbot } from "@/components/UselessChatbot";
import { HeadCounterPanel } from "@/components/HeadCounterPanel";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isCountingEnabled, setIsCountingEnabled] = useState(false);
  const { toast } = useToast();

  const handleFrustratedExit = () => {
    toast({
      title: "User seems frustrated!",
      description: "The bot detected frustration and said goodbye.",
    });
  };

  useEffect(() => {
    function handleMotion(event) {
      console.log("Device motion event:", event); // Debug log
      // ...existing detection logic...
    }
    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, []);

  function handleTouch(event) {
    console.log("Touch event:", event); // Debug log
    // ...existing logic...
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/20 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            The Useless Chatbot Experience
          </h1>
          <p className="text-xl text-muted-foreground">
            Chat with a bot that only says "hmm" and count your head movements for some reason
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <UselessChatbot onFrustratedExit={handleFrustratedExit} />
          </div>
          
          <div className="space-y-4">
            <HeadCounterPanel 
              isCountingEnabled={isCountingEnabled}
              onCountingToggle={setIsCountingEnabled}
            />
          </div>
        </div>

        <div className="text-center mt-8 text-sm text-muted-foreground animate-pulse-subtle">
          <p>✨ Completely useless, yet oddly satisfying ✨</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
