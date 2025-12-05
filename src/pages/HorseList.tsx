import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { mockHorses, type Horse } from "@/data/mockHorses";
import { Plus, Search, Eye, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

const statusFilters = [
  { label: "Todos", value: "all" },
  { label: "Em análise", value: "Em análise" },
  { label: "Pronto para tokenizar", value: "Pronto para tokenizar" },
  { label: "Tokenizado", value: "Tokenizado" },
];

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

export default function HorseList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredHorses = mockHorses.filter((horse) => {
    const matchesSearch = horse.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || horse.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: mockHorses.length,
    tokenized: mockHorses.filter((h) => h.status === "Tokenizado").length,
    ready: mockHorses.filter((h) => h.status === "Pronto para tokenizar").length,
    analyzing: mockHorses.filter((h) => h.status === "Em análise").length,
  };

  return (
    <div className="min-h-screen bg-background wood-texture">
      <Header />
      <main className="container py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">
              Meus Cavalos
            </h1>
            <p className="text-body text-muted-foreground">
              Gerencie seus cavalos e acompanhe a tokenização.
            </p>
          </div>
          <Link to="/horses/new">
            <Button variant="hero">
              <Plus className="h-5 w-5" />
              Cadastrar cavalo
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total de cavalos", value: stats.total, color: "text-foreground" },
            { label: "Tokenizados", value: stats.tokenized, color: "text-success" },
            { label: "Prontos", value: stats.ready, color: "text-warning" },
            { label: "Em análise", value: stats.analyzing, color: "text-muted-foreground" },
          ].map((stat, index) => (
            <Card key={index} variant="default" className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
              <CardContent className="pt-4 pb-4 text-center">
                <p className={cn("text-3xl font-bold", stat.color)}>{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome do cavalo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {statusFilters.map((filter) => (
              <Button
                key={filter.value}
                variant={statusFilter === filter.value ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(filter.value)}
                className="whitespace-nowrap"
              >
                {filter.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Horse Grid */}
        {filteredHorses.length === 0 ? (
          <Card variant="outline" className="p-12 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <Filter className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold mb-2">
                  Nenhum cavalo encontrado
                </h3>
                <p className="text-body text-muted-foreground">
                  {searchQuery || statusFilter !== "all"
                    ? "Tente ajustar os filtros de busca."
                    : "Cadastre seu primeiro cavalo para começar!"}
                </p>
              </div>
              {!searchQuery && statusFilter === "all" && (
                <Link to="/horses/new">
                  <Button>
                    <Plus className="h-4 w-4" />
                    Cadastrar primeiro cavalo
                  </Button>
                </Link>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHorses.map((horse, index) => (
              <Card
                key={horse.id}
                variant="elevated"
                className="overflow-hidden animate-fade-in-up wood-border"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative h-48">
                  <img
                    src={horse.photoUrl}
                    alt={horse.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant={getStatusBadgeVariant(horse.status)}>
                      {horse.status}
                    </Badge>
                  </div>
                </div>
                <CardContent className="pt-4">
                  <h3 className="font-heading text-xl font-semibold mb-1">
                    {horse.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {horse.registrationNumber} • {horse.coat}
                  </p>

                  {horse.status === "Tokenizado" && horse.tokenPercentage && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">Cotas emitidas</span>
                        <span className="font-medium">{horse.tokenPercentage}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${horse.tokenPercentage}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {horse.estimatedValue && (
                    <p className="text-sm mb-4">
                      <span className="text-muted-foreground">Valor estimado: </span>
                      <span className="font-semibold text-foreground">
                        R$ {horse.estimatedValue.toLocaleString("pt-BR")}
                      </span>
                    </p>
                  )}

                  <Link to={`/horses/${horse.id}`}>
                    <Button variant="outline" className="w-full">
                      <Eye className="h-4 w-4" />
                      Ver detalhes
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
