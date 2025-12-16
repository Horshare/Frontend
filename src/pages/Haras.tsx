import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { listHaras, listUsers, createHaras } from "@/lib/api";
import { Building2, MapPin, RefreshCw, User, Loader2 } from "lucide-react";
import { toast } from "sonner";

type FormState = {
  nome: string;
  proprietarioId: string;
  cidade: string;
  estado: string;
  cep: string;
};

const initialState: FormState = {
  nome: "",
  proprietarioId: "",
  cidade: "",
  estado: "",
  cep: "",
};

export default function HarasPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const queryClient = useQueryClient();

  const { data: haras = [], isLoading: loadingHaras, error: harasError } = useQuery({
    queryKey: ["haras"],
    queryFn: listHaras,
  });

  const { data: users = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: listUsers,
  });

  const createMutation = useMutation({
    mutationFn: createHaras,
    onSuccess: async () => {
      toast.success("Haras criado com sucesso!");
      setForm(initialState);
      await queryClient.invalidateQueries({ queryKey: ["haras"] });
    },
    onError: (error) => {
      const message = error instanceof Error ? error.message : "Erro ao criar haras.";
      toast.error(message);
    },
  });

  useEffect(() => {
    if (harasError) {
      const message = harasError instanceof Error ? harasError.message : "Erro ao carregar haras.";
      toast.error(message);
    }
  }, [harasError]);

  const userOptions = useMemo(
    () =>
      users.map((user) => ({
        value: user.id,
        label: `${user.nome} ${user.sobrenome || ""}`,
      })),
    [users]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.nome || !form.proprietarioId || !form.cidade || !form.estado || !form.cep) {
      toast.error("Preencha todos os campos para criar o haras.");
      return;
    }

    await createMutation.mutateAsync(form);
  };

  return (
    <div className="min-h-screen bg-background wood-texture">
      <Header />
      <main className="container py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/5">
            <Card variant="elevated" className="animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Cadastrar novo haras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do haras</Label>
                    <Input
                      id="nome"
                      name="nome"
                      placeholder="Ex: Haras Boa Vista"
                      value={form.nome}
                      onChange={handleChange}
                    />
                  </div>

                    <div className="space-y-2">
                      <Label htmlFor="proprietarioId">Proprietário</Label>
                      <select
                        id="proprietarioId"
                        name="proprietarioId"
                        value={form.proprietarioId}
                        onChange={handleChange}
                        disabled={loadingUsers}
                        className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">Selecione</option>
                        {userOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {users.length === 0 && !loadingUsers && (
                        <p className="text-xs text-muted-foreground">
                          Nenhum usuário encontrado. Crie um usuário antes de cadastrar o haras.
                        </p>
                      )}
                    </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="cidade">Cidade</Label>
                      <Input
                        id="cidade"
                        name="cidade"
                        placeholder="São Paulo"
                        value={form.cidade}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estado">Estado (UF)</Label>
                      <Input
                        id="estado"
                        name="estado"
                        placeholder="SP"
                        value={form.estado}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cep">CEP</Label>
                    <Input
                      id="cep"
                      name="cep"
                      placeholder="00000-000"
                      value={form.cep}
                      onChange={handleChange}
                    />
                  </div>

                  <Button type="submit" variant="hero" className="w-full" disabled={createMutation.isPending}>
                    {createMutation.isPending ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      "Criar haras"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-3/5">
            <Card variant="default" className="animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Haras cadastrados
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loadingHaras ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, idx) => (
                      <div key={idx} className="h-20 rounded-lg bg-muted animate-pulse" />
                    ))}
                  </div>
                ) : haras.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-muted-foreground">Nenhum haras cadastrado ainda.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {haras.map((item) => (
                      <div
                        key={item.id}
                        className="border border-border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-lg">{item.nome}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            {item.cidade} / {item.estado} • CEP {item.cep}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Proprietário: {item.proprietario?.nome} {item.proprietario?.sobrenome}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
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
