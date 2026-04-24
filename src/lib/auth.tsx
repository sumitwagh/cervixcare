import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const STORAGE_KEY = "hpv_auth_user";

export const DEMO_EMAIL = "nurse.amelia@cervix-care.health";
export const DEMO_PASSWORD = "demo1234";

export type AuthUser = {
  name: string;
  email: string;
  role: string;
  initials: string;
  unit: string;
};

const DEMO_USER: AuthUser = {
  name: "Amelia Hartwell, RN",
  email: DEMO_EMAIL,
  role: "Senior Screening Nurse",
  initials: "AH",
  unit: "Women's Health · Block C",
};

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 600));
    if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      throw new Error("Invalid credentials. Use the prefilled demo login.");
    }
    setUser(DEMO_USER);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
