import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";
import { ChatMessage } from "./ChatMessage";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface UselessChatbotProps {
  onFrustratedExit?: () => void;
}

export const UselessChatbot = ({ onFrustratedExit }: UselessChatbotProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "hmm...",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [messageCount, setMessageCount] = useState(0);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const botResponses = [
    "hmm...",
    "HMM",
    "hmm?",
    "hmmm",
    "ah",
    "oh",
    "hmm.",
    "Hmm!",
    "ah...",
    "oh?",
    "hmmmm",
    "HMM?",
    "ah.",
    "OH",
    "hmm hmm",
  ];

  const frustratedExitResponses = [
    "hmm... bye",
    "HMM bye",
    "ah... bye then",
    "oh, bye",
    "hmm bye bye",
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const detectFrustration = (text: string): boolean => {
    const frustratedKeywords = [
      'useless', 'stupid', 'waste', 'bye', 'goodbye', 'quit', 'stop', 
      'annoying', 'frustrated', 'done', 'enough', 'leaving', 'pointless'
    ];
    return frustratedKeywords.some(keyword => 
      text.toLowerCase().includes(keyword)
    );
  };

  const getBotResponse = (userMessage: string): string => {
    if (detectFrustration(userMessage)) {
      onFrustratedExit?.();
      return frustratedExitResponses[Math.floor(Math.random() * frustratedExitResponses.length)];
    }
    
    return botResponses[Math.floor(Math.random() * botResponses.length)];
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString() + '-user',
      text: input.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = input.trim();
    setInput("");
    setMessageCount(prev => prev + 1);

    // Bot responds after a short delay
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now().toString() + '-bot',
        text: getBotResponse(userInput),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 500 + Math.random() * 1500); // Random delay between 0.5-2 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[600px] bg-card rounded-lg border">
      <div className="p-4 border-b bg-gradient-to-r from-primary/10 to-primary-glow/10">
        <h2 className="text-lg font-semibold">Useless Listener Bot</h2>
        <p className="text-sm text-muted-foreground">
          A completely useless chatbot that just... hmms. {messageCount} messages exchanged.
        </p>
      </div>
      
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t bg-muted/30">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Say something... (the bot will just hmm)"
            className="flex-1"
          />
          <Button onClick={sendMessage} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};