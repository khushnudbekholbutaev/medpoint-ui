"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { TOKEN_KEY } from "./config";

const AuthContext = createContext(null);

/** Reads the claims from a JWT without verifying it (the API verifies it). */
function decodeToken(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    if (payload.exp && payload.exp * 1000 < Date.now()) return null;
    return {
      id: Number(payload.nameid ?? payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"]),
      role: payload.role ?? payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
    };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(TOKEN_KEY);
      if (saved && decodeToken(saved)) setToken(saved);
      else if (saved) window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* storage unavailable */
    }
    setReady(true);
  }, []);

  const claims = useMemo(() => (token ? decodeToken(token) : null), [token]);

  const { data: user } = useQuery({
    queryKey: ["me", claims?.id],
    queryFn: api.me,
    enabled: !!claims,
    staleTime: 5 * 60 * 1000,
  });

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* storage unavailable */
    }
    setToken(null);
    queryClient.clear();
  }, [queryClient]);

  // Expired or rejected token → sign out.
  useEffect(() => {
    const onUnauthorized = () => logout();
    window.addEventListener("medpoint:unauthorized", onUnauthorized);
    return () => window.removeEventListener("medpoint:unauthorized", onUnauthorized);
  }, [logout]);

  const login = useCallback(
    async (phone, password) => {
      const result = await api.login(phone, password);
      window.localStorage.setItem(TOKEN_KEY, result.token);
      queryClient.clear();
      setToken(result.token);
      return result;
    },
    [queryClient]
  );

  const value = {
    ready,
    isLoggedIn: !!claims,
    isAdmin: claims?.role === "Admin",
    userId: claims?.id,
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
