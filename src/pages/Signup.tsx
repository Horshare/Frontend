import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FormSection } from "@/components/FormSection";
import { Check, Copy, Eye, EyeOff, Wallet, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { createUser } from "@/lib/api";

type FormData = {
  firstName: string;
  lastName: string;
  document: string;
  birthDate: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [createdUserId, setCreatedUserId] = useState("");
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    document: "",
    birthDate: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Informe seu nome";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Informe seu sobrenome";
    }

    if (!formData.document.trim()) {
      newErrors.document = "Por favor, informe seu CPF";
    }

    if (!formData.birthDate.trim()) {
      newErrors.birthDate = "Informe sua data de nascimento";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Por favor, informe seu e-mail";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Por favor, informe um e-mail válido";
    }

    if (!formData.password) {
      newErrors.password = "Por favor, crie uma senha";
    } else if (formData.password.length < 6) {
      newErrors.password = "A senha deve ter pelo menos 6 caracteres";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "As senhas não conferem";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const user = await createUser({
        nome: formData.firstName.trim(),
        sobrenome: formData.lastName.trim(),
        cpf: formData.document.trim(),
        dataNascimento: formData.birthDate,
        email: formData.email.trim(),
        senha: formData.password,
      });

      const mockAddress = `0x${Array.from({ length: 40 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join("")}`;

      setWalletAddress(mockAddress);
      setCreatedUserId(user.id);
      setIsComplete(true);
      toast.success("Conta criada com sucesso!");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao criar conta.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyWalletAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    toast.success("Endereço copiado!");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12 md:py-20">
          <Card variant="elevated" className="max-w-lg mx-auto animate-scale-in">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-success/20 flex items-center justify-center">
                <Check className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl">Conta criada com sucesso!</CardTitle>
              <CardDescription className="text-body">
                Sua conta Horshare está pronta para usar.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-4 rounded-lg bg-accent border-2 border-border">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    ID do usuário (backend)
                  </span>
                </div>
                <code className="block text-sm bg-background px-3 py-2 rounded border border-border overflow-hidden text-ellipsis mb-4">
                  {createdUserId}
                </code>
                <div className="flex items-center gap-3 mb-3">
                  <Wallet className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Sua Carteira Digital Horshare</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  Criamos automaticamente uma carteira digital para cuidar da parte
                  técnica. Você não precisa se preocupar com isso.
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 text-sm bg-background px-3 py-2 rounded border border-border overflow-hidden text-ellipsis">
                    {walletAddress.slice(0, 10)}...{walletAddress.slice(-8)}
                  </code>
                  <Button variant="outline" size="icon" onClick={copyWalletAddress}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <h4 className="font-semibold mb-2">Próximo passo</h4>
                <p className="text-sm text-muted-foreground">
                  Agora você pode cadastrar seu primeiro cavalo e começar a
                  tokenização!
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button onClick={() => navigate("/horses/new")} className="w-full">
                  Cadastrar meu primeiro cavalo
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate("/horses")}
                  className="w-full"
                >
                  Ir para meu painel
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12 md:py-20">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Crie sua conta Horshare
            </h1>
            <p className="text-body text-muted-foreground">
              Com esta conta, você poderá cadastrar seus cavalos e acompanhar
              seus tokens em um só lugar.
            </p>
          </div>

          <Card variant="elevated" className="animate-fade-in-up">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormSection title="Dados pessoais">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Nome</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        placeholder="Ex: José"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? "border-destructive" : ""}
                      />
                      {errors.firstName && (
                        <p className="text-sm text-destructive">{errors.firstName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Sobrenome</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        placeholder="Ex: Carlos Silva"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? "border-destructive" : ""}
                      />
                      {errors.lastName && (
                        <p className="text-sm text-destructive">{errors.lastName}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="document">CPF</Label>
                      <Input
                        id="document"
                        name="document"
                        placeholder="Ex: 123.456.789-00"
                        value={formData.document}
                        onChange={handleChange}
                        className={errors.document ? "border-destructive" : ""}
                      />
                      {errors.document && (
                        <p className="text-sm text-destructive">{errors.document}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="birthDate">Data de nascimento</Label>
                      <Input
                        id="birthDate"
                        name="birthDate"
                        type="date"
                        value={formData.birthDate}
                        onChange={handleChange}
                        className={errors.birthDate ? "border-destructive" : ""}
                      />
                      {errors.birthDate && (
                        <p className="text-sm text-destructive">{errors.birthDate}</p>
                      )}
                    </div>
                  </div>
                </FormSection>

                <FormSection title="Contato">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Ex: jose@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>
                  </div>
                </FormSection>

                <FormSection title="Segurança">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="password">Senha</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Crie uma senha segura"
                          value={formData.password}
                          onChange={handleChange}
                          className={errors.password ? "border-destructive pr-10" : "pr-10"}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                          ) : (
                            <Eye className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="text-sm text-destructive">{errors.password}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirme a senha</Label>
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Digite a senha novamente"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={errors.confirmPassword ? "border-destructive" : ""}
                      />
                      {errors.confirmPassword && (
                        <p className="text-sm text-destructive">
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>
                </FormSection>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-pulse-gentle">Criando sua conta...</span>
                    </>
                  ) : (
                    "Criar minha conta"
                  )}
                </Button>

                <p className="text-sm text-center text-muted-foreground">
                  Ao criar sua conta, você concorda com nossos{" "}
                  <a href="#" className="text-primary hover:underline">
                    Termos de Uso
                  </a>{" "}
                  e{" "}
                  <a href="#" className="text-primary hover:underline">
                    Política de Privacidade
                  </a>
                  .
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
