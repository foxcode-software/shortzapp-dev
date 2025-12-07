import { useEffect } from "react";
import { useLocation, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Package, Settings, LogOut, Video } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import EditorOrders from "./editor-dashboard/EditorOrders";
import EditorOrderDetails from "./editor-dashboard/EditorOrderDetails";
import EditorSettings from "./editor-dashboard/EditorSettings";

// Mock editor data - w przyszłości z auth
const mockEditor = {
  name: "Anna Kowalska",
  email: "anna.kowalska@shortz.app",
  specialization: "Montaż reklamowy i social media",
};

const menuItems = [
  { title: "Moje Zlecenia", path: "/panel-montazysty/zlecenia", icon: Video },
  { title: "Ustawienia", path: "/panel-montazysty/ustawienia", icon: Settings },
];

const EditorDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    // W przyszłości: logout logic
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-card/30 backdrop-blur-sm border-r border-border flex flex-col z-10">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <h1 className="text-2xl font-bold">
            <span className="text-gradient">Shortz.app</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">Panel Montażysty</p>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg
                transition-all duration-200
                hover:bg-accent/50
                ${isActive(item.path) ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground"}
              `}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">{item.title}</span>
            </NavLink>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center text-sm font-bold text-primary-foreground">
              {mockEditor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{mockEditor.name}</div>
              <div className="text-xs text-muted-foreground truncate">{mockEditor.email}</div>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-foreground"
            size="sm"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Wyloguj
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen overflow-auto">
        <div className="container mx-auto p-6 max-w-7xl">
          <Routes>
            <Route path="/" element={<Navigate to="/panel-montazysty/zlecenia" replace />} />
            <Route path="/zlecenia" element={<EditorOrders />} />
            <Route path="/zlecenia/:orderId" element={<EditorOrderDetails />} />
            <Route path="/ustawienia" element={<EditorSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default EditorDashboard;
