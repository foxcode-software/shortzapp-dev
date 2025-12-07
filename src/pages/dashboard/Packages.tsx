import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Video, Zap, Calendar } from "lucide-react";
const mockPackages = [{
  id: 1,
  name: "Montaż Wideo - Podstawowy",
  type: "Aktywny",
  videosPerMonth: 4,
  videosUsed: 2,
  renewalDate: "2024-02-15",
  features: ["Montaż do 60s", "Podstawowe efekty", "Napisy"]
}, {
  id: 2,
  name: "Montaż Wideo + Social Media",
  type: "Aktywny",
  videosPerMonth: 8,
  videosUsed: 5,
  renewalDate: "2024-02-10",
  features: ["Montaż do 90s", "Zaawansowane efekty", "Prowadzenie Social Media", "Grafiki"]
}];
const Packages = () => {
  return <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Moje Pakiety</h1>
        <p className="text-muted-foreground">Zarządzaj swoimi aktywnymi pakietami</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {mockPackages.map(pkg => <Card key={pkg.id} className="border-border/50 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                  {pkg.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground mb-1">Pozostało</div>
                <div className="relative h-8 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-500" style={{
                width: `${pkg.videosUsed / pkg.videosPerMonth * 100}%`
              }} />
                  <div className="absolute inset-0 flex items-center justify-between px-3 text-sm font-medium mx-0 my-0">
                    <span className="text-foreground">
                      {pkg.videosUsed} z {pkg.videosPerMonth} filmów
                    </span>
                    <span className="text-foreground">
                      {Math.round(pkg.videosUsed / pkg.videosPerMonth * 100)}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Video className="h-4 w-4 text-primary" />
                  <div>
                    <div className="font-medium">{pkg.videosPerMonth}</div>
                    <div className="text-xs text-muted-foreground">filmów/miesiąc</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <div className="font-medium">{pkg.renewalDate}</div>
                    <div className="text-xs text-muted-foreground">odnowienie</div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <div className="text-sm font-medium">Funkcje pakietu:</div>
                <ul className="space-y-1">
                  {pkg.features.map((feature, idx) => <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap className="h-3 w-3 text-primary" />
                      {feature}
                    </li>)}
                </ul>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1">
                  Zarządzaj
                </Button>
                <Button className="flex-1">Zamów więcej</Button>
              </div>
            </CardContent>
          </Card>)}
      </div>

      <Card className="border-dashed border-2 border-border/50 bg-transparent">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Clock className="h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Potrzebujesz więcej?</h3>
          <p className="text-muted-foreground text-center mb-4">
            Sprawdź nasze inne pakiety i wybierz odpowiedni dla siebie
          </p>
          <Button>Przeglądaj pakiety</Button>
        </CardContent>
      </Card>
    </div>;
};
export default Packages;