import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send } from "lucide-react";

interface Message {
  id: string;
  sender: "client" | "editor";
  content: string;
  timestamp: Date;
}

interface ChatProps {
  orderId: string;
  editorName: string;
}

// Mock messages - w przyszłości z API/WebSocket
const mockMessages: Message[] = [
  {
    id: "1",
    sender: "editor",
    content: "Witam! Jestem Anna, Twój montażysta. Właśnie rozpoczynam pracę nad Twoimi materiałami. Czy masz jakieś szczególne wytyczne odnośnie stylu montażu?",
    timestamp: new Date("2024-01-16T09:00:00"),
  },
  {
    id: "2",
    sender: "client",
    content: "Cześć! Chciałbym żeby był dynamiczny montaż z dużą ilością cięć. Materiał jest na Instagram Reels.",
    timestamp: new Date("2024-01-16T09:15:00"),
  },
  {
    id: "3",
    sender: "editor",
    content: "Rozumiem! Zrobię dynamiczny montaż z energetyczną muzyką. Czy masz jakieś preferencje co do kolorystyki?",
    timestamp: new Date("2024-01-16T09:20:00"),
  },
];

const Chat = ({ orderId, editorName }: ChatProps) => {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto scroll to bottom
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: "client",
      content: newMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage("");

    // Symulacja odpowiedzi (w przyszłości realtime)
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        sender: "editor",
        content: "Dziękuję za informację! Zabieram się do pracy 😊",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, response]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[500px] border rounded-lg bg-card">
      {/* Messages */}
      <ScrollArea ref={scrollRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === "client" ? "flex-row-reverse" : ""
              }`}
            >
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={undefined} />
                <AvatarFallback className={message.sender === "editor" ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground" : "bg-muted"}>
                  {message.sender === "editor" 
                    ? editorName.split(' ').map(n => n[0]).join('')
                    : "TY"
                  }
                </AvatarFallback>
              </Avatar>
              <div
                className={`flex-1 max-w-[70%] ${
                  message.sender === "client" ? "items-end" : ""
                }`}
              >
                <div
                  className={`rounded-lg p-3 ${
                    message.sender === "client"
                      ? "bg-primary text-primary-foreground ml-auto"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-1 px-1">
                  {message.timestamp.toLocaleTimeString('pl-PL', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t bg-background">
        <div className="flex gap-2">
          <Input
            placeholder="Napisz wiadomość..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          <Button onClick={handleSend} size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
