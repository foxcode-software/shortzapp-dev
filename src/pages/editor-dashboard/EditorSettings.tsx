import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const EditorSettings = () => {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Ustawienia</h1>
        <p className="text-muted-foreground mt-2">
          Zarządzaj swoim profilem i preferencjami
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informacje osobiste</CardTitle>
          <CardDescription>Zaktualizuj swoje dane</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Imię i nazwisko</Label>
            <Input id="name" defaultValue="Anna Kowalska" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="anna.kowalska@shortz.app" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Telefon</Label>
            <Input id="phone" type="tel" defaultValue="+48 123 456 789" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialization">Specjalizacja</Label>
            <Textarea 
              id="specialization" 
              defaultValue="Montaż reklamowy i social media"
              rows={3}
            />
          </div>
          <Button>Zapisz zmiany</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dostępność</CardTitle>
          <CardDescription>Ustaw swoją dostępność do przyjmowania zleceń</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="capacity">Maksymalna ilość jednoczesnych projektów</Label>
            <Input id="capacity" type="number" defaultValue="5" />
          </div>
          <Button>Zapisz</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default EditorSettings;
