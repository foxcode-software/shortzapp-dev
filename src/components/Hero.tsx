import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroPhone from "@/assets/hero-phone.jpg";
const Hero = () => {
  return <section className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background gradients */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{
      animationDelay: '2s'
    }} />
      
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-slide-up">
          <div className="inline-block px-4 py-2 bg-card rounded-full border border-border">
            <span className="text-sm text-muted-foreground">Ponad 1000+ wykonanych projektów</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">Wyklikaj Swój<span className="text-gradient"> Profesjonalny </span>Film
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-xl">Poznaj pierwszy w Polsce konfigurator montażu filmów. Wybierz styl, dodaj pliki i odbierz gotowy materiał 
– nawet w 24h. Bez czekania na wycenę.</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="gradient-bg glow-primary text-lg hover:scale-105 transition-transform">SKONFIGURUJ SWÓJ MONTAŻ<ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="text-lg border-2 hover:bg-card transition-colors" asChild>
              <Link to="/cennik">Kup pakiet</Link>
            </Button>
          </div>

        </div>

        {/* Interactive 3D Phone Carousel */}
        <div className="relative flex justify-center items-center h-[700px] perspective-1000">
          {/* Left Phone - Blurred Background */}
          <div className="absolute left-0 w-[280px] h-[580px] bg-card/60 rounded-[2.5rem] border-4 border-muted/50 shadow-xl overflow-hidden transform -rotate-y-45 -translate-x-16 scale-85 opacity-60 blur-sm">
            <img src={heroPhone} alt="Video preview" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-8 h-8 text-foreground ml-1" />
              </div>
            </div>
          </div>

          {/* Center Phone - Main Focus */}
          <div className="relative z-10 animate-float">
            <div className="relative w-[320px] h-[650px] bg-card rounded-[3rem] border-8 border-muted shadow-2xl glow-phone overflow-hidden">
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-background rounded-b-3xl z-10" />
              
              {/* Phone content */}
              <div className="relative w-full h-full overflow-hidden rounded-[2.5rem]">
                <img src={heroPhone} alt="Video preview on mobile" className="w-full h-full object-cover" />
                
                {/* Video UI overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <div className="flex justify-between items-start">
                    <div className="bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                      LIVE
                    </div>
                    <div className="text-foreground">⋯</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-background/50 backdrop-blur-sm rounded-lg p-3 space-y-1">
                      <p className="text-sm font-semibold">@username</p>
                      <p className="text-xs text-muted-foreground">Niesamowita plaża! 🏖️ #podróże #wideo</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4">
                        <div className="flex items-center gap-1">
                          <span className="text-xl">❤️</span>
                          <span className="text-xs">250.5K</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-xl">💬</span>
                          <span className="text-xs">4.2K</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xl">🔖</span>
                        <span className="text-xs">892</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 gradient-bg rounded-2xl shadow-lg glow-primary flex items-center justify-center rotate-12 animate-float" style={{
            animationDelay: '1s'
          }}>
              <span className="text-3xl">✨</span>
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 gradient-bg-secondary rounded-2xl shadow-lg glow-secondary flex items-center justify-center -rotate-12 animate-float" style={{
            animationDelay: '3s'
          }}>
              <span className="text-2xl">🎬</span>
            </div>
          </div>

          {/* Right Phone - Blurred Background */}
          <div className="absolute right-0 w-[280px] h-[580px] bg-card/60 rounded-[2.5rem] border-4 border-muted/50 shadow-xl overflow-hidden transform rotate-y-45 translate-x-16 scale-[0.4] opacity-40 blur-md">
            <img src={heroPhone} alt="Video preview" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center">
                <Play className="w-8 h-8 text-foreground ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;