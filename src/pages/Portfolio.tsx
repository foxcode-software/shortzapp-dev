import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { 
  Play,
  TrendingUp,
  Sparkles,
  Video,
  Megaphone,
  Music2,
  Church,
  Cake
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const Portfolio = () => {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Rolki");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const videos = [
    {
      title: "Fitness Challenge Reel",
      category: "Rolki",
      platform: "Instagram Reels",
      thumbnail: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=1200&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Video,
      gradient: "from-purple-500/20 to-pink-500/20",
      tags: ["Dynamiczny", "Efekty VFX", "Rytmiczny"],
      description: "Energetyczna rolka z dynamicznymi przejściami zsynchronizowanymi z beatem.",
      format: "9:16"
    },
    {
      title: "Przepis Kulinarny",
      category: "Rolki",
      platform: "TikTok",
      thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=1200&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Video,
      gradient: "from-purple-500/20 to-pink-500/20",
      tags: ["Apetyczny", "Napisy", "Tempo"],
      description: "Krótka, dynamiczna rolka kulinarna z przejściami i tekstami instrukcyjnymi.",
      format: "9:16"
    },
    {
      title: "Daily Vlog Short",
      category: "Rolki",
      platform: "YouTube Shorts",
      thumbnail: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=1200&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Video,
      gradient: "from-purple-500/20 to-pink-500/20",
      tags: ["Lifestyle", "Naturalny", "Szybkie tempo"],
      description: "Vlogowa rolka pokazująca dzień z życia w dynamicznym montażu.",
      format: "9:16"
    },
    {
      title: "Kampania Produktowa",
      category: "Filmy Reklamowe",
      platform: "YouTube",
      thumbnail: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Megaphone,
      gradient: "from-blue-500/20 to-cyan-500/20",
      tags: ["Profesjonalny", "Elegancki", "Animacje"],
      description: "Kampania reklamowa produktu z eleganckimi animacjami i profesjonalną kolorystyką.",
      format: "16:9"
    },
    {
      title: "Spot Telewizyjny",
      category: "Filmy Reklamowe",
      platform: "TV / Web",
      thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Megaphone,
      gradient: "from-blue-500/20 to-cyan-500/20",
      tags: ["Kinowy", "Storytelling", "Kolorystyka"],
      description: "30-sekundowy spot reklamowy z narracyjnym montażem i profesjonalnym gradingiem.",
      format: "16:9"
    },
    {
      title: "Muzyczny Klip",
      category: "Teledyski",
      platform: "YouTube",
      thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Music2,
      gradient: "from-violet-500/20 to-fuchsia-500/20",
      tags: ["Beat Sync", "Efekty specjalne", "Artystyczny"],
      description: "Teledysk z perfekcyjną synchronizacją z muzyką i efektami wizualnymi.",
      format: "16:9"
    },
    {
      title: "Rap Video",
      category: "Teledyski",
      platform: "YouTube",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Music2,
      gradient: "from-violet-500/20 to-fuchsia-500/20",
      tags: ["Urban", "Dynamiczny", "Efekty"],
      description: "Energetyczny teledysk rapowy z szybkimi cięciami i efektami wizualnymi.",
      format: "16:9"
    },
    {
      title: "Film Ślubny - Anna i Marcin",
      category: "Wesela",
      platform: "Prywatne",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Church,
      gradient: "from-rose-500/20 to-pink-500/20",
      tags: ["Romantyczny", "Emocjonalny", "Cinematic"],
      description: "Piękny film ślubny uchwycający najważniejsze chwile wyjątkowego dnia.",
      format: "16:9"
    },
    {
      title: "Klip Weselny - Highlights",
      category: "Wesela",
      platform: "Prywatne",
      thumbnail: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Church,
      gradient: "from-rose-500/20 to-pink-500/20",
      tags: ["Dynamiczny", "Wesele", "Best moments"],
      description: "Dynamiczne highlights z wesela - najlepsze momenty w 3-minutowym montażu.",
      format: "16:9"
    },
    {
      title: "18 Urodziny - Film Okolicznościowy",
      category: "Filmy Okolicznościowe",
      platform: "Prywatne",
      thumbnail: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Cake,
      gradient: "from-amber-500/20 to-orange-500/20",
      tags: ["Młodzieżowy", "Energiczny", "Wspomnienia"],
      description: "Energetyczny film urodzinowy z najlepszymi momentami z imprezy.",
      format: "16:9"
    },
    {
      title: "Chrzest Święty - Rodzinne Video",
      category: "Filmy Okolicznościowe",
      platform: "Prywatne",
      thumbnail: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=1200&h=675&fit=crop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      icon: Cake,
      gradient: "from-amber-500/20 to-orange-500/20",
      tags: ["Rodzinny", "Delikatny", "Emocjonalny"],
      description: "Wzruszający film z chrztu świętego z pięknymi chwilami ceremonii.",
      format: "16:9"
    }
  ];

  const categories = [
    { name: "Rolki", icon: Video, gradient: "from-purple-500/20 to-pink-500/20" },
    { name: "Filmy Reklamowe", icon: Megaphone, gradient: "from-blue-500/20 to-cyan-500/20" },
    { name: "Teledyski", icon: Music2, gradient: "from-violet-500/20 to-fuchsia-500/20" },
    { name: "Wesela", icon: Church, gradient: "from-rose-500/20 to-pink-500/20" },
    { name: "Filmy Okolicznościowe", icon: Cake, gradient: "from-amber-500/20 to-orange-500/20" }
  ];

  const filteredVideos = videos.filter(video => video.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Nasze Realizacje</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Galeria <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Odkryj nasze najlepsze projekty montażowe z różnych kategorii
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
            {categories.map((category) => {
              const CategoryIcon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all ${
                    selectedCategory === category.name
                      ? "gradient-bg text-white glow-primary scale-105"
                      : "bg-card/50 text-muted-foreground hover:bg-card border border-border hover:border-primary/50"
                  }`}
                >
                  <CategoryIcon className="w-4 h-4" />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Results Counter */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="text-sm">
              {filteredVideos.length} {filteredVideos.length === 1 ? 'projekt' : 'projektów'}
            </Badge>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVideos.map((video, index) => {
              const videoIndex = videos.indexOf(video);
              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredCard(videoIndex)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedVideo(videoIndex)}
                  className="group relative cursor-pointer"
                >
                  {/* Card Container */}
                  <div className="relative rounded-2xl overflow-hidden border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-primary/50">
                    {/* Thumbnail */}
                    <div className={`relative ${video.format === '9:16' ? 'aspect-[9/16]' : 'aspect-[16/9]'} overflow-hidden`}>
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`p-4 rounded-full bg-primary backdrop-blur-sm transition-all duration-300 ${hoveredCard === videoIndex ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
                          <Play className="w-8 h-8 text-white fill-white" />
                        </div>
                      </div>

                      {/* Bottom Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <Badge className="bg-background/80 backdrop-blur-sm text-xs mb-2">
                          {video.platform}
                        </Badge>
                        <h3 className="font-bold text-lg text-white mb-2 line-clamp-2">
                          {video.title}
                        </h3>
                        
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {video.tags.slice(0, 3).map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs bg-background/60 backdrop-blur-sm">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${video.gradient}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center p-8 rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-primary/0 backdrop-blur-sm animate-fade-in">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
            <h3 className="text-3xl font-bold mb-3">
              Chcesz, aby Twoje wideo wyglądało tak dobrze?
            </h3>
            <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto">
              Dołącz do setek zadowolonych twórców, którzy zaufali naszemu profesjonalnemu montażowi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/cennik"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 gradient-bg glow-primary rounded-lg font-semibold text-lg hover:scale-105 transition-transform"
              >
                <Sparkles className="w-5 h-5" />
                Zamów Swój Montaż
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Video Detail Modal */}
      <Dialog open={selectedVideo !== null} onOpenChange={() => setSelectedVideo(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedVideo !== null && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${videos[selectedVideo].gradient}`}>
                    {(() => {
                      const Icon = videos[selectedVideo].icon;
                      return <Icon className="w-6 h-6 text-primary" />;
                    })()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline">
                        {videos[selectedVideo].category}
                      </Badge>
                      <Badge>
                        {videos[selectedVideo].platform}
                      </Badge>
                    </div>
                    <DialogTitle className="text-2xl">
                      {videos[selectedVideo].title}
                    </DialogTitle>
                  </div>
                </div>
              </DialogHeader>

              {/* Video Player */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-6">
                <iframe
                  src={videos[selectedVideo].videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Description */}
              <DialogDescription className="text-base text-foreground mb-6">
                {videos[selectedVideo].description}
              </DialogDescription>

              {/* All Tags */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground">Style Montażu</h4>
                <div className="flex flex-wrap gap-2">
                  {videos[selectedVideo].tags.map((tag, i) => (
                    <Badge key={i} variant="secondary" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <a 
                href="/cennik"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 gradient-bg glow-primary rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                <Sparkles className="w-4 h-4" />
                Zamów Podobny Montaż
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Portfolio;
