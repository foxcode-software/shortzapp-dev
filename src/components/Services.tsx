import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
const services = [{
  title: "Rolki",
  description: "TikTok, Instagram Reels, YouTube Shorts - dynamiczne, krótkie filmy dopasowane do social media.",
  slug: "rolki",
  gradient: "from-purple-500/20 via-pink-500/20 to-red-500/20"
}, {
  title: "Filmy Reklamowe",
  description: "Profesjonalne materiały promocyjne i reklamowe dla Twojej marki lub produktu.",
  slug: "reklamowe",
  gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20"
}, {
  title: "Teledyski",
  description: "Artystyczne wizualizacje muzyczne z profesjonalną edycją i efektami specjalnymi.",
  slug: "teledyski",
  gradient: "from-violet-500/20 via-purple-500/20 to-fuchsia-500/20"
}, {
  title: "Wesela",
  description: "Piękne, emocjonalne filmy ślubne uchwycające najważniejsze chwile Waszego dnia.",
  slug: "wesela",
  gradient: "from-rose-500/20 via-pink-500/20 to-red-500/20"
}, {
  title: "Filmy Okolicznościowe",
  description: "Urodziny, komunie, chrzty i inne wyjątkowe wydarzenia uwiecznione na zawsze.",
  slug: "okolicznosciowe",
  gradient: "from-amber-500/20 via-orange-500/20 to-yellow-500/20"
}];
const Services = () => {
  return <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl -z-10 animate-float" style={{
      animationDelay: '2s'
    }} />
      
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold">
            Co chcesz <span className="text-gradient">zmontować?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Przesuń i wybierz rodzaj filmu
          </p>
        </div>

        <Carousel opts={{
        align: "start",
        loop: true
      }} className="w-full max-w-6xl mx-auto">
          <CarouselContent className="-ml-4">
            {services.map((service, index) => <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="relative h-[280px] overflow-hidden group border-2 border-border/30 bg-gradient-to-br from-card via-card to-card/80 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(var(--primary)_/_0.3),0_20px_50px_rgba(0,0,0,0.4)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative h-full p-6 flex flex-col">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <Link to={`/konfigurator/${service.slug}`} className="absolute bottom-4 right-4 text-primary hover:text-primary-foreground transition-all flex items-center gap-2 text-xs font-semibold z-10 bg-primary/10 hover:bg-primary px-3 py-1.5 rounded-full">
                      Skonfiguruj
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                    
                    <div className="flex-grow flex flex-col justify-center">
                      <div className="mb-4">
                        <div className="w-12 h-1 bg-gradient-to-r from-primary to-primary/20 mb-4 group-hover:w-20 transition-all duration-500 rounded-full" />
                        <h3 className="text-3xl font-bold mb-4 group-hover:text-primary transition-all duration-300 tracking-tight">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed group-hover:text-foreground transition-colors">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </CarouselItem>)}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-16 w-14 h-14 bg-card border-2 border-primary/30 hover:bg-primary hover:border-primary hover:text-primary-foreground shadow-lg" />
          <CarouselNext className="hidden md:flex -right-16 w-14 h-14 bg-card border-2 border-primary/30 hover:bg-primary hover:border-primary hover:text-primary-foreground shadow-lg" />
        </Carousel>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Przesuń strzałkami lub gestem na ekranie dotykowym
        </p>
      </div>
    </section>;
};
export default Services;