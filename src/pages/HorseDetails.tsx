import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { mockHorses, type Horse } from "@/data/mockHorses";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Dna,
  Ruler,
  FileText,
  Coins,
  User,
  Home,
} from "lucide-react";
import { toast } from "sonner";

function getStatusBadgeVariant(status: Horse["status"]) {
  switch (status) {
    case "Em análise":
      return "muted";
    case "Pronto para tokenizar":
      return "warning";
    case "Tokenizado":
      return "success";
    default:
      return "muted";
  }
}

export default function HorseDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const horse = mockHorses.find((h) => h.id === id);

  if (!horse) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12">
          <Card variant="outline" className="max-w-md mx-auto p-8 text-center">
            <h2 className="font-heading text-2xl font-bold mb-4">
              Cavalo não encontrado
            </h2>
            <p className="text-muted-foreground mb-6">
              O cavalo que você está procurando não existe ou foi removido.
            </p>
            <Link to="/horses">
              <Button>
                <ArrowLeft className="h-4 w-4" />
                Voltar para meus cavalos
              </Button>
            </Link>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const handleTokenize = () => {
    // Em produção, aqui seria a integração com o smart contract
    toast.success("Solicitação de tokenização enviada! Em breve entraremos em contato.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8 md:py-12">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/horses")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para meus cavalos
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hero */}
            <Card variant="elevated" className="overflow-hidden animate-fade-in">
              <div className="relative h-64 md:h-80">
                <img
                  src={horse.photoUrl}
                  alt={horse.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge variant={getStatusBadgeVariant(horse.status)} className="mb-2">
                    {horse.status}
                  </Badge>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                    {horse.name}
                  </h1>
                  <p className="text-body text-muted-foreground">
                    {horse.breed} • {horse.coat}
                  </p>
                </div>
              </div>
            </Card>

            {/* Dados gerais */}
            <Card variant="default" className="animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Dados gerais
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">Número de registro</dt>
                    <dd className="font-medium">{horse.registrationNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Número do chip</dt>
                    <dd className="font-medium">{horse.chipNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Sexo</dt>
                    <dd className="font-medium">{horse.sex}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Data de nascimento</dt>
                      <dd className="font-medium">
                        {new Date(horse.birthDate).toLocaleDateString("pt-BR")}
                      </dd>
                    </div>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Propriedade e origem */}
            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Propriedade e origem
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">Proprietário</dt>
                    <dd className="font-medium">{horse.ownerName}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">CPF/CNPJ</dt>
                    <dd className="font-medium">{horse.ownerDocument}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Criador</dt>
                    <dd className="font-medium">{horse.breederName}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <Home className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Fazenda / Haras</dt>
                      <dd className="font-medium">{horse.farmName}</dd>
                    </div>
                  </div>
                  <div className="col-span-2 flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Localização</dt>
                      <dd className="font-medium">
                        {horse.city} - {horse.state}
                      </dd>
                    </div>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Medições */}
            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-primary" />
                  Medições
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 rounded-lg bg-accent">
                    <dt className="text-sm text-muted-foreground mb-1">Altura (cernelha)</dt>
                    <dd className="text-xl font-bold">{horse.heightWithers}m</dd>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-accent">
                    <dt className="text-sm text-muted-foreground mb-1">Comprimento</dt>
                    <dd className="text-xl font-bold">{horse.bodyLength}m</dd>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-accent">
                    <dt className="text-sm text-muted-foreground mb-1">Perímetro torácico</dt>
                    <dd className="text-xl font-bold">{horse.thoracicPerimeter}m</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            {/* Genealogia */}
            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dna className="h-5 w-5 text-primary" />
                  Genealogia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg border-2 border-border">
                    <p className="text-sm text-muted-foreground mb-1">Pai</p>
                    <p className="font-semibold">{horse.fatherName}</p>
                    {horse.fatherRegistration && (
                      <p className="text-sm text-muted-foreground">
                        {horse.fatherRegistration}
                      </p>
                    )}
                  </div>
                  <div className="p-4 rounded-lg border-2 border-border">
                    <p className="text-sm text-muted-foreground mb-1">Mãe</p>
                    <p className="font-semibold">{horse.motherName}</p>
                    {horse.motherRegistration && (
                      <p className="text-sm text-muted-foreground">
                        {horse.motherRegistration}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Marcas e observações */}
            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.25s" }}>
              <CardHeader>
                <CardTitle>Marcas e observações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Marcas e sinais</p>
                  <p>{horse.marks || "Não informado"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Observações</p>
                  <p>{horse.observations || "Não informado"}</p>
                </div>
                {horse.dnaStatus && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Status do DNA</p>
                    <Badge variant="outline">{horse.dnaStatus}</Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tokenização card */}
            <Card variant="wood" className="animate-slide-in-right">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5 text-primary" />
                  Tokenização
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-background">
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <Badge variant={getStatusBadgeVariant(horse.status)} className="text-base px-4 py-1">
                    {horse.status}
                  </Badge>
                </div>

                {horse.status === "Tokenizado" && horse.tokenPercentage && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Cotas emitidas</span>
                      <span className="font-semibold">{horse.tokenPercentage}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${horse.tokenPercentage}%` }}
                      />
                    </div>
                  </div>
                )}

                {horse.estimatedValue && (
                  <div className="text-center p-4 rounded-lg bg-background">
                    <p className="text-sm text-muted-foreground mb-1">Valor estimado</p>
                    <p className="text-2xl font-bold text-primary">
                      R$ {horse.estimatedValue.toLocaleString("pt-BR")}
                    </p>
                  </div>
                )}

                {horse.status !== "Tokenizado" && (
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={handleTokenize}
                  >
                    <Coins className="h-5 w-5" />
                    Tokenizar cavalo
                  </Button>
                )}

                {horse.status === "Tokenizado" && (
                  <Button variant="outline" className="w-full">
                    Ver tokens emitidos
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Quick info */}
            <Card variant="default" className="animate-slide-in-right" style={{ animationDelay: "0.1s" }}>
              <CardContent className="pt-4">
                <h4 className="font-semibold mb-3">Informações rápidas</h4>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Raça</dt>
                    <dd className="font-medium">{horse.breed}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Pelagem</dt>
                    <dd className="font-medium">{horse.coat}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Sexo</dt>
                    <dd className="font-medium">{horse.sex}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Cadastrado em</dt>
                    <dd className="font-medium">
                      {new Date(horse.createdAt).toLocaleDateString("pt-BR")}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
