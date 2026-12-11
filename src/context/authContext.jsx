"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);
const TOKEN_KEY = "moc_jwt";

function getToken() {
  return window.localStorage.getItem(TOKEN_KEY);
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function restoreSession() {
      try {
        const token = getToken();
        if (!token) {
          setUser(null);
          setReady(true);
          return;
        }
        const response = await fetch("/api/auth/me", {
          cache: "no-store",
          headers: authHeaders(),
        });
        const result = await response.json();
        setUser(result.data?.user ?? null);
        if (!result.data?.user) window.localStorage.removeItem(TOKEN_KEY);
      } catch {
        setUser(null);
      } finally {
        setReady(true);
      }
    }

    restoreSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      async register({ name, email, password }) {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const result = await response.json();

        if (!response.ok) return result.error || "Đăng ký không thành công.";
        window.localStorage.setItem(TOKEN_KEY, result.data.token);
        setUser(result.data.user);
        return null;
      },
      async login({ email, password }) {
        const response = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const result = await response.json();

        if (!response.ok) return result.error || "Email hoặc mật khẩu không đúng.";
        window.localStorage.setItem(TOKEN_KEY, result.data.token);
        setUser(result.data.user);
        return null;
      },
      async logout() {
        window.localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      },
    }),
    [ready, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth phải được dùng bên trong AuthProvider.");
  }

  return context;
}
