import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getHorse, type ApiHorse } from "@/lib/api";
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
import heroImage from "@/assets/hero-horse.jpg";

type HorseStatus = "Em análise" | "Pronto para tokenizar" | "Tokenizado";

function deriveStatus(horse?: ApiHorse): HorseStatus {
  if (!horse) return "Em análise";
  if (horse.nftTokenId) return "Tokenizado";
  if (horse.registroDefinitivo) return "Pronto para tokenizar";
  return "Em análise";
}

function getStatusBadgeVariant(status: HorseStatus) {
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

  const {
    data: horse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["horse", id],
    queryFn: () => getHorse(id || ""),
    enabled: Boolean(id),
  });

  useEffect(() => {
    if (error) {
      const message = error instanceof Error ? error.message : "Erro ao carregar cavalo.";
      toast.error(message);
    }
  }, [error]);

  if (!id || (!horse && !isLoading && !error)) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12">
          <Card variant="outline" className="max-w-md mx-auto p-8 text-center">
            <h2 className="font-heading text-2xl font-bold mb-4">Cavalo não encontrado</h2>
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

  if (isLoading || !horse) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2 animate-pulse h-80" />
            <Card className="animate-pulse h-80" />
            <Card className="animate-pulse h-40 lg:col-span-2" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const status = deriveStatus(horse);
  const latestRegistry = horse.registros?.[0];
  const measurement = latestRegistry?.mensuracao;

  const handleTokenize = () => {
    toast.success("Solicitação de tokenização enviada! Em breve entraremos em contato.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8 md:py-12">
        <Button
          variant="ghost"
          onClick={() => navigate("/horses")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para meus cavalos
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card variant="elevated" className="overflow-hidden animate-fade-in">
              <div className="relative h-64 md:h-80">
                <img
                  src={heroImage}
                  alt={horse.nome}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge variant={getStatusBadgeVariant(status)} className="mb-2">
                    {status}
                  </Badge>
                  <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                    {horse.nome}
                  </h1>
                  <p className="text-body text-muted-foreground">
                    Microchip {horse.microchip} • {horse.sexo === "M" ? "Macho" : "Fêmea"}
                  </p>
                </div>
              </div>
            </Card>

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
                    <dt className="text-sm text-muted-foreground">Microchip</dt>
                    <dd className="font-medium">{horse.microchip}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd className="font-medium">{status}</dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Nascimento</dt>
                      <dd className="font-medium">
                        {horse.dataNascimento
                          ? new Date(horse.dataNascimento).toLocaleDateString("pt-BR")
                          : "Data não informada"}
                      </dd>
                    </div>
                  </div>
                  {horse.registroDefinitivo && (
                    <div>
                      <dt className="text-sm text-muted-foreground">Registro definitivo</dt>
                      <dd className="font-medium">{horse.registroDefinitivo}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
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
                    <dd className="font-medium">
                      {horse.proprietarioAtual
                        ? `${horse.proprietarioAtual.nome} ${horse.proprietarioAtual.sobrenome || ""}`
                        : "Não informado"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">Criador</dt>
                    <dd className="font-medium">
                      {horse.criador
                        ? `${horse.criador.nome} ${horse.criador.sobrenome || ""}`
                        : "Não informado"}
                    </dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <Home className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Haras atual</dt>
                      <dd className="font-medium">
                        {horse.harasAtual
                          ? `${horse.harasAtual.nome} - ${horse.harasAtual.cidade}/${horse.harasAtual.estado}`
                          : "Não informado"}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <dt className="text-sm text-muted-foreground">Haras de nascimento</dt>
                      <dd className="font-medium">
                        {horse.harasNascimento
                          ? `${horse.harasNascimento.nome} - ${horse.harasNascimento.cidade}/${horse.harasNascimento.estado}`
                          : "Não informado"}
                      </dd>
                    </div>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5 text-primary" />
                  Medições (último registro)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {measurement ? (
                  <dl className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Altura cernelha", value: measurement.alturaCernelha, suffix: "cm" },
                      { label: "Altura dorso", value: measurement.alturaDorso, suffix: "cm" },
                      { label: "Altura garupa", value: measurement.alturaGarupa, suffix: "cm" },
                      { label: "Perímetro canela", value: measurement.perimetroCanela, suffix: "cm" },
                      { label: "Perímetro tórax", value: measurement.perimetroTorax, suffix: "cm" },
                      { label: "Comprimento corpo", value: measurement.comprimentoCorpo, suffix: "cm" },
                    ].map((item) => (
                      <div key={item.label} className="text-center p-3 rounded-lg bg-accent">
                        <dt className="text-sm text-muted-foreground mb-1">{item.label}</dt>
                        <dd className="text-xl font-bold">
                          {item.value ? `${item.value} ${item.suffix}` : "—"}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-muted-foreground text-sm">
                    Nenhuma medição cadastrada para este cavalo ainda.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dna className="h-5 w-5 text-primary" />
                  Genealogia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-accent">
                    <h4 className="font-semibold mb-2">Pai</h4>
                    <p className="text-sm text-muted-foreground">
                      {horse.pai
                        ? `${horse.pai.nome} ${horse.pai.microchip ? `• ${horse.pai.microchip}` : ""}`
                        : "Não informado"}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-accent">
                    <h4 className="font-semibold mb-2">Mãe</h4>
                    <p className="text-sm text-muted-foreground">
                      {horse.mae
                        ? `${horse.mae.nome} ${horse.mae.microchip ? `• ${horse.mae.microchip}` : ""}`
                        : "Não informada"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card variant="outline" className="animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Coins className="h-5 w-5 text-primary" />
                  Tokenização
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Conectado ao backend: status baseado em NFT/registro definitivo.
                </p>
                <Button className="w-full" onClick={handleTokenize}>
                  Solicitar tokenização
                </Button>
              </CardContent>
            </Card>

            <Card variant="default" className="animate-fade-in-up" style={{ animationDelay: "0.05s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Registros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {horse.registros && horse.registros.length > 0 ? (
                  horse.registros.map((registro) => (
                    <div key={registro.id} className="p-3 rounded-lg border border-border">
                      <p className="text-sm font-semibold">Número: {registro.numeroRegistro}</p>
                      <p className="text-sm text-muted-foreground">
                        Tipo: {registro.tipo} • {new Date(registro.data).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Nenhum registro cadastrado ainda.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
