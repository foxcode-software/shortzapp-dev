import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Phone, Mail, Video, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import Chat from "@/components/Chat";

// Mock data - w przyszłości z API
const mockOrder = {
  id: "ORD-001",
  packageName: "Pakiet Pro",
  status: "in_progress",
  date: "2024-01-15",
  estimatedDelivery: "2024-01-22",
  videos: 8,
  videosCompleted: 3,
  editor: {
    name: "Anna Kowalska",
    specialization: "Montaż reklamowy i social media",
    avatar: null,
    email: "anna.kowalska@shortz.app",
    phone: "+48 123 456 789",
    rating: 4.9,
    completedProjects: 245
  },
  timeline: [
    { status: "created", date: "2024-01-15 10:30", label: "Zamówienie złożone" },
    { status: "assigned", date: "2024-01-15 14:20", label: "Przydzielono montażystę" },
    { status: "in_progress", date: "2024-01-16 09:00", label: "Rozpoczęto pracę" },
  ],
  hasPhoneContact: true, // zależy od pakietu
};

const statusConfig = {
  pending: { label: "Oczekuje", color: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20", icon: Clock },
  assigned: { label: "Przydzielono montażystę", color: "bg-blue-500/10 text-blue-500 border-blue-500/20", icon: CheckCircle2 },
  in_progress: { label: "W trakcie realizacji", color: "bg-purple-500/10 text-purple-500 border-purple-500/20", icon: Video },
  in_review: { label: "Do akceptacji", color: "bg-orange-500/10 text-orange-500 border-orange-500/20", icon: AlertCircle },
  completed: { label: "Zakończone", color: "bg-green-500/10 text-green-500 border-green-500/20", icon: CheckCircle2 },
};

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [showChat, setShowChat] = useState(false);
  
  const order = mockOrder; // w przyszłości: fetch based on orderId
  const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/panel/zamowienia")}
            className="hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Powrót
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Szczegóły zamówienia</h1>
            <p className="text-muted-foreground mt-1">{order.id}</p>
          </div>
        </div>
        <Badge className={`${statusConfig[order.status as keyof typeof statusConfig]?.color} border px-4 py-2`}>
          <StatusIcon className="h-4 w-4 mr-2" />
          {statusConfig[order.status as keyof typeof statusConfig]?.label}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle>Postęp realizacji</CardTitle>
              <CardDescription>
                Ukończono {order.videosCompleted} z {order.videos} filmów - {Math.round((order.videosCompleted / order.videos) * 100)}%
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Timeline poziomy */}
                <div className="relative">
                  <div className="flex justify-between items-start">
                    {order.timeline.map((event, index) => (
                      <div key={index} className="flex flex-col items-center flex-1 relative">
                        <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 z-10" />
                        {index < order.timeline.length - 1 && (
                          <div className="absolute top-2 left-1/2 w-full h-0.5 bg-border" />
                        )}
                        <div className="mt-3 text-center">
                          <p className="font-medium text-sm">{event.label}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(event.date).toLocaleDateString('pl-PL', { 
                              day: '2-digit', 
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Data zamówienia</p>
                    <p className="font-medium">{new Date(order.date).toLocaleDateString('pl-PL')}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Szacowana data realizacji</p>
                    <p className="font-medium">{new Date(order.estimatedDelivery).toLocaleDateString('pl-PL')}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat Section */}
          <Card>
            <CardHeader>
              <CardTitle>Komunikacja z montażystą</CardTitle>
              <CardDescription>Wyjaśnij szczegóły, uzgodnij poprawki</CardDescription>
            </CardHeader>
            <CardContent>
              {!showChat ? (
                <Button onClick={() => setShowChat(true)} className="w-full">
                  Otwórz czat
                </Button>
              ) : (
                <Chat orderId={order.id} editorName={order.editor.name} />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Editor Card */}
          <Card>
            <CardHeader>
              <CardTitle>Twój montażysta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={order.editor.avatar || undefined} />
                  <AvatarFallback className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
                    {order.editor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">{order.editor.name}</h3>
                  <p className="text-sm text-muted-foreground">{order.editor.specialization}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Ocena</span>
                  <span className="font-medium">⭐ {order.editor.rating}/5.0</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Zrealizowane projekty</span>
                  <span className="font-medium">{order.editor.completedProjects}</span>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`mailto:${order.editor.email}`}>
                    <Mail className="h-4 w-4 mr-2" />
                    {order.editor.email}
                  </a>
                </Button>
                {order.hasPhoneContact && (
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <a href={`tel:${order.editor.phone}`}>
                      <Phone className="h-4 w-4 mr-2" />
                      {order.editor.phone}
                    </a>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Package Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>Informacje o pakiecie</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pakiet</span>
                <span className="font-medium">{order.packageName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Filmy/miesiąc</span>
                <span className="font-medium">{order.videos}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Kontakt telefoniczny</span>
                <Badge variant={order.hasPhoneContact ? "default" : "secondary"}>
                  {order.hasPhoneContact ? "Dostępny" : "Niedostępny"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
