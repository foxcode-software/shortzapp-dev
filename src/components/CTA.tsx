import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useChatbot } from "@/contexts/ChatbotContext";
const CTA = () => {
  const { openChatbot } = useChatbot();
  
  return <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] gradient-bg opacity-20 rounded-full blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            Doświadcz innowacji <span className="text-gradient">w montażu</span> Twoich filmów.
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dołącz do setek zadowolonych twórców, którzy rozwijają swoje kanały dzięki naszemu profesjonalnemu wsparciu.    
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="gradient-bg glow-primary text-lg hover:scale-105 transition-transform">
              Konfigurator
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="text-lg border-2 hover:bg-card transition-colors" onClick={openChatbot}>
              <MessageSquare className="mr-2" size={20} />
              Zapytaj Asystenta AI
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">210+</div>
              <div className="text-sm text-muted-foreground">Zadowolonych Klientów</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">2M+</div>
              <div className="text-sm text-muted-foreground">Wyświetleń Wideo</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-gradient">24h</div>
              <div className="text-sm text-muted-foreground">Średni Czas Realizacji</div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default CTA;