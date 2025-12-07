import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import { 
  Clock, 
  FileVideo, 
  CheckCircle, 
  ShoppingCart, 
  Monitor, 
  Video, 
  Lightbulb, 
  CreditCard, 
  Shield,
  Search,
  TrendingUp,
  Users,
  Target,
  Briefcase,
  BarChart,
  Scissors,
  Award,
  Zap
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const platformFaqs = [
    {
      question: "Jak długo trwa realizacja zlecenia?",
      answer: "Standardowy czas realizacji to 24-48 godzin od otrzymania materiałów. W przypadku pilnych zleceń oferujemy opcję express z realizacją w ciągu 12 godzin.",
      icon: Clock
    },
    {
      question: "Jakie materiały powinienem dostarczyć?",
      answer: "Wyślij nam surowy materiał wideo w jak najlepszej jakości (najlepiej 1080p lub 4K), tekst do napisów jeśli jest wymagany, oraz wszelkie dodatkowe elementy jak logo czy muzykę. Akceptujemy formaty: MP4, MOV, AVI.",
      icon: FileVideo
    },
    {
      question: "Czy mogę poprosić o poprawki?",
      answer: "Tak! Każdy pakiet zawiera 2 rundy bezpłatnych poprawek. Jeśli potrzebujesz więcej zmian, każda dodatkowa runda kosztuje 50 zł.",
      icon: CheckCircle
    },
    {
      question: "Jak wygląda proces zamówienia?",
      answer: "1. Wybierasz pakiet i przesyłasz materiały 2. Omawiamy szczegóły i wizję projektu 3. Realizujemy montaż 4. Wysyłamy podgląd do akceptacji 5. Po Twojej akceptacji otrzymujesz gotowe wideo",
      icon: ShoppingCart
    },
    {
      question: "Jakie formaty wideo dostarczacie?",
      answer: "Dostarczamy wideo zoptymalizowane pod każdą platformę: Instagram Reels (9:16), YouTube Shorts (9:16), TikTok (9:16), Facebook (1:1 lub 16:9). Format pliku: MP4 z kompresją dostosowaną do wymagań platformy.",
      icon: Monitor
    },
    {
      question: "Czy oferujecie montaż dla innych platform oprócz shortów?",
      answer: "Tak! Choć specjalizujemy się w krótkich formatach, realizujemy również pełne wideo na YouTube, vlogi, materiały korporacyjne i reklamowe. Skontaktuj się z nami, aby omówić szczegóły.",
      icon: Video
    },
    {
      question: "Jak mogę opłacić zlecenie?",
      answer: "Akceptujemy przelewy bankowe, płatności BLIK, oraz płatności online przez system płatności. Wszystkie szczegóły otrzymasz po akceptacji zlecenia.",
      icon: CreditCard
    },
    {
      question: "Czy chronicie moje materiały?",
      answer: "Absolutnie! Wszystkie przesłane materiały są przechowywane bezpiecznie i usuwane po 30 dniach od zakończenia projektu. Nie udostępniamy ich osobom trzecim.",
      icon: Shield
    }
  ];

  const businessFaqs = [
    {
      question: "Jak często powinienem publikować short formy?",
      answer: "Dla optymalnego zasięgu zalecamy publikację 3-5 shortów tygodniowo. Regularna publikacja pomaga budować zaangażowanie i algorytmy platform doceniają konsystencję. Najlepiej publikować w godzinach największej aktywności Twojej grupy docelowej.",
      icon: TrendingUp
    },
    {
      question: "Jak zwiększyć zaangażowanie moich shortów?",
      answer: "Kluczowe elementy to: mocny początek (pierwsze 3 sekundy), hook przyciągający uwagę, dynamiczny montaż z szybkimi cięciami, napisy/teksty na ekranie, odpowiednia muzyka, call-to-action oraz hashtagi. Testuj różne formaty i analizuj statystyki.",
      icon: Target
    },
    {
      question: "Jakie są najlepsze praktyki montażu shortów?",
      answer: "Stosuj dynamiczne przejścia co 2-3 sekundy, dodawaj efekty dźwiękowe w kluczowych momentach, wykorzystuj trending dźwięki, dodaj napisy dla lepszej dostępności, używaj zoom-in/zoom-out dla dynamiki, i zawsze optymalizuj pod formę pionową 9:16.",
      icon: Scissors
    },
    {
      question: "Jak wybrać odpowiedni temat dla shortów?",
      answer: "Analizuj trendy w swojej niszy, słuchaj pytań swojej społeczności, śledź konkurencję, wykorzystuj narzędzia do researchu słów kluczowych. Najlepsze tematy to: praktyczne porady, behind-the-scenes, edukacyjne tutoriale, entertainment i pokazywanie rezultatów.",
      icon: Lightbulb
    },
    {
      question: "Jak monetyzować content w krótkich formach?",
      answer: "Możliwości to: programy partnerskie platform (YouTube Shorts Fund, TikTok Creator Fund), sponsorowane treści, affiliate marketing, sprzedaż własnych produktów/usług, prowadzenie ruchu do głównego kanału, budowanie marki osobistej, oraz oferty konsultingowe.",
      icon: Briefcase
    },
    {
      question: "Jakie metryki są najważniejsze dla shortów?",
      answer: "Kluczowe wskaźniki to: wskaźnik zatrzymania (retention rate), średni czas oglądania, wskaźnik ukończenia wideo (completion rate), engagement rate (polubienia, komentarze, udostępnienia), CTR na profil, oraz wzrost liczby obserwujących. Te metryki pokazują prawdziwe zaangażowanie.",
      icon: BarChart
    },
    {
      question: "Jak budować społeczność przez short formy?",
      answer: "Bądź autentyczny i konsystentny, odpowiadaj na komentarze szybko, twórz content odpowiadający na pytania widzów, organizuj Q&A i challenges, wykorzystuj duety/reakcje, pokazuj proces behind-the-scenes, i twórz serię powiązanych shortów budujących narrację.",
      icon: Users
    },
    {
      question: "Jaki sprzęt jest potrzebny do tworzenia profesjonalnych shortów?",
      answer: "Wystarczy dobry smartfon (iPhone 11+ lub Android z dobrą kamerą), stabilizator/gimbal dla płynnych ujęć, oświetlenie pierścieniowe lub LED, mikrofon krawatowy dla lepszego dźwięku, oraz aplikacja do montażu. Jakość contentu > sprzęt!",
      icon: Video
    },
    {
      question: "Jak wyróżnić się wśród konkurencji w shortach?",
      answer: "Znajdź unikalny styl wizualny i montażowy, buduj rozpoznawalny format (intro/outro), wykorzystuj niszowe tematy, dodawaj swoją osobowość, twórz lepszą jakość niż konkurencja, eksperymentuj z nowymi trendami wcześniej, i konsekwentnie dostarczaj wartość.",
      icon: Award
    },
    {
      question: "Jak zoptymalizować shorty pod SEO i algorytmy?",
      answer: "Używaj trafnych hashtagów (mix popularnych i niszowych), twórz catchy tytuły z słowami kluczowymi, dodawaj napisy z naturalnymi słowami kluczowymi, publikuj w optymalnych godzinach, odpowiadaj na komentarze szybko (zwiększa engagement), wykorzystuj trending audio, i analizuj performance analytics.",
      icon: Zap
    }
  ];

  const filterFaqs = (faqs: typeof platformFaqs) => {
    return faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredPlatformFaqs = filterFaqs(platformFaqs);
  const filteredBusinessFaqs = filterFaqs(businessFaqs);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-24">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">
            Centrum Wiedzy
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Wszystko czego potrzebujesz wiedzieć o platformie i tworzeniu shortów
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Szukaj pytania..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="platform" className="max-w-6xl mx-auto mb-16">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-auto">
            <TabsTrigger value="platform" className="text-base py-3">
              <Monitor className="w-4 h-4 mr-2" />
              Platforma Shortz
            </TabsTrigger>
            <TabsTrigger value="business" className="text-base py-3">
              <Briefcase className="w-4 h-4 mr-2" />
              Poradnik Biznesowy
            </TabsTrigger>
          </TabsList>

          {/* Platform FAQs */}
          <TabsContent value="platform" className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">FAQ Platformy</h2>
              <p className="text-muted-foreground">
                Wszystko o tym jak działa Shortz.app i jak z nas korzystać
              </p>
            </div>
            
            {filteredPlatformFaqs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-4">
                {filteredPlatformFaqs.map((faq, index) => {
                  const Icon = faq.icon;
                  return (
                    <AccordionItem 
                      key={index} 
                      value={`platform-${index}`}
                      className="bg-card/50 backdrop-blur-sm rounded-xl border border-border hover:border-primary/50 transition-all px-6"
                    >
                      <AccordionTrigger className="hover:no-underline py-6">
                        <div className="flex items-center gap-4 text-left">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <span className="font-semibold text-lg">{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-6 pl-14 text-base leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            ) : (
              <div className="text-center py-12 bg-card/50 rounded-xl border border-border">
                <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">Nie znaleziono pytań</h3>
                <p className="text-muted-foreground">
                  Spróbuj użyć innych słów kluczowych
                </p>
              </div>
            )}
          </TabsContent>

          {/* Business FAQs */}
          <TabsContent value="business" className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold mb-2">Poradnik Biznesowy</h2>
              <p className="text-muted-foreground">
                Profesjonalne porady o tworzeniu, montażu i rozwoju shortów
              </p>
            </div>
            
            {filteredBusinessFaqs.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-4">
                {filteredBusinessFaqs.map((faq, index) => {
                  const Icon = faq.icon;
                  return (
                    <AccordionItem 
                      key={index} 
                      value={`business-${index}`}
                      className="bg-card/50 backdrop-blur-sm rounded-xl border border-border hover:border-primary/50 transition-all px-6"
                    >
                      <AccordionTrigger className="hover:no-underline py-6">
                        <div className="flex items-center gap-4 text-left">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <span className="font-semibold text-lg">{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-6 pl-14 text-base leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            ) : (
              <div className="text-center py-12 bg-card/50 rounded-xl border border-border">
                <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">Nie znaleziono pytań</h3>
                <p className="text-muted-foreground">
                  Spróbuj użyć innych słów kluczowych
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-8 border border-primary/20">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Masz więcej pytań?
          </h2>
          <p className="text-muted-foreground mb-6">
            Nasz zespół ekspertów jest zawsze gotowy, aby Ci pomóc
          </p>
          <a
            href="mailto:kontakt@shortz.app"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
          >
            Skontaktuj się z nami
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
