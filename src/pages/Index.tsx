import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Shield,
  FolderOpen,
  TrendingUp,
  UserPlus,
  FileText,
  Coins,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";
import heroImage from "@/assets/hero-horse.jpg";

const steps = [
  {
    icon: UserPlus,
    title: "Crie sua conta Horshare",
    description: "Cadastro simples e rápido. Cuidamos de toda a parte técnica para você.",
  },
  {
    icon: FileText,
    title: "Cadastre seu cavalo",
    description: "Informe os dados oficiais do registro. É como preencher um formulário comum.",
  },
  {
    icon: Coins,
    title: "Tokenize e acompanhe",
    description: "Gere cotas digitais do seu cavalo e acompanhe tudo pelo painel.",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Segurança",
    description:
      "Seus dados e registros são protegidos com tecnologia de ponta. Transparência total em todas as operações.",
  },
  {
    icon: FolderOpen,
    title: "Organização",
    description:
      "Todos os dados dos seus cavalos em um só lugar. Acesse de qualquer dispositivo, a qualquer hora.",
  },
  {
    icon: TrendingUp,
    title: "Oportunidade",
    description:
      "Facilite a divisão de propriedade e participação. Novas formas de valorizar seu plantel.",
  },
];

const faqs = [
  {
    question: "O que é tokenizar um cavalo?",
    answer:
      "Tokenizar significa criar cotas digitais que representam partes da propriedade de um cavalo. É como dividir o valor do animal em partes menores, facilitando vendas parciais ou sociedades.",
  },
  {
    question: "Eu preciso entender de criptomoeda?",
    answer:
      "Não! O Horshare cuida de toda a parte técnica. Você só precisa usar o sistema como qualquer outro site comum. Criamos automaticamente sua carteira digital Horshare.",
  },
  {
    question: "Meus dados são seguros?",
    answer:
      "Sim. Usamos tecnologia avançada para proteger todas as informações. Seus dados de registro e documentos ficam criptografados e acessíveis apenas para você.",
  },
  {
    question: "Quanto custa usar o Horshare?",
    answer:
      "Criar sua conta é gratuito. Cobramos uma pequena taxa apenas quando você realiza uma tokenização. Entre em contato para saber mais sobre nossos planos.",
  },
];

export default function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                Tokenize seus cavalos com{" "}
                <span className="text-primary">segurança</span> e{" "}
                <span className="text-primary">simplicidade</span>
              </h1>
              <p className="text-body-lg text-muted-foreground max-w-lg">
                Transforme o valor do seu cavalo em cotas digitais, com contratos
                seguros e gestão fácil direto do seu navegador. Tecnologia de ponta
                para o campo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button variant="hero" size="xl">
                    Começar agora
                  </Button>
                </Link>
                <a href="#como-funciona">
                  <Button variant="outline" size="xl">
                    Saiba mais
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative rounded-2xl overflow-hidden shadow-rustic-lg">
                <img
                  src={heroImage}
                  alt="Cavalo em fazenda ao pôr do sol"
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 md:-left-8 bg-card rounded-xl p-4 shadow-rustic-lg animate-scale-in" style={{ animationDelay: "0.5s" }}>
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">100% Seguro</p>
                    <p className="text-xs text-muted-foreground">Dados protegidos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="py-16 md:py-24 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Como funciona
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Em apenas 3 passos simples, você tokeniza seu cavalo e começa a
              aproveitar todos os benefícios.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card
                key={index}
                variant="elevated"
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-8 pb-6 text-center">
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">
                    {index + 1}
                  </div>
                  <div className="mt-4 mb-4 mx-auto h-16 w-16 rounded-xl bg-accent flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-body text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="beneficios" className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Por que usar o Horshare?
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              Desenvolvido pensando em criadores e proprietários de cavalos que
              buscam modernizar a gestão do seu plantel.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                variant="wood"
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6 pb-6">
                  <div className="mb-4 h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <benefit.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-body text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Quem somos
              </h2>
              <p className="text-body-lg opacity-90 mb-6">
                O Horshare nasceu da união entre criadores de cavalos e
                especialistas em tecnologia. Nosso objetivo é trazer inovação para
                o campo, mantendo a simplicidade que o produtor rural precisa.
              </p>
              <p className="text-body opacity-80">
                Acreditamos que a tokenização pode revolucionar o mercado equestre
                brasileiro, democratizando o acesso a cavalos de qualidade e
                criando novas oportunidades para criadores de todos os tamanhos.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Segurança", icon: "🛡️" },
                { label: "Transparência", icon: "🔍" },
                { label: "Tecnologia Simplificada", icon: "⚡" },
              ].map((badge, index) => (
                <div
                  key={index}
                  className="bg-secondary-foreground/10 rounded-xl p-4 text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="text-3xl mb-2 block">{badge.icon}</span>
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dúvidas frequentes
            </h2>
            <p className="text-body-lg text-muted-foreground">
              Tire suas dúvidas sobre o Horshare e a tokenização de cavalos.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                variant="default"
                className="cursor-pointer transition-all"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <CardContent className="p-0">
                  <button className="w-full flex items-center justify-between p-5 text-left">
                    <span className="font-heading text-lg font-semibold pr-4">
                      {faq.question}
                    </span>
                    {openFaq === index ? (
                      <ChevronUp className="h-5 w-5 flex-shrink-0 text-primary" />
                    ) : (
                      <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-5 animate-fade-in">
                      <p className="text-body text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Pronto para começar?
          </h2>
          <p className="text-body-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Junte-se aos criadores que já estão aproveitando o futuro da
            tokenização de cavalos. Cadastro rápido e gratuito.
          </p>
          <Link to="/signup">
            <Button
              variant="outline"
              size="xl"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              Criar minha conta grátis
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
