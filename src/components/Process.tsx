import { Settings, Upload, Wand2, CheckCircle2 } from "lucide-react";
const steps = [{
  icon: <Settings className="w-8 h-8" />,
  title: "1. Konfigurator",
  description: "To tutaj zaczyna się Twój pomysł. Użyj naszego inteligentnego konfiguratora, aby precyzyjnie \"wyklikać\" swój idealny film."
}, {
  icon: <Upload className="w-8 h-8" />,
  title: "2. Prześlij materiały",
  description: "Opłać zamówienie i wgraj swoje pliki na dedykowaną chmurę w swoim panelu klienta."
}, {
  icon: <Wand2 className="w-8 h-8" />,
  title: "3. Edycja",
  description: "Nasz system inteligentnie przydziela zlecenie do specjalisty. Montażysta zaczyna pracę nad Twoim filmem."
}, {
  icon: <CheckCircle2 className="w-8 h-8" />,
  title: "4. Gotowe!",
  description: "Pobierz gotowy film. Jeśli wybrałeś pakiet SM, nasz specjalista dodatkowo opublikuje go na Twoich kontach."
}];
const Process = () => {
  return <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold">
            Jak To <span className="text-gradient">Działa?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Prosty proces montażu w 4 krokach!                                                                        
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => <div key={index} className="relative">
              {/* Connecting line */}
              {index < steps.length - 1 && <div className="hidden lg:block absolute top-16 left-full w-full h-[2px] z-0">
                  {/* Stała linia ze zwężeniem */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-primary/30" style={{
              clipPath: 'polygon(0 50%, 5% 0, 100% 0, 100% 100%, 5% 100%)'
            }} />
                  {/* Płynący efekt światła z opóźnieniem dla kolejności */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent animate-arrow-flow blur-[2px]" style={{
              backgroundSize: '50% 100%',
              animationDelay: `${index * 1}s`
            }} />
                </div>}
              
              <div className="relative z-10 space-y-4">
                <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center glow-primary mx-auto">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-center">{step.title}</h3>
                <p className="text-muted-foreground text-center">{step.description}</p>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default Process;