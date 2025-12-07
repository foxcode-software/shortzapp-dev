import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useChatbot } from "@/contexts/ChatbotContext";
type Message = {
  role: "user" | "assistant";
  content: string;
};
const Chatbot = () => {
  const { isOpen, toggleChatbot } = useChatbot();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    toast
  } = useToast();
  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);
  useEffect(() => {
    if (isOpen && scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        setTimeout(() => {
          scrollElement.scrollTop = scrollElement.scrollHeight;
        }, 100);
      }
    }
  }, [isOpen]);
  const streamChat = async (userMessage: Message) => {
    const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`
        },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      });
      if (!resp.ok) {
        if (resp.status === 429 || resp.status === 402) {
          const error = await resp.json();
          toast({
            title: "Błąd",
            description: error.error,
            variant: "destructive"
          });
        }
        throw new Error("Failed to start stream");
      }
      if (!resp.body) throw new Error("No response body");
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let streamDone = false;
      let assistantContent = "";
      setMessages(prev => [...prev, {
        role: "assistant",
        content: ""
      }]);
      while (!streamDone) {
        const {
          done,
          value
        } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, {
          stream: true
        });
        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = {
                  role: "assistant",
                  content: assistantContent
                };
                return newMessages;
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast({
        title: "Błąd",
        description: "Nie udało się połączyć z chatbotem",
        variant: "destructive"
      });
      setMessages(prev => prev.slice(0, -1));
    }
  };
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = {
      role: "user",
      content: input.trim()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    await streamChat(userMessage);
    setIsLoading(false);
  };
  return <>
      {/* Floating button */}
      <Button 
        onClick={toggleChatbot}
        className="!fixed !bottom-6 !right-6 h-14 px-6 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15),0_0_20px_rgba(249,115,22,0.1)] bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl hover:from-slate-800 hover:to-slate-900 z-50 hover:scale-105 transition-all duration-300 border border-orange-500/20 animate-slide-in-right group relative overflow-hidden" 
        aria-label="Otwórz chatbota"
        style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {isOpen ? (
          <X className="h-5 w-5 transition-transform duration-300 text-white relative z-10" />
        ) : (
          <div className="flex items-center gap-2 relative z-10">
            <div className="h-2 w-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-white font-semibold text-sm tracking-wide">Asystent AI</span>
          </div>
        )}
      </Button>

      {/* Chat window */}
      {isOpen && <div className="fixed bottom-24 right-6 w-[420px] h-[600px] bg-background/95 backdrop-blur-xl border border-border rounded-3xl shadow-[0_0_40px_-10px_rgba(251,146,60,0.3)] z-50 flex flex-col overflow-hidden animate-scale-in">
          {/* Modern gradient header with glassmorphism */}
          <div className="relative px-4 pt-4 pb-3 border-b border-border/50 backdrop-blur-xl bg-card/50 shadow-[0_4px_16px_-2px_rgba(251,146,60,0.15)]">
            <div className="relative">
              <div className="flex items-center gap-3 mb-2">
                <div>
                  <h3 className="text-xl font-bold text-foreground">Asystent AI</h3>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                    <p className="text-xs text-muted-foreground">Online</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Messages area with enhanced styling */}
          <ScrollArea className="flex-1 p-6" ref={scrollRef}>
            {messages.length === 0 && <div className="text-center py-12 animate-slide-up">
                <h4 className="text-lg font-semibold mb-2">Witaj w Asystencie AI!</h4>
                <p className="text-sm text-muted-foreground max-w-[280px] mx-auto">
                  Jestem tutaj, aby pomóc Ci w wyborze odpowiednich usług montażu filmu.
                </p>
              </div>}
            {messages.map((msg, idx) => <div key={idx} className={`mb-4 flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`}>
                <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm transition-all duration-300 ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border/50 rounded-bl-sm"}`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>)}
            {isLoading && <div className="flex justify-start mb-4 animate-slide-up">
                <div className="bg-card border border-border/50 p-4 rounded-2xl rounded-bl-sm shadow-sm">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{
                animationDelay: "0ms"
              }} />
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{
                animationDelay: "150ms"
              }} />
                    <div className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{
                animationDelay: "300ms"
              }} />
                  </div>
                </div>
              </div>}
          </ScrollArea>

          {/* Modern input area */}
          <div className="p-4 border-t border-border/50 backdrop-blur-xl bg-card/50">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} placeholder="Napisz wiadomość..." disabled={isLoading} className="h-12 pr-12 rounded-xl border-border/50 bg-background/50 backdrop-blur-sm focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <Button onClick={handleSend} disabled={isLoading || !input.trim()} size="icon" className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>}
    </>;
};
export default Chatbot;