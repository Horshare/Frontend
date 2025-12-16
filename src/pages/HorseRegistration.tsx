import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StepIndicator } from "@/components/StepIndicator";
import { FormSection } from "@/components/FormSection";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  X,
  FileText,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import {
  createHaras,
  createHorse,
  mintHorseNft,
  listHaras,
  listHorses,
  listUsers,
  getHorse,
  type ApiHaras,
  type ApiUser,
} from "@/lib/api";

const steps = ["Dados gerais", "Propriedade", "Genealogia", "Documentos", "Revisão"];
const DEFAULT_OWNER_WALLET = import.meta.env.VITE_OWNER_WALLET || "";

type HorseData = {
  name: string;
  microchip: string;
  sex: "" | "M" | "F";
  birthDate: string;
  harasNascimentoId: string;
  harasAtualId: string;
  criadorId: string;
  proprietarioAtualId: string;
  paiId?: string;
  maeId?: string;
  farmName: string;
  city: string;
  state: string;
  cep: string;
  marks: string;
  observations: string;
  photoUrl: string;
  metadataUri: string;
};

const initialData: HorseData = {
  name: "",
  microchip: "",
  sex: "",
  birthDate: "",
  harasNascimentoId: "",
  harasAtualId: "",
  criadorId: "",
  proprietarioAtualId: "",
  paiId: "",
  maeId: "",
  farmName: "",
  city: "",
  state: "",
  cep: "",
  marks: "",
  observations: "",
  photoUrl: "",
  metadataUri: "",
};

