import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User, Mail, Lock, Bell, CreditCard } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const AccountSettings = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">Ustawienia Konta</h1>
        <p className="text-muted-foreground">Zarządzaj swoimi danymi i preferencjami</p>
      </div>

      {/* Profile Settings */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            <CardTitle>Dane Osobowe</CardTitle>
          </div>
          <CardDescription>Zaktualizuj swoje podstawowe informacje</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">Imię</Label>
              <Input id="firstName" placeholder="Jan" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Nazwisko</Label>
              <Input id="lastName" placeholder="Kowalski" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="jan.kowalski@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Telefon</Label>
            <Input id="phone" type="tel" placeholder="+48 123 456 789" />
          </div>
          <Button>Zapisz zmiany</Button>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            <CardTitle>Bezpieczeństwo</CardTitle>
          </div>
          <CardDescription>Zarządzaj hasłem i zabezpieczeniami konta</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Aktualne hasło</Label>
            <Input id="currentPassword" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">Nowe hasło</Label>
            <Input id="newPassword" type="password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Potwierdź nowe hasło</Label>
            <Input id="confirmPassword" type="password" />
          </div>
          <Button variant="outline">Zmień hasło</Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Powiadomienia</CardTitle>
          </div>
          <CardDescription>Wybierz, jakie powiadomienia chcesz otrzymywać</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Powiadomienia email</Label>
              <p className="text-sm text-muted-foreground">Otrzymuj aktualizacje o zamówieniach na email</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Newsletter</Label>
              <p className="text-sm text-muted-foreground">Otrzymuj oferty specjalne i nowości</p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Powiadomienia push</Label>
              <p className="text-sm text-muted-foreground">Otrzymuj powiadomienia w przeglądarce</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Payment Settings */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <CardTitle>Płatności</CardTitle>
          </div>
          <CardDescription>Zarządzaj metodami płatności</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-r from-primary to-primary/80 rounded flex items-center justify-center text-xs font-bold text-primary-foreground">
                VISA
              </div>
              <div>
                <div className="font-medium">•••• 4242</div>
                <div className="text-sm text-muted-foreground">Wygasa 12/25</div>
              </div>
            </div>
            <Button variant="ghost" size="sm">Usuń</Button>
          </div>
          <Button variant="outline" className="w-full">
            Dodaj metodę płatności
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountSettings;
