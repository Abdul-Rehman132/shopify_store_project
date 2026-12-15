"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type UserSummary = {
  name: string;
  ContactNo: string;
  email: string;
};

type AuthContextValue = {
  ready: boolean;
  isAuthenticated: boolean;
  user: UserSummary | null;
  register: (name: string, ContactNo: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const TOKEN_KEY = "token";
const AuthContext = createContext<AuthContextValue | null>(null);

async function readResponse<T>(response: Response): Promise<T> {
  const result = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(result.error ?? "The request could not be completed.");
  }
  return result;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<UserSummary | null>(null);

 useEffect(() => {
    let active = true;
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setUser(null);
      setReady(true);
      return () => {
        active = false;
      };
    }

    fetch("/api/auth/verify", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        if (response.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          return null;
        }
        if (!response.ok) {
          throw new Error("Could not validate the saved session.");
        }
        return (await response.json()) as { user: UserSummary };
      })
      .then((result) => {
        if (!active) return;
        setUser(result ? result.user : null);
      })
      .catch((cause: unknown) => {
        console.error("Could not validate the saved Foundry session.", cause);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(
    async (name: string, ContactNo: string, email: string, password: string) => {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, ContactNo, email, password }),
      });
      await readResponse<{ message: string }>(response);
    },
    [],
  );

  const login = useCallback(async (email: string, password: string) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const result = await readResponse<{ token: string; user: UserSummary }>(response);
    localStorage.setItem(TOKEN_KEY, result.token);
    setUser(result.user);
  }, []);

  const logout = useCallback(async () => {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (!response.ok) throw new Error("Could not clear the server session.");
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      isAuthenticated: Boolean(user),
      user,
      register,
      login,
      logout,
    }),
    [login, logout, ready, register, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider.");
  return context;
}
