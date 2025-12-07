import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";

interface Editor {
  id: string;
  email: string;
  full_name: string | null;
}

interface Message {
  id: string;
  message: string;
  sender_id: string;
  created_at: string;
  is_read: boolean;
}

const AdminEditorChat = () => {
  const [editors, setEditors] = useState<Editor[]>([]);
  const [selectedEditor, setSelectedEditor] = useState<Editor | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    initChat();
  }, []);

  useEffect(() => {
    if (selectedEditor) {
      fetchMessages();
      subscribeToMessages();
    }
  }, [selectedEditor]);

  const initChat = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setCurrentUserId(user.id);

      // Fetch all editors
      const { data: editorsData, error } = await supabase
        .from("profiles")
        .select(`
          id,
          email,
          full_name,
          user_roles!inner (role)
        `)
        .eq("user_roles.role", "editor");

      if (error) throw error;
      setEditors(editorsData || []);
    } catch (error) {
      console.error("Error initializing chat:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async () => {
    if (!selectedEditor) return;

    try {
      const { data, error } = await supabase
        .from("editor_chats")
        .select("*")
        .eq("editor_id", selectedEditor.id)
        .order("created_at", { ascending: true });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const subscribeToMessages = () => {
    if (!selectedEditor) return;

    const channel = supabase
      .channel(`editor-chat-${selectedEditor.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "editor_chats",
          filter: `editor_id=eq.${selectedEditor.id}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedEditor) return;

    try {
      const { error } = await supabase.from("editor_chats").insert({
        admin_id: currentUserId,
        editor_id: selectedEditor.id,
        sender_id: currentUserId,
        message: newMessage.trim(),
      });

      if (error) throw error;

      setNewMessage("");
    } catch (error: any) {
      toast({
        title: "Błąd",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Chat z Montażystami
        </h1>
        <p className="text-muted-foreground mt-1">
          Komunikuj się z montażystami w czasie rzeczywistym
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Editors List */}
        <Card>
          <CardHeader>
            <CardTitle>Montażyści ({editors.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-2">
                {editors.map((editor) => (
                  <button
                    key={editor.id}
                    onClick={() => setSelectedEditor(editor)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      selectedEditor?.id === editor.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    <Avatar>
                      <AvatarFallback>
                        {editor.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-sm">
                        {editor.full_name || editor.email}
                      </p>
                      <p className="text-xs opacity-70">{editor.email}</p>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>
              {selectedEditor
                ? `Rozmowa z ${selectedEditor.full_name || selectedEditor.email}`
                : "Wybierz montażystę"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedEditor ? (
              <div className="flex flex-col h-[600px]">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {messages.map((msg) => {
                      const isMe = msg.sender_id === currentUserId;
                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              isMe
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            }`}
                          >
                            <p className="text-sm">{msg.message}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {format(new Date(msg.created_at), "HH:mm", {
                                locale: pl,
                              })}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>

                <form onSubmit={handleSendMessage} className="flex gap-2 mt-4">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Wpisz wiadomość..."
                    className="flex-1"
                  />
                  <Button type="submit" size="icon">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            ) : (
              <div className="flex items-center justify-center h-[600px] text-muted-foreground">
                Wybierz montażystę, aby rozpocząć rozmowę
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminEditorChat;
