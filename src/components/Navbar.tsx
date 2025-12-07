import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/">
              <h1 className="text-2xl font-bold cursor-pointer">
                <span className="text-gradient">Shortz</span>
              </h1>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#services" className="text-muted-foreground hover:text-foreground transition-colors">Oferta</a>
            <Link to="/portfolio" className="text-muted-foreground hover:text-foreground transition-colors">
              Portfolio
            </Link>
            <Link to="/faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
            <Link to="/cennik" className="text-muted-foreground hover:text-foreground transition-colors">Cennik</Link>
            <Link to="/panel">
              <Button className="gradient-bg glow-primary hover:scale-105 transition-transform">Panel klienta</Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button className="text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden py-4 space-y-4 animate-slide-up">
            <a href="/#services" className="block text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)}>
              Oferta
            </a>
            <Link to="/portfolio" className="block text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)}>
              Portfolio
            </Link>
            <Link to="/faq" className="block text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)}>
              FAQ
            </Link>
            <Link to="/cennik" className="block text-muted-foreground hover:text-foreground transition-colors" onClick={() => setIsMenuOpen(false)}>
              Cennik
            </Link>
            <Link to="/panel" className="block" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full gradient-bg glow-primary">
                Panel klienta
              </Button>
            </Link>
          </div>}
      </div>
    </nav>;
};
export default Navbar;