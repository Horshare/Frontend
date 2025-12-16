import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProfile, login as apiLogin, setStoredToken, getStoredToken, type ApiUserSummary } from "@/lib/api";

type AuthContextType = {
  user: ApiUserSummary | null;
  token: string | null;
  login: (params: { email: string; senha: string }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUserSummary | null>(null);
  const [token, setToken] = useState<string | null>(getStoredToken());
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const bootstrap = async () => {
      const stored = getStoredToken();
      if (!stored) return;
      setIsLoading(true);
      try {
        const profile = await getProfile();
        setUser(profile);
        setToken(stored);
      } catch {
        // token inválido
        setStoredToken(null);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async ({ email, senha }: { email: string; senha: string }) => {
    setIsLoading(true);
    try {
      const { access_token, user: loggedUser } = await apiLogin({ email, senha });
      setStoredToken(access_token);
      setToken(access_token);
      setUser(loggedUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setStoredToken(null);
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      isLoading,
    }),
    [user, token, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}
