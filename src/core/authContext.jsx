import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = "sum_admin_auth_v1";

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    token: null,
    expiration: null,
    roles: [],
    userName: null,
    rawPayload: null
  });
  const expirationTimerRef = useRef(null);

  const logout = useCallback(() => {
    setAuth({
      token: null,
      expiration: null,
      roles: [],
      userName: null,
      rawPayload: null
    });
    localStorage.removeItem(STORAGE_KEY);
    if (expirationTimerRef.current) {
      clearTimeout(expirationTimerRef.current);
      expirationTimerRef.current = null;
    }
  }, []);

  const refreshTokenIfNeeded = useCallback(async (expiration) => {
    if (!expiration) return false;

    const expirationTime = new Date(expiration).getTime();
    const currentTime = Date.now();
    const timeUntilExpiration = expirationTime - currentTime;
    const refreshThreshold = parseInt(import.meta.env.VITE_TOKEN_REFRESH_THRESHOLD) || 300000; // 5 minutes default

    if (timeUntilExpiration <= 0) {
      console.warn("Token has expired");
      return false;
    }

    if (timeUntilExpiration < refreshThreshold) {
      console.log("Token will expire soon, should refresh");
      // Token refresh endpoint would go here when available
      // For now, we'll just warn
      return true;
    }

    return true;
  }, []);

  const checkTokenExpiration = useCallback((expiration) => {
    if (!expiration) return;

    const expirationTime = new Date(expiration).getTime();
    const currentTime = Date.now();
    const timeUntilExpiration = expirationTime - currentTime;

    if (timeUntilExpiration <= 0) {
      console.warn("Token has expired, logging out");
      logout();
      return;
    }

    if (expirationTimerRef.current) {
      clearTimeout(expirationTimerRef.current);
    }

    expirationTimerRef.current = setTimeout(() => {
      console.warn("Token expired, logging out");
      logout();
    }, timeUntilExpiration);
  }, [logout]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setAuth(parsed);
      checkTokenExpiration(parsed.expiration);
    } catch (err) {
      console.error("Failed to parse stored auth", err);
    }
  }, [checkTokenExpiration]);

  useEffect(() => {
    return () => {
      if (expirationTimerRef.current) {
        clearTimeout(expirationTimerRef.current);
      }
    };
  }, []);

  const login = useCallback((authData) => {
    setAuth(authData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authData));
    checkTokenExpiration(authData.expiration);
  }, [checkTokenExpiration]);

  const value = {
    ...auth,
    isAuthenticated: !!auth.token,
    login,
    logout,
    refreshTokenIfNeeded
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