export default function HorseRegistration() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<HorseData>(initialData);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isMinting, setIsMinting] = useState(false);

  const { data: users = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: listUsers,
  });

  const { data: haras = [], isLoading: loadingHaras } = useQuery({
    queryKey: ["haras"],
    queryFn: listHaras,
  });

  const { data: horses = [] } = useQuery({
    queryKey: ["horses"],
    queryFn: listHorses,
  });

  const createHarasMutation = useMutation({
    mutationFn: createHaras,
    onSuccess: async (newHaras) => {
      await queryClient.invalidateQueries({ queryKey: ["haras"] });
      setFormData((prev) => ({
        ...prev,
        harasNascimentoId: newHaras.id,
        harasAtualId: newHaras.id,
      }));
      toast.success("Haras cadastrado e selecionado automaticamente.");
    },
    onError: (error) => {
      const message = error instanceof Error ? error.message : "Erro ao criar haras.";
      toast.error(message);
    },
  });

  const createHorseMutation = useMutation({
    mutationFn: createHorse,
    onSuccess: (horse) => {
      // handled in handleSubmit after blockchain flow
    },
    onError: (error) => {
      const message = error instanceof Error ? error.message : "Erro ao cadastrar cavalo.";
      toast.error(message);
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        setFormData((prev) => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const validateRequiredFields = () => {
    const required = [
      { value: formData.name, label: "Nome do cavalo" },
      { value: formData.microchip, label: "Microchip" },
      { value: formData.sex, label: "Sexo" },
      { value: formData.birthDate, label: "Data de nascimento" },
      { value: formData.harasNascimentoId, label: "Haras de nascimento" },
      { value: formData.harasAtualId, label: "Haras atual" },
      { value: formData.criadorId, label: "Criador" },
      { value: formData.proprietarioAtualId, label: "Proprietário" },
    ];

    const missing = required.filter((field) => !field.value);
    if (missing.length) {
      toast.error(`Preencha os campos obrigatórios: ${missing.map((m) => m.label).join(", ")}`);
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateRequiredFields()) return;

    if (!DEFAULT_OWNER_WALLET) {
      toast.error("Carteira custodial não configurada (defina VITE_OWNER_WALLET).");
      return;
    }

    setIsMinting(true);

    try {
      const horse = await createHorseMutation.mutateAsync({
        nome: formData.name,
        microchip: formData.microchip,
        sexo: formData.sex as "M" | "F",
        dataNascimento: formData.birthDate,
        harasNascimentoId: formData.harasNascimentoId,
        harasAtualId: formData.harasAtualId,
        criadorId: formData.criadorId,
        proprietarioAtualId: formData.proprietarioAtualId,
        paiId: formData.paiId || undefined,
        maeId: formData.maeId || undefined,
      });

      // Conferir se já existe registro definitivo antes de mintar
      const horseDetails = await getHorse(horse.id);
      const hasDefinitive =
        !!horseDetails.registroDefinitivo ||
        horseDetails.registros?.some((r) => r.tipo?.toUpperCase() === "DEFINITIVO");

      if (hasDefinitive) {
        const nft = await mintHorseNft({
          cavaloId: horse.id,
          ownerAddress: DEFAULT_OWNER_WALLET,
          metadataUri: formData.metadataUri || undefined,
        });
        toast.success(`Cavalo cadastrado e NFT mintada (token ${nft.tokenId}).`);
      } else {
        toast.success(
          "Cavalo cadastrado. Para mintar a NFT, finalize o registro definitivo."
        );
      }

      queryClient.invalidateQueries({ queryKey: ["horses"] });
      navigate(`/horses/${horse.id}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao cadastrar cavalo/NFT.";
      toast.error(message);
    } finally {
      setIsMinting(false);
    }
  };

  const handleCreateHaras = async () => {
    if (!formData.farmName || !formData.city || !formData.state || !formData.cep) {
      toast.error("Preencha nome, cidade, estado e CEP para cadastrar um haras.");
      return;
    }

    if (!formData.proprietarioAtualId) {
      toast.error("Selecione o proprietário do haras.");
      return;
    }

    await createHarasMutation.mutateAsync({
      nome: formData.farmName,
      cidade: formData.city,
      estado: formData.state,
      cep: formData.cep,
      proprietarioId: formData.proprietarioAtualId,
    });
  };

  const userOptions = useMemo(
    () => users.map((user: ApiUser) => ({ value: user.id, label: `${user.nome} ${user.sobrenome}` })),
    [users]
  );

  const harasOptions = useMemo(
    () => haras.map((h: ApiHaras) => ({ value: h.id, label: `${h.nome} — ${h.cidade}/${h.estado}` })),
    [haras]
  );

  const horseOptions = useMemo(
    () =>
      horses.map((horse) => ({
        value: horse.id,
        label: `${horse.nome} ${horse.microchip ? `• ${horse.microchip}` : ""}`,
      })),
    [horses]
  );

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <FormSection
            title="Dados gerais do cavalo"
            description="Os campos abaixo são obrigatórios para o backend do Horshare."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="name">Nome do cavalo *</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ex: Bruna do Muiraquitã"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="microchip">Microchip *</Label>
                <Input
                  id="microchip"
                  name="microchip"
                  placeholder="Ex: 985123456789012"
                  value={formData.microchip}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sex">Sexo *</Label>
                <select
                  id="sex"
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Selecione</option>
                  <option value="M">Macho</option>
                  <option value="F">Fêmea</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Data de nascimento *</Label>
                <Input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );
      case 1:
        return (
          <FormSection
            title="Propriedade e haras"
            description="Seleciona criador, proprietário e haras vinculados ao cavalo."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="criadorId">Criador *</Label>
                <select
                  id="criadorId"
                  name="criadorId"
                  value={formData.criadorId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  disabled={loadingUsers}
                >
                  <option value="">Selecione</option>
                  {userOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="proprietarioAtualId">Proprietário *</Label>
                <select
                  id="proprietarioAtualId"
                  name="proprietarioAtualId"
                  value={formData.proprietarioAtualId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  disabled={loadingUsers}
                >
                  <option value="">Selecione</option>
                  {userOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="harasNascimentoId">Haras de nascimento *</Label>
                <select
                  id="harasNascimentoId"
                  name="harasNascimentoId"
                  value={formData.harasNascimentoId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  disabled={loadingHaras}
                >
                  <option value="">Selecione</option>
                  {harasOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="harasAtualId">Haras atual *</Label>
                <select
                  id="harasAtualId"
                  name="harasAtualId"
                  value={formData.harasAtualId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  disabled={loadingHaras}
                >
                  <option value="">Selecione</option>
                  {harasOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="farmName">Cadastrar novo haras (opcional)</Label>
                <Input
                  id="farmName"
                  name="farmName"
                  placeholder="Nome do haras"
                  value={formData.farmName}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="city">Cidade</Label>
                  <Input id="city" name="city" value={formData.city} onChange={handleChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">UF</Label>
                  <Input id="state" name="state" value={formData.state} onChange={handleChange} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cep">CEP</Label>
                <Input id="cep" name="cep" value={formData.cep} onChange={handleChange} />
              </div>
              <div className="flex items-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCreateHaras}
                  disabled={createHarasMutation.isPending}
                  className="w-full"
                >
                  {createHarasMutation.isPending ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Registrando haras...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4" />
                      Criar e selecionar haras
                    </>
                  )}
                </Button>
              </div>
            </div>
          </FormSection>
        );
      case 2:
        return (
          <FormSection
            title="Genealogia (opcional)"
            description="Selecione pai e mãe se já estiverem cadastrados."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="paiId">Pai</Label>
                <select
                  id="paiId"
                  name="paiId"
                  value={formData.paiId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Selecione</option>
                  {horseOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maeId">Mãe</Label>
                <select
                  id="maeId"
                  name="maeId"
                  value={formData.maeId}
                  onChange={handleChange}
                  className="flex h-12 w-full rounded-lg border-2 border-input bg-background px-4 py-3 text-body transition-all duration-200 hover:border-wood-medium focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">Selecione</option>
                  {horseOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </FormSection>
        );
      case 3:
        return (
          <FormSection
            title="Documentos e observações"
            description="Essas informações são opcionais e ajudam na revisão manual."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="marks">Marcas e sinais</Label>
                <Textarea
                  id="marks"
                  name="marks"
                  placeholder="Descreva marcas ou sinais visíveis"
                  value={formData.marks}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="observations">Observações gerais</Label>
                <Textarea
                  id="observations"
                  name="observations"
                  placeholder="Use este campo para informações adicionais."
                  value={formData.observations}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="photo">Foto do cavalo</Label>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  {photoPreview ? (
                    <div className="relative">
                      <img
                        src={photoPreview}
                        alt="Pré-visualização do cavalo"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview(null);
                          setFormData((prev) => ({ ...prev, photoUrl: "" }));
                        }}
                        className="absolute top-2 right-2 p-2 bg-background rounded-full shadow"
                        aria-label="Remover foto"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="h-12 w-12 rounded-full bg-muted mx-auto flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold">Arraste uma foto ou clique para enviar</p>
                        <p className="text-sm text-muted-foreground">
                          Formatos PNG, JPG. Este campo é opcional e não é enviado ao backend ainda.
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2 cursor-pointer text-primary hover:underline">
                        <Upload className="h-4 w-4" />
                        <span>Selecionar arquivo</span>
                        <input
                          id="photo"
                          name="photo"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handlePhotoChange}
                        />
                      </label>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FormSection>
        );
      case 4:
        return (
          <FormSection
            title="Revisão final"
            description="Confirme os dados que serão enviados ao backend."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-4 rounded-lg bg-accent">
                <p className="text-sm text-muted-foreground">Nome</p>
                <p className="font-semibold text-lg">{formData.name || "—"}</p>
              </div>
              <div className="p-4 rounded-lg bg-accent">
                <p className="text-sm text-muted-foreground">Microchip</p>
                <p className="font-semibold text-lg">{formData.microchip || "—"}</p>
              </div>
              <div className="p-4 rounded-lg bg-accent">
                <p className="text-sm text-muted-foreground">Sexo</p>
                <p className="font-semibold text-lg">
                  {formData.sex === "M" ? "Macho" : formData.sex === "F" ? "Fêmea" : "—"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent">
                <p className="text-sm text-muted-foreground">Nascimento</p>
                <p className="font-semibold text-lg">
                  {formData.birthDate ? new Date(formData.birthDate).toLocaleDateString("pt-BR") : "—"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent sm:col-span-2">
                <p className="text-sm text-muted-foreground">Haras selecionados</p>
                <p className="font-semibold text-lg">
                  Nascimento:{" "}
                  {harasOptions.find((h) => h.value === formData.harasNascimentoId)?.label || "—"}
                </p>
                <p className="font-semibold text-lg">
                  Atual: {harasOptions.find((h) => h.value === formData.harasAtualId)?.label || "—"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent sm:col-span-2">
                <p className="text-sm text-muted-foreground">Proprietário e criador</p>
                <p className="font-semibold text-lg">
                  Proprietário: {userOptions.find((u) => u.value === formData.proprietarioAtualId)?.label || "—"}
                </p>
                <p className="font-semibold text-lg">
                  Criador: {userOptions.find((u) => u.value === formData.criadorId)?.label || "—"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent sm:col-span-2">
                <p className="text-sm text-muted-foreground">Blockchain</p>
                <p className="font-semibold text-lg">
                  NFT custodial: {DEFAULT_OWNER_WALLET ? `${DEFAULT_OWNER_WALLET.slice(0, 6)}...${DEFAULT_OWNER_WALLET.slice(-4)}` : "Carteira não configurada"}
                </p>
                <p className="text-sm text-muted-foreground">
                  A tokenização é automática após o cadastro.
                </p>
              </div>
            </div>
          </FormSection>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background wood-texture">
      <Header />
      <main className="container py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="flex items-center gap-3 mb-6">
              <button
                onClick={() => navigate("/horses")}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Voltar para lista
              </button>
              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                Integração backend ativa
              </span>
            </div>

            <StepIndicator steps={steps} currentStep={currentStep} className="mb-6" />

            <Card variant="elevated" className="animate-fade-in-up">
              <CardContent className="pt-6 space-y-6">{renderStep()}</CardContent>
            </Card>

            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                <ArrowLeft className="h-4 w-4" />
                Voltar
              </Button>
              {currentStep === steps.length - 1 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={createHorseMutation.isPending || isMinting}
                  variant="hero"
                  className="gap-2"
                >
                  {createHorseMutation.isPending || isMinting ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Enviando / mintando...
                    </>
                  ) : (
                    <>
                      <Check className="h-4 w-4" />
                      Cadastrar cavalo
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleNext}>
                  Avançar
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="lg:w-1/3">
            <Card variant="default" className="sticky top-24 animate-fade-in">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">Como funciona?</h3>
                    <p className="text-sm text-muted-foreground">
                      As informações obrigatórias são enviadas diretamente para o backend NestJS.
                    </p>
                  </div>
                </div>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                  <li>Campos obrigatórios: nome, microchip, sexo, data, haras, criador e proprietário.</li>
                  <li>Use o botão "Criar haras" para registrar um haras no backend sem sair da tela.</li>
                  <li>Genealogia é opcional e pode ser preenchida se os pais já estiverem cadastrados.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
