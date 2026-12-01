import { createContext, useState, useEffect, ReactNode } from "react";

export type AuthUser = {
  id: string;
  username: string;
  displayName: string;
  role: string;
};

type AuthContextType = {
  user: AuthUser | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  username: string;
  login: (user: AuthUser) => void;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Beim Start den Sitzungsstatus im Hauptprozess abfragen
  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const currentUser = await window.database.getCurrentSession();

        if (active) {
          setUser(currentUser);
        }
      } catch (error) {
        console.error("Sitzungsprüfung fehlgeschlagen:", error);

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      active = false;
    };
  }, []);

  // Benutzer nach erfolgreicher Anmeldung übernehmen
  function login(user: AuthUser) {
    setUser(user);
  }

  // Sitzung im Hauptprozess beenden
  async function logout() {
    try {
      await window.database.logout();
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: user !== null,
        isLoading,
        username: user?.username ?? "",
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
