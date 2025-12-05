import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t-4 border-wood-medium wood-texture-dark text-secondary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Logo e descrição */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">H</span>
              </div>
              <span className="font-heading text-2xl font-bold text-foreground">Horshare</span>
            </Link>
            <p className="text-body text-secondary-foreground/80 max-w-md">
              Transformando o valor dos seus cavalos em cotas digitais, com segurança 
              e simplicidade. Tecnologia de ponta para o campo.
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-secondary-foreground">Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#como-funciona" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#beneficios" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#faq" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Dúvidas frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4 text-secondary-foreground">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Termos de uso
                </a>
              </li>
              <li>
                <a href="#" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Política de privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-body text-secondary-foreground/70 hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-wood-medium/30">
          <p className="text-sm text-secondary-foreground/60 text-center">
            © {new Date().getFullYear()} Horshare. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
