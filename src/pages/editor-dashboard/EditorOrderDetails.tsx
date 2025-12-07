import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Mail, Phone, Upload } from "lucide-react";
import Chat from "@/components/Chat";

const mockOrder = {
  id: "ORD-001",
  clientName: "Jan Kowalski",
  clientEmail: "jan.kowalski@example.com",
  clientPhone: "+48 987 654 321",
  packageName: "Pakiet Pro",
  status: "in_progress",
  assignedDate: "2024-01-16",
  deadline: "2024-01-22",
  videos: 8,
  videosCompleted: 3,
  priority: "normal",
  description: "Montaż materiałów na Instagram Reels. Styl dynamiczny, energetyczny z dużą ilością cięć.",
  requirements: [
    "Format: 9:16 (vertical)",
    "Długość: 15-30 sekund każdy",
    "Muzyka energetyczna",
    "Napisy wbudowane w film",
  ],
};

const EditorOrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(mockOrder);
  const [showChat, setShowChat] = useState(false);

  const handleStatusChange = (newStatus: string) => {
    setOrder({ ...order, status: newStatus });
    // W przyszłości: API call to update status
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/panel-montazysty/zlecenia")}
            className="hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Powrót
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Zlecenie {order.id}</h1>
            <p className="text-muted-foreground mt-1">Klient: {order.clientName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={order.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="assigned">Nowe zlecenie</SelectItem>
              <SelectItem value="in_progress">W trakcie</SelectItem>
              <SelectItem value="in_review">Do akceptacji</SelectItem>
              <SelectItem value="completed">Zakończone</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Details */}
          <Card>
            <CardHeader>
              <CardTitle>Szczegóły zlecenia</CardTitle>
              <CardDescription>{order.packageName}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Opis projektu</h4>
                <p className="text-sm text-muted-foreground">{order.description}</p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Wymagania</h4>
                <ul className="space-y-1">
                  {order.requirements.map((req, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <span className="mr-2">•</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Data przydzielenia</p>
                  <p className="font-medium">{new Date(order.assignedDate).toLocaleDateString('pl-PL')}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Deadline</p>
                  <p className="font-medium text-orange-500">{new Date(order.deadline).toLocaleDateString('pl-PL')}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Postęp</p>
                  <p className="font-medium">{order.videosCompleted}/{order.videos} filmów</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Priorytet</p>
                  <Badge variant={order.priority === "high" ? "destructive" : "secondary"}>
                    {order.priority === "high" ? "Pilne" : "Normalne"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Section */}
          <Card>
            <CardHeader>
              <CardTitle>Upload gotowych materiałów</CardTitle>
              <CardDescription>Wyślij ukończone filmy do klienta</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Wybierz pliki do uploadu
              </Button>
            </CardContent>
          </Card>

          {/* Chat */}
          <Card>
            <CardHeader>
              <CardTitle>Komunikacja z klientem</CardTitle>
              <CardDescription>Wyjaśnij szczegóły projektu</CardDescription>
            </CardHeader>
            <CardContent>
              {!showChat ? (
                <Button onClick={() => setShowChat(true)} className="w-full">
                  Otwórz czat
                </Button>
              ) : (
                <Chat orderId={order.id} editorName="Ty" />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Client Info */}
          <Card>
            <CardHeader>
              <CardTitle>Informacje o kliencie</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Imię i nazwisko</p>
                <p className="font-medium">{order.clientName}</p>
              </div>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`mailto:${order.clientEmail}`}>
                    <Mail className="h-4 w-4 mr-2" />
                    {order.clientEmail}
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href={`tel:${order.clientPhone}`}>
                    <Phone className="h-4 w-4 mr-2" />
                    {order.clientPhone}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Szybkie akcje</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full">
                Pobierz materiały
              </Button>
              <Button variant="outline" className="w-full">
                Zobacz wszystkie pliki
              </Button>
              <Button variant="outline" className="w-full">
                Historia zmian
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EditorOrderDetails;
