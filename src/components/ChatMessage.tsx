import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

export const ChatMessage = ({ message, isUser, timestamp }: ChatMessageProps) => {
  return (
    <div className={cn(
      "flex w-full mb-4",
      isUser ? "justify-end" : "justify-start"
    )}>
      <div className={cn(
        "max-w-xs lg:max-w-md px-4 py-2 rounded-2xl transition-all duration-300",
        isUser 
          ? "bg-chat-user text-chat-user-foreground ml-12" 
          : "bg-chat-bot text-chat-bot-foreground mr-12 animate-float"
      )}>
        <p className={cn(
          "text-sm",
          !isUser && "font-medium tracking-wide"
        )}>
          {message}
        </p>
        <p className="text-xs opacity-60 mt-1">
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
};