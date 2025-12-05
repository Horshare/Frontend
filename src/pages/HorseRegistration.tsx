import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
} from "lucide-react";
import { toast } from "sonner";

const steps = [
  "Dados gerais",
  "Propriedade",
  "Medições",
  "Genealogia",
  "Marcas",
  "Documentos",
  "Revisão",
];

type HorseData = {
  // Step 1 - Dados gerais
  name: string;
  registrationNumber: string;
  chipNumber: string;
  sex: string;
  birthDate: string;
  breed: string;
  coat: string;
  // Step 2 - Propriedade
  ownerName: string;
  ownerDocument: string;
  breederName: string;
  farmName: string;
  city: string;
  state: string;
  // Step 3 - Medições
  heightWithers: string;
  bodyLength: string;
  thoracicPerimeter: string;
  additionalMeasures: string;
  // Step 4 - Genealogia
  fatherName: string;
  fatherRegistration: string;
  motherName: string;
  motherRegistration: string;
  // Step 5 - Marcas
  marks: string;
  observations: string;
  dnaStatus: string;
  // Step 6 - Documentos
  photoUrl: string;
  documentUrl: string;
};

const initialData: HorseData = {
  name: "",
  registrationNumber: "",
  chipNumber: "",
  sex: "",
  birthDate: "",
  breed: "",
  coat: "",
  ownerName: "",
  ownerDocument: "",
  breederName: "",
  farmName: "",
  city: "",
  state: "",
  heightWithers: "",
  bodyLength: "",
  thoracicPerimeter: "",
  additionalMeasures: "",
  fatherName: "",
  fatherRegistration: "",
  motherName: "",
  motherRegistration: "",
  marks: "",
  observations: "",
  dnaStatus: "",
  photoUrl: "",
  documentUrl: "",
};

