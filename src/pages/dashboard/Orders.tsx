import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockOrders = [
  {
    id: "ORD-001",
    packageName: "Montaż Wideo - Podstawowy",
    status: "W trakcie",
    date: "2024-01-15",
    deliveryDate: "2024-01-22",
    videos: 4,
  },
  {
    id: "ORD-002",
    packageName: "Montaż Wideo + Social Media",
    status: "Zakończone",
    date: "2023-12-20",
    deliveryDate: "2023-12-27",
    videos: 8,
  },
  {
    id: "ORD-003",
    packageName: "Montaż Wideo - Premium",
    status: "Oczekuje",
    date: "2024-01-10",
    deliveryDate: "2024-01-17",
    videos: 12,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "W trakcie":
      return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    case "Zakończone":
      return "bg-green-500/10 text-green-500 border-green-500/20";
    case "Oczekuje":
      return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const Orders = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Moje Zamówienia</h1>
        <p className="text-muted-foreground">Zarządzaj swoimi zamówieniami i śledź ich status</p>
      </div>

      <div className="grid gap-4">
        {mockOrders.map((order) => (
          <Card key={order.id} className="border-border/50 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-1">{order.packageName}</CardTitle>
                  <CardDescription>Zamówienie #{order.id}</CardDescription>
                </div>
                <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Data zamówienia:</span>
                  <span className="font-medium">{order.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Termin realizacji:</span>
                  <span className="font-medium">{order.deliveryDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Filmów:</span>
                  <span className="font-medium">{order.videos}</span>
                </div>
              </div>
              <Button 
                className="w-full md:w-auto"
                onClick={() => navigate(`/panel/zamowienia/${order.id}`)}
              >
                Zobacz szczegóły
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Orders;
