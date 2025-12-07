import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
const Footer = () => {
  return <footer className="bg-card border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="text-gradient">Shortz</span>
              <span className="text-foreground">.video</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Innowacja w montażu filmów.      
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Usługi</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground transition-colors">Edycja Wideo</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Koloryzacja</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Efekty Wizualne</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Social Media</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Firma</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">O Nas</a></li>
              <li><a href="#portfolio" className="hover:text-foreground transition-colors">Portfolio</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Cennik</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Pomoc</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Wsparcie</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Polityka Prywatności</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Regulamin</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 VideoCreative. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;