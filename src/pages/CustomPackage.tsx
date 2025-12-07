import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Video, 
  Share2, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ArrowLeft,
  Zap,
  TrendingUp,
  Users,
  BarChart3,
  ArrowRight
} from "lucide-react";

type PackageType = "video" | "combo" | null;

interface PackageConfig {
  type: PackageType;
  videosPerMonth: number;
  videoDuration: number;
  postsPerWeek: number;
  platforms: string[];
  features: string[];
  turnaroundTime: string;
  quality: string;
}

const platformOptions = [
  { id: "instagram", name: "Instagram", icon: Share2 },
  { id: "tiktok", name: "TikTok", icon: Video },
  { id: "youtube", name: "YouTube", icon: Video },
  { id: "facebook", name: "Facebook", icon: Share2 },
  { id: "linkedin", name: "LinkedIn", icon: Users },
  { id: "twitter", name: "Twitter/X", icon: TrendingUp },
];

const videoFeatureOptions = [
  { id: "basic_edit", name: "Podstawowa edycja", price: 0 },
  { id: "advanced_edit", name: "Zaawansowana edycja + VFX", price: 500 },
  { id: "color_grading", name: "Profesjonalna koloryzacja", price: 300 },
  { id: "animations", name: "Animacje i grafiki", price: 400 },
  { id: "subtitles", name: "Napisy w wielu językach", price: 200 },
];

const socialFeatureOptions = [
  { id: "content_creation", name: "Tworzenie treści", price: 0 },
  { id: "content_strategy", name: "Strategia contentu", price: 800 },
  { id: "community_management", name: "Community management", price: 600 },
  { id: "analytics", name: "Analityka zaawansowana", price: 400 },
  { id: "seo_optimization", name: "Optymalizacja pod algorytmy", price: 500 },
  { id: "paid_campaigns", name: "Kampanie płatne", price: 700 },
];

