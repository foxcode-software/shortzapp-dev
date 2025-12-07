import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Video, Share2, Sparkles } from "lucide-react";
const videoEditingPlans = [{
  name: "Start",
  price: "999",
  period: "miesięcznie",
  description: "Montaż + podstawowe Social Media",
  features: ["4 wideo miesięcznie (do 60s)", "Publikacja na 2 platformach", "Podstawowa edycja", "Harmonogram postów", "Analiza statystyk", "2 rundy poprawek", "Dostawa w 72h", "HD 1080p"],
  popular: false
}, {
  name: "Grow",
  price: "2499",
  period: "miesięcznie",
  description: "Pełne prowadzenie Social Media",
  features: ["12 wideo miesięcznie (do 3 min)", "Publikacja na 4 platformach", "Zaawansowana edycja + VFX", "Strategia contentu", "Community management", "Optymalizacja pod algorytmy", "4 rundy poprawek", "Dostawa w 48h", "4K Ultra HD", "Raportowanie wyników"],
  popular: true
}, {
  name: "Scale",
  price: "4999",
  period: "miesięcznie",
  description: "Kompleksowy marketing wideo",
  features: ["30 wideo miesięcznie", "Wszystkie platformy", "Dedykowany zespół", "Strategia virala", "Influencer outreach", "Paid ads management", "A/B testing", "Priorytetowa realizacja", "8K + RAW files", "Analityka zaawansowana", "Wsparcie 24/7"],
  popular: false
}];
const socialMediaPlans = [{
  name: "Starter",
  price: "199",
  period: "za wideo",
  description: "Idealny dla początkujących twórców",
  features: ["1 wideo (do 60s)", "Podstawowa edycja", "Korekta kolorów", "2 rundy poprawek", "Dostawa w 72h", "HD 1080p"],
  popular: false
}, {
  name: "Pro",
  price: "499",
  period: "za wideo",
  description: "Dla profesjonalnych twórców",
  features: ["1 wideo (do 3 min)", "Zaawansowana edycja", "Profesjonalna koloryzacja", "Efekty wizualne VFX", "Animacje i grafiki", "4 rundy poprawek", "Dostawa w 48h", "4K Ultra HD"],
  popular: true
}, {
  name: "Premium",
  price: "1499",
  period: "miesięcznie",
  description: "Pakiet dla marek i influencerów",
  features: ["10 wideo miesięcznie", "Nielimitowane poprawki", "Dedykowany edytor", "Priorytetowa realizacja", "Strategia virala", "Social media optimization", "Dostawa w 24h", "8K + RAW files", "Wsparcie 24/7"],
  popular: false
}];
const PricingCard = ({
  plan,
  index
}: {
  plan: typeof videoEditingPlans[0];
  index: number;
}) => <Card key={index} className={`relative p-8 bg-card border-border hover:scale-105 transition-all duration-300 ${plan.popular ? 'border-primary glow-primary' : ''}`}>
    {plan.popular && <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
        <span className="gradient-bg px-4 py-1 rounded-full text-sm font-semibold glow-primary">
          Najpopularniejszy
        </span>
      </div>}

    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <p className="text-muted-foreground text-sm">{plan.description}</p>
      </div>

      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold text-gradient">{plan.price}</span>
          <span className="text-muted-foreground">PLN</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">{plan.period}</p>
      </div>

      <ul className="space-y-3">
        {plan.features.map((feature, i) => <li key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-sm">{feature}</span>
          </li>)}
      </ul>

      <Button className={`w-full ${plan.popular ? 'gradient-bg glow-primary' : 'bg-card border-2 border-border hover:border-primary'}`} size="lg">
        Wybierz Plan
      </Button>
    </div>
  </Card>;
const Pricing = () => {
  return <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12 space-y-4 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold">
            Kupując pakiet, <span className="text-gradient">oszczędzasz!</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Wybierz plan dopasowany do Twoich potrzeb
          </p>
        </div>

        {/* Konfigurator Indywidualny */}
        <div className="max-w-4xl mx-auto mb-16 animate-fade-in">
          <Card className="relative overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-card to-card/50 backdrop-blur">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="relative p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-center sm:text-left space-y-3">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <Sparkles className="w-6 h-6 text-primary" />
                    <h3 className="text-2xl sm:text-3xl font-bold">
                      Stwórz <span className="text-gradient">Własny Pakiet</span>
                    </h3>
                  </div>
                  <p className="text-muted-foreground max-w-lg">
                    Dopasuj liczbę filmów, regularność publikacji i dodatkowe usługi. 
                    Oszczędzaj więcej niż przy pojedynczych zleceniach.
                  </p>
                </div>
                <Link to="/konfigurator">
                  <Button size="lg" className="gradient-bg glow-primary text-lg hover:scale-105 transition-transform whitespace-nowrap">Stwórz pakiet</Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Separator LUB */}
        <div className="flex items-center justify-center gap-4 mb-12 max-w-2xl mx-auto">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="text-2xl font-bold text-muted-foreground px-4">LUB</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <Tabs defaultValue="video" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 mb-12 h-auto p-1 bg-muted/50 backdrop-blur">
            <TabsTrigger value="video" className="text-base py-3 data-[state=active]:bg-card data-[state=active]:shadow-lg data-[state=active]:glow-primary transition-all">
              <Video className="w-5 h-5 mr-2" />
              Montaż Wideo
            </TabsTrigger>
            <TabsTrigger value="social" className="text-base py-3 data-[state=active]:bg-card data-[state=active]:shadow-lg data-[state=active]:glow-primary transition-all">
              <Share2 className="w-5 h-5 mr-2" />
              Social Media
            </TabsTrigger>
          </TabsList>

          <TabsContent value="video" className="mt-0">
            <div className="grid md:grid-cols-3 gap-8">
              {socialMediaPlans.map((plan, index) => <PricingCard plan={plan} index={index} />)}
            </div>
          </TabsContent>

          <TabsContent value="social" className="mt-0">
            <div className="grid md:grid-cols-3 gap-8">
              {videoEditingPlans.map((plan, index) => <PricingCard plan={plan} index={index} />)}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>;
};
export default Pricing;