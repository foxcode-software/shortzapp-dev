import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const portfolioItems = [{
  views: "2.5M",
  category: "TikTok",
  title: "Viral Dance Challenge"
}, {
  views: "1.8M",
  category: "YouTube Shorts",
  title: "Product Review"
}, {
  views: "3.2M",
  category: "Instagram Reels",
  title: "Travel Vlog"
}, {
  views: "980K",
  category: "TikTok",
  title: "Comedy Sketch"
}, {
  views: "1.5M",
  category: "YouTube",
  title: "Tutorial Video"
}, {
  views: "2.1M",
  category: "Instagram",
  title: "Lifestyle Content"
}];

const Portfolio = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const handlePrev = () => {
    setCurrentIndex(prev => prev === 0 ? portfolioItems.length - 1 : prev - 1);
  };
  const handleNext = () => {
    setCurrentIndex(prev => prev === portfolioItems.length - 1 ? 0 : prev + 1);
  };
  return <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute bottom-0 right-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold">
                  Poczuj efekt <span className="text-gradient">montażu</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Zobacz projekty, które osiągnęły miliony wyświetleń
          </p>
        </div>

        {/* Roll Carousel */}
        <div className="relative mb-12 h-[600px] flex items-center justify-center overflow-hidden">
          {/* Navigation Buttons */}
          <Button onClick={handlePrev} variant="ghost" size="icon" className="absolute left-4 z-20 bg-card/80 backdrop-blur-sm hover:bg-card hover:scale-110 transition-all">
            <ChevronLeft className="w-6 h-6" />
          </Button>

          {/* Cards Container - centered */}
          <div className="relative w-full h-full flex items-center justify-center">
            {portfolioItems.map((item, index) => {
            const offset = index - currentIndex;
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;
            if (!isVisible) return null;
            return <Card key={index} onClick={() => setCurrentIndex(index)} className={`
                    absolute overflow-hidden cursor-pointer bg-card border-border transition-all duration-500
                    ${isCenter ? 'scale-100 opacity-100 blur-0 z-10 border-primary shadow-2xl' : 'scale-75 opacity-40 blur-sm hover:opacity-60 hover:scale-80'}
                  `} style={{
              width: '280px',
              left: '50%',
              transform: `translateX(calc(-50% + ${offset * 320}px)) scale(${isCenter ? 1 : 0.75})`
            }}>
                  {/* Video placeholder with gradient */}
                  <div className="aspect-[9/16] gradient-bg relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                    
                    {/* Play button overlay */}
                    {isCenter && <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <div className="w-16 h-16 rounded-full bg-background/90 flex items-center justify-center glow-primary">
                          <Play className="w-8 h-8 text-primary" fill="currentColor" />
                        </div>
                      </div>}

                    {/* Video info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                      <div className="inline-block px-3 py-1 bg-card/80 backdrop-blur-sm rounded-full text-xs font-semibold">
                        {item.category}
                      </div>
                      <h3 className="text-base font-bold">{item.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xl">👁️</span>
                        <span className="text-xs font-semibold text-gradient">{item.views} wyświetleń</span>
                      </div>
                    </div>
                  </div>
                </Card>;
          })}
          </div>

          <Button onClick={handleNext} variant="ghost" size="icon" className="absolute right-4 z-20 bg-card/80 backdrop-blur-sm hover:bg-card hover:scale-110 transition-all">
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Dots indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {portfolioItems.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`w-2 h-2 rounded-full transition-all ${index === currentIndex ? 'bg-primary w-8' : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'}`} />)}
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" className="gradient-bg glow-primary hover:scale-105 transition-transform">
            Zobacz Więcej Projektów
          </Button>
        </div>
      </div>
    </section>;
};

export default Portfolio;