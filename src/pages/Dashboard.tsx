import { useEffect } from "react";
import { useLocation, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Package, ShoppingBag, Settings, LogOut } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import Orders from "./dashboard/Orders";
import Packages from "./dashboard/Packages";
import AccountSettings from "./dashboard/AccountSettings";
import OrderDetails from "./dashboard/OrderDetails";

const menuItems = [
  { title: "Moje Zamówienia", path: "/panel/zamowienia", icon: ShoppingBag },
  { title: "Moje Pakiety", path: "/panel/pakiety", icon: Package },
  { title: "Ustawienia Konta", path: "/panel/ustawienia", icon: Settings },
];

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isLoading } = useAuth();
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground">Ładowanie...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 bg-card/30 backdrop-blur-sm border-r border-border flex flex-col z-10">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <NavLink to="/">
            <h1 className="text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity">
              <span className="text-gradient">Shortz.app</span>
            </h1>
          </NavLink>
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
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{user.email}</div>
              <div className="text-xs text-muted-foreground truncate">Klient</div>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start text-muted-foreground hover:text-foreground"
            size="sm"
            onClick={logout}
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
            <Route path="/" element={<Navigate to="/panel/zamowienia" replace />} />
            <Route path="/zamowienia" element={<Orders />} />
            <Route path="/zamowienia/:orderId" element={<OrderDetails />} />
            <Route path="/pakiety" element={<Packages />} />
            <Route path="/ustawienia" element={<AccountSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
