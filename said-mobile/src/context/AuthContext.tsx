import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { tokenStorage } from '../services/tokenStorage';
import { setAuthToken, setUnauthorizedHandler } from '../services/http/client';
import { Usuario } from '../types/models';

type AuthCtx = {
  user: Usuario | null;
  loading: boolean;
  login: (correo: string, contrasena: string) => Promise<void>;
  register: (payload: { nombre_usuario: string; apellido_usuario: string; correo_usuario: string; contrasena: string }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = async () => {
    await tokenStorage.clear();
    setAuthToken(null);
    setUser(null);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => { void logout(); });
    (async () => {
      try {
        const token = await tokenStorage.get();
        if (token) {
          setAuthToken(token);
          const profile = await authService.profile();
          setUser(profile);
        }
      } catch {
        await logout();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (correo: string, contrasena: string) => {
    const res = await authService.login(correo, contrasena);
    await tokenStorage.set(res.access_token);
    setAuthToken(res.access_token);
    setUser(res.usuario);
  };

  const register = async (payload: { nombre_usuario: string; apellido_usuario: string; correo_usuario: string; contrasena: string }) => {
    const res = await authService.register(payload);
    await tokenStorage.set(res.access_token);
    setAuthToken(res.access_token);
    setUser(res.usuario);
  };

  const refreshProfile = async () => {
    const profile = await authService.profile();
    setUser(profile);
  };

  const value = useMemo(() => ({ user, loading, login, register, logout, refreshProfile }), [user, loading]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
