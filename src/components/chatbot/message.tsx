"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import type { Message } from "./conversation";

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAgent = message.sender === 'AGENT';
  
  return (
    <div className={cn("flex items-start gap-3 animate-chat-message-in", isAgent ? "justify-start" : "justify-end")}>
      {isAgent && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-secondary text-secondary-foreground">
            <Bot size={18} />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-lg px-3 py-2 text-sm break-words",
          isAgent
            ? "bg-card text-card-foreground rounded-bl-none shadow-sm"
            : "bg-primary text-primary-foreground rounded-br-none shadow-sm"
        )}
      >
        {message.component && message.componentProps && <message.component {...message.componentProps} />}
        {message.component && !message.componentProps && <message.component />}
        {message.text && <p>{message.text}</p>}
      </div>
      {!isAgent && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-accent text-accent-foreground">
            <User size={18} />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
