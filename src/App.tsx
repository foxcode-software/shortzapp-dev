import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { ChatbotProvider } from "./contexts/ChatbotContext";
import { AuthProvider } from "./contexts/AuthContext";
import Index from "./pages/Index";
import PricingPage from "./pages/Pricing";
import CustomPackage from "./pages/CustomPackage";
import FAQ from "./pages/FAQ";
import Portfolio from "./pages/Portfolio";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import EditorDashboard from "./pages/EditorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
import Chatbot from "./components/Chatbot";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
      <TooltipProvider>
        <AuthProvider>
          <ChatbotProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/cennik" element={<PricingPage />} />
                <Route path="/konfigurator" element={<CustomPackage />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/panel/*" element={<Dashboard />} />
                <Route path="/panel-montazysty/*" element={<EditorDashboard />} />
                <Route path="/panel-admin/*" element={<AdminDashboard />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Chatbot />
            </BrowserRouter>
          </ChatbotProvider>
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
