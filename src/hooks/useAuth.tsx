import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface AuthUser {
  name: string;
  email: string;
  role: 'Admin' | 'Agent' | 'Manager';
}

// Demo credentials shown on the login screen.
// IMPORTANT: replace this with real backend authentication.
export const DEMO_CREDENTIALS = {
  email: 'demo@callerai.app',
  password: 'demo1234',
  name: 'Demo User',
  role: 'Admin' as const,
};

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  forgotPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'caller-auth-user';

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  function persist(u: AuthUser | null) {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  }

  async function signIn(email: string, password: string) {
    await delay(700);
    if (
      email.toLowerCase() === DEMO_CREDENTIALS.email &&
      password === DEMO_CREDENTIALS.password
    ) {
      persist({
        name: DEMO_CREDENTIALS.name,
        email: DEMO_CREDENTIALS.email,
        role: DEMO_CREDENTIALS.role,
      });
      return;
    }
    // Mock: any other email/password is also accepted in this demo build.
    persist({
      name: email.split('@')[0].replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role: 'Admin',
    });
  }

  async function signUp(name: string, email: string, _password: string) {
    await delay(900);
    persist({ name, email, role: 'Admin' });
  }

  function signOut() {
    persist(null);
  }

  async function forgotPassword(_email: string) {
    await delay(800);
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
