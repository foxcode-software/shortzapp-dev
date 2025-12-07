import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Clock, Video, User, ArrowRight } from "lucide-react";

// Mock orders assigned to editor
const mockOrders = [
  {
    id: "ORD-001",
    clientName: "Jan Kowalski",
    packageName: "Pakiet Pro",
    status: "in_progress",
    assignedDate: "2024-01-16",
    deadline: "2024-01-22",
    videos: 8,
    videosCompleted: 3,
    priority: "normal",
  },
  {
    id: "ORD-002",
    clientName: "Maria Nowak",
    packageName: "Pakiet Standard",
    status: "assigned",
    assignedDate: "2024-01-17",
    deadline: "2024-01-24",
    videos: 4,
    videosCompleted: 0,
    priority: "high",
  },
  {
    id: "ORD-003",
    clientName: "Piotr Wiśniewski",
    packageName: "Pakiet Premium",
    status: "in_review",
    assignedDate: "2024-01-14",
    deadline: "2024-01-20",
    videos: 12,
    videosCompleted: 12,
    priority: "normal",
  },
];

const statusConfig = {
  assigned: { label: "Nowe zlecenie", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  in_progress: { label: "W trakcie", color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
  in_review: { label: "Do akceptacji", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" },
};

const priorityConfig = {
  high: { label: "Pilne", color: "bg-red-500/10 text-red-500 border-red-500/20" },
  normal: { label: "Normalne", color: "bg-gray-500/10 text-gray-500 border-gray-500/20" },
};

const EditorOrders = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Moje Zlecenia</h1>
        <p className="text-muted-foreground mt-2">
          Zarządzaj przypisanymi projektami i komunikuj się z klientami
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aktywne zlecenia</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockOrders.filter(o => o.status !== "in_review").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Do akceptacji</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockOrders.filter(o => o.status === "in_review").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ukończone filmy</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockOrders.reduce((sum, o) => sum + o.videosCompleted, 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders List */}
      <div className="grid gap-4">
        {mockOrders.map((order) => (
          <Card key={order.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold">{order.packageName}</h3>
                    <Badge className={`${statusConfig[order.status as keyof typeof statusConfig]?.color} border`}>
                      {statusConfig[order.status as keyof typeof statusConfig]?.label}
                    </Badge>
                    <Badge className={`${priorityConfig[order.priority as keyof typeof priorityConfig]?.color} border`}>
                      {priorityConfig[order.priority as keyof typeof priorityConfig]?.label}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>Klient: {order.clientName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4" />
                      <span>Postęp: {order.videosCompleted}/{order.videos} filmów</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>Deadline: {new Date(order.deadline).toLocaleDateString('pl-PL')}</span>
                    </div>
                  </div>

                  <div className="text-sm">
                    <span className="text-muted-foreground">ID zamówienia: </span>
                    <span className="font-mono">{order.id}</span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate(`/panel-montazysty/zlecenia/${order.id}`)}
                  className="ml-4"
                >
                  Szczegóły
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EditorOrders;
