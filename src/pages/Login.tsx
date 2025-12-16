import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FormSection } from "@/components/FormSection";
import { useAuth } from "@/hooks/useAuth";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const { login, user, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", senha: "" });
  const [errors, setErrors] = useState<{ email?: string; senha?: string }>({});

  useEffect(() => {
    if (user) {
      navigate("/horses");
    }
  }, [user, navigate]);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!form.email.trim()) newErrors.email = "Informe seu e-mail";
    if (!form.senha.trim()) newErrors.senha = "Informe sua senha";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login({ email: form.email.trim(), senha: form.senha });
      toast.success("Login realizado com sucesso!");
      navigate("/horses");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao fazer login.";
      toast.error(message);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12 md:py-20">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Acesse sua conta
            </h1>
            <p className="text-body text-muted-foreground">
              Use suas credenciais cadastradas para entrar no painel Horshare.
            </p>
          </div>

          <Card variant="elevated" className="animate-fade-in-up">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LogIn className="h-5 w-5 text-primary" />
                Login
              </CardTitle>
              <CardDescription>Conectado ao backend: autenticação JWT</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormSection title="Credenciais">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="voce@email.com"
                        value={form.email}
                        onChange={handleChange}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="senha">Senha</Label>
                      <div className="relative">
                        <Input
                          id="senha"
                          name="senha"
                          type={showPassword ? "text" : "password"}
                          placeholder="Sua senha"
                          value={form.senha}
                          onChange={handleChange}
                          className={errors.senha ? "border-destructive pr-10" : "pr-10"}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                      {errors.senha && (
                        <p className="text-sm text-destructive">{errors.senha}</p>
                      )}
                    </div>
                  </div>
                </FormSection>

                <Button
                  type="submit"
                  variant="hero"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Entrando..." : "Entrar"}
                </Button>

                <p className="text-sm text-center text-muted-foreground">
                  Ainda não tem conta?{" "}
                  <Link to="/signup" className="text-primary hover:underline">
                    Criar conta
                  </Link>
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
