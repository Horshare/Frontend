import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const isLoggedIn = !!user;

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-wood-medium wood-texture-light backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">H</span>
          </div>
          <span className="font-heading text-2xl font-bold text-foreground">Horshare</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {isLoggedIn ? (
            <>
              <Link
                to="/horses"
                className={cn(
                  "text-body font-medium transition-colors hover:text-primary",
                  location.pathname === "/horses" && "text-primary"
                )}
              >
                Meus Cavalos
              </Link>
              <Link
                to="/horses/new"
                className={cn(
                  "text-body font-medium transition-colors hover:text-primary",
                  location.pathname === "/horses/new" && "text-primary"
                )}
              >
                Cadastrar Cavalo
              </Link>
              <Link
                to="/haras"
                className={cn(
                  "text-body font-medium transition-colors hover:text-primary",
                  location.pathname.startsWith("/haras") && "text-primary"
                )}
              >
                Haras
              </Link>
              <Button variant="outline" size="sm" onClick={() => logout()}>
                <User className="h-4 w-4" />
                Sair
              </Button>
            </>
          ) : (
            <>
              <a href="#como-funciona" className="text-body font-medium transition-colors hover:text-primary">
                Como funciona
              </a>
              <a href="#beneficios" className="text-body font-medium transition-colors hover:text-primary">
                Benefícios
              </a>
              <a href="#faq" className="text-body font-medium transition-colors hover:text-primary">
                Dúvidas
              </a>
              <Link to="/login">
                <Button variant="ghost">Entrar</Button>
              </Link>
              <Link to="/signup">
                <Button>Começar agora</Button>
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 animate-fade-in">
          <nav className="flex flex-col gap-4">
            {isLoggedIn ? (
              <>
                <Link
                  to="/horses"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Meus Cavalos
                </Link>
                <Link
                  to="/horses/new"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Cadastrar Cavalo
                </Link>
                <Link
                  to="/haras"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Haras
                </Link>
                <Button variant="outline" className="w-full" onClick={() => logout()}>
                  <User className="h-4 w-4" />
                  Sair
                </Button>
              </>
            ) : (
              <>
                <a
                  href="#como-funciona"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Como funciona
                </a>
                <a
                  href="#beneficios"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Benefícios
                </a>
                <a
                  href="#faq"
                  className="text-body font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dúvidas
                </a>
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full">Entrar</Button>
                </Link>
                <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full">Começar agora</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
