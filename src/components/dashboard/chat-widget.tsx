"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Minimize2, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  sender: "user" | "agent";
  name: string;
  avatar: string;
  text: string;
  time: string;
}

const initialMessages: Message[] = [
  {
    id: 1,
    sender: "agent",
    name: "Support Agent",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Agent",
    text: "Hi there! How can I help you today?",
    time: "10:00 AM",
  },
  {
    id: 2,
    sender: "user",
    name: "You",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
    text: "I need help with my recent order #ORD-7821. It hasn't been shipped yet.",
    time: "10:02 AM",
  },
  {
    id: 3,
    sender: "agent",
    name: "Support Agent",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Agent",
    text: "Let me look into that for you. I can see your order is currently being processed and will ship within 24 hours.",
    time: "10:03 AM",
  },
  {
    id: 4,
    sender: "user",
    name: "You",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
    text: "Great, thanks! Will I get a tracking number?",
    time: "10:05 AM",
  },
  {
    id: 5,
    sender: "agent",
    name: "Support Agent",
    avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Agent",
    text: "Absolutely! You'll receive an email with the tracking number once it ships. Is there anything else I can help with?",
    time: "10:06 AM",
  },
];

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      name: "You",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-[var(--border)] p-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://api.dicebear.com/9.x/avataaars/svg?seed=Agent" alt="Agent" />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full border border-[var(--card)] bg-emerald-500" />
          </div>
          <div>
            <CardTitle className="text-sm">Support Chat</CardTitle>
            <p className="text-xs text-emerald-500">Online</p>
          </div>
        </div>
        <button
          onClick={() => setMinimized(!minimized)}
          className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
        >
          {minimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
        </button>
      </CardHeader>

      {!minimized && (
        <>
          <CardContent className="flex-1 overflow-y-auto p-4" style={{ maxHeight: "320px" }}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-2",
                    msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <Avatar className="h-7 w-7 shrink-0">
                    <AvatarImage src={msg.avatar} alt={msg.name} />
                    <AvatarFallback className="text-[10px]">{msg.name[0]}</AvatarFallback>
                  </Avatar>
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-3 py-2 text-sm",
                      msg.sender === "user"
                        ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                        : "bg-[var(--muted)] text-[var(--foreground)]"
                    )}
                  >
                    <p>{msg.text}</p>
                    <p
                      className={cn(
                        "mt-1 text-[10px]",
                        msg.sender === "user" ? "text-white/70" : "text-[var(--muted-foreground)]"
                      )}
                    >
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter className="border-t border-[var(--border)] p-3">
            <div className="flex w-full gap-2">
              <Input
                placeholder="Type a message…"
                className="flex-1"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <Button size="icon" onClick={handleSend}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardFooter>
        </>
      )}
    </Card>
  );
}