const CustomPackage = () => {
  const [config, setConfig] = useState<PackageConfig>({
    type: null,
    videosPerMonth: 5,
    videoDuration: 60,
    postsPerWeek: 5,
    platforms: ["instagram"],
    features: ["basic_edit"],
    turnaroundTime: "72h",
    quality: "1080p",
  });

  const calculatePrice = useMemo(() => {
    if (!config.type) return { subtotal: 0, discount: 0, final: 0, discountPercent: 0 };

    let basePrice = 0;
    
    if (config.type === "video") {
      basePrice = config.videosPerMonth * 150;
      
      if (config.videoDuration > 60) basePrice *= 1.5;
      if (config.videoDuration > 180) basePrice *= 2;

      if (config.quality === "4k") basePrice *= 1.3;
      if (config.quality === "8k") basePrice *= 1.8;

      if (config.turnaroundTime === "48h") basePrice *= 1.2;
      if (config.turnaroundTime === "24h") basePrice *= 1.5;
    } else {
      basePrice = config.videosPerMonth * 150;
      
      if (config.videoDuration > 60) basePrice *= 1.5;
      if (config.videoDuration > 180) basePrice *= 2;

      if (config.quality === "4k") basePrice *= 1.3;
      if (config.quality === "8k") basePrice *= 1.8;

      if (config.turnaroundTime === "48h") basePrice *= 1.2;
      if (config.turnaroundTime === "24h") basePrice *= 1.5;

      basePrice += config.postsPerWeek * 4 * 80;
    }

    basePrice += (config.platforms.length - 1) * 200;

    const featureList = config.type === "video" ? videoFeatureOptions : 
                       config.type === "combo" ? [...videoFeatureOptions, ...socialFeatureOptions] : [];
    const featuresPrice = config.features.reduce((sum, featureId) => {
      const feature = featureList.find(f => f.id === featureId);
      return sum + (feature?.price || 0);
    }, 0);

    const subtotal = basePrice + featuresPrice;
    
    let discount = 0;
    const itemCount = config.type === "video" ? config.videosPerMonth : 
                     (config.videosPerMonth + config.postsPerWeek * 4);
    if (itemCount >= 20) discount = 0.25;
    else if (itemCount >= 10) discount = 0.15;
    else if (itemCount >= 5) discount = 0.1;

    const finalPrice = subtotal * (1 - discount);

    return {
      subtotal,
      discount: subtotal * discount,
      final: finalPrice,
      discountPercent: discount * 100
    };
  }, [config]);

  const togglePlatform = (platformId: string) => {
    setConfig(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platformId)
        ? prev.platforms.filter(p => p !== platformId)
        : [...prev.platforms, platformId]
    }));
  };

  const toggleFeature = (featureId: string) => {
    setConfig(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <Navbar />

      <main className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Link to="/cennik" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" />
              Powrót do cennika
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gradient">
              Stwórz Swój Pakiet
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Skonfiguruj pakiet idealnie dopasowany do Twoich potrzeb
            </p>
          </div>

          {!config.type && (
            <div className="max-w-5xl mx-auto mb-12">
              <h2 className="text-3xl font-bold text-center mb-8">Wybierz typ pakietu</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <button
                  onClick={() => setConfig(prev => ({ ...prev, type: 'video' }))}
                  className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-primary transition-all p-8 text-left bg-gradient-to-br from-card to-card/50 hover:shadow-xl"
                >
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Video className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Montaż Wideo</h3>
                    <p className="text-muted-foreground">
                      Profesjonalny montaż filmów dla Twojej marki
                    </p>
                    <div className="mt-4 flex items-center text-sm text-primary">
                      <span>Wybierz pakiet</span>
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setConfig(prev => ({ ...prev, type: 'combo' }))}
                  className="group relative overflow-hidden rounded-2xl border-2 border-border hover:border-primary transition-all p-8 text-left bg-gradient-to-br from-card to-card/50 hover:shadow-xl"
                >
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Share2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Montaż Wideo + Prowadzenie Social Media</h3>
                    <p className="text-muted-foreground">
                      Pakiet kompleksowy: montaż wideo wraz z zarządzaniem social media
                    </p>
                    <div className="mt-4 flex items-center text-sm text-primary">
                      <span>Wybierz pakiet</span>
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {config.type && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 border-border bg-card">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Video className="w-6 h-6 text-primary" />
                      <div>
                        <h3 className="text-xl font-bold">Liczba filmów</h3>
                        <p className="text-sm text-muted-foreground">Ile filmów potrzebujesz miesięcznie?</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-gradient">{config.videosPerMonth}</span>
                        <span className="text-muted-foreground">filmów/miesiąc</span>
                      </div>
                      <Slider
                        value={[config.videosPerMonth]}
                        onValueChange={(value) => setConfig(prev => ({ ...prev, videosPerMonth: value[0] }))}
                        min={1}
                        max={30}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border bg-card">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6 text-primary" />
                      <div>
                        <h3 className="text-xl font-bold">Długość filmu</h3>
                        <p className="text-sm text-muted-foreground">Maksymalna długość pojedynczego filmu</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-3xl font-bold text-gradient">{config.videoDuration}s</span>
                        <span className="text-muted-foreground">{Math.floor(config.videoDuration / 60)} min {config.videoDuration % 60}s</span>
                      </div>
                      <Slider
                        value={[config.videoDuration]}
                        onValueChange={(value) => setConfig(prev => ({ ...prev, videoDuration: value[0] }))}
                        min={30}
                        max={300}
                        step={30}
                        className="w-full"
                      />
                    </div>
                  </div>
                </Card>

                {config.type === 'combo' && (
                  <Card className="p-6 border-border bg-card">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <BarChart3 className="w-6 h-6 text-primary" />
                        <div>
                          <h3 className="text-xl font-bold">Posty w social media</h3>
                          <p className="text-sm text-muted-foreground">Ile postów tygodniowo?</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-3xl font-bold text-gradient">{config.postsPerWeek}</span>
                          <span className="text-muted-foreground">postów/tydzień</span>
                        </div>
                        <Slider
                          value={[config.postsPerWeek]}
                          onValueChange={(value) => setConfig(prev => ({ ...prev, postsPerWeek: value[0] }))}
                          min={1}
                          max={20}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </Card>
                )}

                <Card className="p-6 border-border bg-card">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Share2 className="w-6 h-6 text-primary" />
                      <div>
                        <h3 className="text-xl font-bold">Platformy publikacji</h3>
                        <p className="text-sm text-muted-foreground">Wybierz platformy social media</p>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {platformOptions.map(platform => (
                        <div
                          key={platform.id}
                          onClick={() => togglePlatform(platform.id)}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            config.platforms.includes(platform.id)
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <platform.icon className="w-5 h-5" />
                            <span className="font-medium">{platform.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                <Card className="p-6 border-border bg-card">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Zap className="w-6 h-6 text-primary" />
                      <div>
                        <h3 className="text-xl font-bold">Dodatkowe funkcje montażu</h3>
                        <p className="text-sm text-muted-foreground">Wybierz funkcje dla swojego pakietu</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {videoFeatureOptions.map(feature => (
                        <div
                          key={feature.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Checkbox
                              id={feature.id}
                              checked={config.features.includes(feature.id)}
                              onCheckedChange={() => toggleFeature(feature.id)}
                            />
                            <Label htmlFor={feature.id} className="cursor-pointer">
                              {feature.name}
                            </Label>
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {feature.price > 0 ? `+${feature.price} PLN` : 'Wliczone'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {config.type === 'combo' && (
                  <Card className="p-6 border-border bg-card">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Zap className="w-6 h-6 text-primary" />
                        <div>
                          <h3 className="text-xl font-bold">Funkcje zarządzania social media</h3>
                          <p className="text-sm text-muted-foreground">Wybierz funkcje dla zarządzania</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {socialFeatureOptions.map(feature => (
                          <div
                            key={feature.id}
                            className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <Checkbox
                                id={feature.id}
                                checked={config.features.includes(feature.id)}
                                onCheckedChange={() => toggleFeature(feature.id)}
                              />
                              <Label htmlFor={feature.id} className="cursor-pointer">
                                {feature.name}
                              </Label>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {feature.price > 0 ? `+${feature.price} PLN` : 'Wliczone'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  <Card className="p-6 border-border bg-card">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold">Jakość</h3>
                      <div className="space-y-2">
                        {['1080p', '4k', '8k'].map(quality => (
                          <div
                            key={quality}
                            onClick={() => setConfig(prev => ({ ...prev, quality }))}
                            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                              config.quality === quality
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{quality}</span>
                              {config.quality === quality && (
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border-border bg-card">
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold">Realizacja</h3>
                      <div className="space-y-2">
                        {['72h', '48h', '24h'].map(time => (
                          <div
                            key={time}
                            onClick={() => setConfig(prev => ({ ...prev, turnaroundTime: time }))}
                            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                              config.turnaroundTime === time
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{time}</span>
                              {config.turnaroundTime === time && (
                                <CheckCircle2 className="w-5 h-5 text-primary" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-card to-card/50 backdrop-blur sticky top-24">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Podsumowanie</h3>
                      <p className="text-sm text-muted-foreground mb-2">Typ pakietu</p>
                      <p className="text-lg font-semibold mb-6">
                        {config.type === 'video' ? 'Montaż Wideo' : 'Montaż Wideo + Social Media'}
                      </p>

                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Filmy miesięcznie:</span>
                          <span className="font-medium">{config.videosPerMonth}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Długość filmu:</span>
                          <span className="font-medium">{config.videoDuration}s</span>
                        </div>
                        {config.type === 'combo' && (
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Posty tygodniowo:</span>
                            <span className="font-medium">{config.postsPerWeek}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Platformy:</span>
                          <span className="font-medium">{config.platforms.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Jakość:</span>
                          <span className="font-medium">{config.quality}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Realizacja:</span>
                          <span className="font-medium">{config.turnaroundTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Cena bazowa:</span>
                        <span className="font-medium">{calculatePrice.subtotal.toFixed(0)} PLN</span>
                      </div>
                      {calculatePrice.discount > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-500">Rabat ({calculatePrice.discountPercent}%):</span>
                          <span className="font-medium text-green-500">-{calculatePrice.discount.toFixed(0)} PLN</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold pt-3 border-t border-border">
                        <span>Razem miesięcznie:</span>
                        <span className="text-gradient">{calculatePrice.final.toFixed(0)} PLN</span>
                      </div>
                    </div>

                    <Button className="w-full" size="lg">
                      <Sparkles className="w-5 h-5 mr-2" />
                      Zamów pakiet
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Skontaktujemy się z Tobą w ciągu 24h
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CustomPackage;