export default function HorseRegistration() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<HorseData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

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

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simula envio ao backend
    // Em produção, aqui seria a integração com API de cadastro de cavalos
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast.success("Cavalo cadastrado com sucesso!");
    navigate("/horses");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <FormSection
            title="Dados gerais do cavalo"
            description="Informe os dados principais do registro oficial."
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
                <Label htmlFor="registrationNumber">Número de registro *</Label>
                <Input
                  id="registrationNumber"
                  name="registrationNumber"
                  placeholder="Ex: CAM-2024-00145"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="chipNumber">Número do chip (microchip)</Label>
                <Input
                  id="chipNumber"
                  name="chipNumber"
                  placeholder="Ex: 985123456789012"
                  value={formData.chipNumber}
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
                  <option value="Macho">Macho</option>
                  <option value="Fêmea">Fêmea</option>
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

              <div className="space-y-2">
                <Label htmlFor="breed">Raça *</Label>
                <Input
                  id="breed"
                  name="breed"
                  placeholder="Ex: Campolina"
                  value={formData.breed}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coat">Pelagem *</Label>
                <Input
                  id="coat"
                  name="coat"
                  placeholder="Ex: Lobuna, Alazã"
                  value={formData.coat}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );

      case 1:
        return (
          <FormSection
            title="Propriedade e origem"
            description="Dados do proprietário e do local de criação."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ownerName">Nome do proprietário *</Label>
                <Input
                  id="ownerName"
                  name="ownerName"
                  placeholder="Ex: José Carlos Silva"
                  value={formData.ownerName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerDocument">CPF/CNPJ do proprietário *</Label>
                <Input
                  id="ownerDocument"
                  name="ownerDocument"
                  placeholder="Ex: 123.456.789-00"
                  value={formData.ownerDocument}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="breederName">Nome do criador</Label>
                <Input
                  id="breederName"
                  name="breederName"
                  placeholder="Ex: Haras Muiraquitã"
                  value={formData.breederName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="farmName">Fazenda / Haras</Label>
                <Input
                  id="farmName"
                  name="farmName"
                  placeholder="Ex: Sítio Muiraquitã"
                  value={formData.farmName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">Cidade</Label>
                <Input
                  id="city"
                  name="city"
                  placeholder="Ex: Governador Valadares"
                  value={formData.city}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">Estado</Label>
                <Input
                  id="state"
                  name="state"
                  placeholder="Ex: MG"
                  maxLength={2}
                  value={formData.state}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );

      case 2:
        return (
          <FormSection
            title="Medições e características físicas"
            description="Informe as medidas do cavalo (em metros ou centímetros)."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="heightWithers">Altura na cernelha (m)</Label>
                <Input
                  id="heightWithers"
                  name="heightWithers"
                  type="number"
                  step="0.01"
                  placeholder="Ex: 1.58"
                  value={formData.heightWithers}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bodyLength">Comprimento do corpo (m)</Label>
                <Input
                  id="bodyLength"
                  name="bodyLength"
                  type="number"
                  step="0.01"
                  placeholder="Ex: 1.65"
                  value={formData.bodyLength}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="thoracicPerimeter">Perímetro torácico (m)</Label>
                <Input
                  id="thoracicPerimeter"
                  name="thoracicPerimeter"
                  type="number"
                  step="0.01"
                  placeholder="Ex: 1.85"
                  value={formData.thoracicPerimeter}
                  onChange={handleChange}
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <Label htmlFor="additionalMeasures">Medidas adicionais</Label>
                <Textarea
                  id="additionalMeasures"
                  name="additionalMeasures"
                  placeholder="Outras medidas relevantes..."
                  value={formData.additionalMeasures}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );

      case 3:
        return (
          <FormSection
            title="Genealogia (Pai e Mãe)"
            description="Essas informações ajudam a registrar a linhagem do cavalo na plataforma."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fatherName">Nome do pai</Label>
                <Input
                  id="fatherName"
                  name="fatherName"
                  placeholder="Ex: Imperador do Vale"
                  value={formData.fatherName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fatherRegistration">Registro do pai</Label>
                <Input
                  id="fatherRegistration"
                  name="fatherRegistration"
                  placeholder="Ex: CAM-2015-00089"
                  value={formData.fatherRegistration}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherName">Nome da mãe</Label>
                <Input
                  id="motherName"
                  name="motherName"
                  placeholder="Ex: Estrela da Manhã"
                  value={formData.motherName}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="motherRegistration">Registro da mãe</Label>
                <Input
                  id="motherRegistration"
                  name="motherRegistration"
                  placeholder="Ex: CAM-2014-00234"
                  value={formData.motherRegistration}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );

      case 4:
        return (
          <FormSection
            title="Marcas, sinais e observações"
            description="Descreva características distintivas do cavalo."
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="marks">Marcas e sinais</Label>
                <Textarea
                  id="marks"
                  name="marks"
                  placeholder="Ex: Redemoinhos na testa e pescoço. Mancha branca no chanfro."
                  value={formData.marks}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observations">Observações gerais</Label>
                <Textarea
                  id="observations"
                  name="observations"
                  placeholder="Ex: Excelente temperamento, indicado para apresentações."
                  value={formData.observations}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dnaStatus">Status do teste de DNA</Label>
                <Input
                  id="dnaStatus"
                  name="dnaStatus"
                  placeholder="Ex: Verificado / Pendente"
                  value={formData.dnaStatus}
                  onChange={handleChange}
                />
              </div>
            </div>
          </FormSection>
        );

      case 5:
        return (
          <FormSection
            title="Documentos e fotos"
            description="Envie a foto do cavalo e o documento de registro oficial."
          >
            <div className="space-y-6">
              <div className="space-y-3">
                <Label>Foto principal do cavalo *</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  {photoPreview ? (
                    <div className="relative inline-block">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="max-h-48 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview(null);
                          setFormData((prev) => ({ ...prev, photoUrl: "" }));
                        }}
                        className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handlePhotoChange}
                      />
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                          <ImageIcon className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-body font-medium">
                          Clique para enviar foto
                        </span>
                        <span className="text-sm text-muted-foreground">
                          JPG, PNG até 10MB
                        </span>
                      </div>
                    </label>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Documento de registro (opcional)</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <label className="cursor-pointer">
                    <input type="file" accept=".pdf,image/*" className="hidden" />
                    <div className="flex flex-col items-center gap-2">
                      <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <span className="text-body font-medium">
                        Clique para enviar documento
                      </span>
                      <span className="text-sm text-muted-foreground">
                        PDF ou imagem até 10MB
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </FormSection>
        );

      case 6:
        return (
          <FormSection
            title="Revise as informações"
            description="Confira os dados antes de confirmar o cadastro."
          >
            <div className="space-y-4">
              <Card variant="outline">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-3">Dados gerais</h4>
                  <dl className="grid grid-cols-2 gap-2 text-sm">
                    <dt className="text-muted-foreground">Nome:</dt>
                    <dd>{formData.name || "-"}</dd>
                    <dt className="text-muted-foreground">Registro:</dt>
                    <dd>{formData.registrationNumber || "-"}</dd>
                    <dt className="text-muted-foreground">Sexo:</dt>
                    <dd>{formData.sex || "-"}</dd>
                    <dt className="text-muted-foreground">Raça:</dt>
                    <dd>{formData.breed || "-"}</dd>
                    <dt className="text-muted-foreground">Pelagem:</dt>
                    <dd>{formData.coat || "-"}</dd>
                  </dl>
                </CardContent>
              </Card>

              <Card variant="outline">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-3">Propriedade</h4>
                  <dl className="grid grid-cols-2 gap-2 text-sm">
                    <dt className="text-muted-foreground">Proprietário:</dt>
                    <dd>{formData.ownerName || "-"}</dd>
                    <dt className="text-muted-foreground">Fazenda:</dt>
                    <dd>{formData.farmName || "-"}</dd>
                    <dt className="text-muted-foreground">Local:</dt>
                    <dd>
                      {formData.city && formData.state
                        ? `${formData.city} - ${formData.state}`
                        : "-"}
                    </dd>
                  </dl>
                </CardContent>
              </Card>

              <Card variant="outline">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-3">Genealogia</h4>
                  <dl className="grid grid-cols-2 gap-2 text-sm">
                    <dt className="text-muted-foreground">Pai:</dt>
                    <dd>{formData.fatherName || "-"}</dd>
                    <dt className="text-muted-foreground">Mãe:</dt>
                    <dd>{formData.motherName || "-"}</dd>
                  </dl>
                </CardContent>
              </Card>

              {photoPreview && (
                <Card variant="outline">
                  <CardContent className="pt-4">
                    <h4 className="font-semibold mb-3">Foto</h4>
                    <img
                      src={photoPreview}
                      alt="Preview do cavalo"
                      className="max-h-32 rounded-lg"
                    />
                  </CardContent>
                </Card>
              )}
            </div>
          </FormSection>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              Cadastrar novo cavalo
            </h1>
            <p className="text-body text-muted-foreground">
              Preencha os dados do seu cavalo para preparar a tokenização.
            </p>
          </div>

          <StepIndicator steps={steps} currentStep={currentStep} className="mb-8" />

          <Card variant="elevated" className="animate-fade-in-up">
            <CardContent className="pt-6">{renderStep()}</CardContent>
          </Card>

          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button onClick={handleNext}>
                Próximo
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="hero"
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="animate-pulse-gentle">Cadastrando...</span>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    Confirmar cadastro
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
