import { api } from './http/client';
import { TokenRespuesta, Usuario } from '../types/models';

export const authService = {
  async login(correo_usuario: string, contrasena: string) {
    const { data } = await api.post<TokenRespuesta>('/api/auth/login', { correo_usuario, contrasena });
    return data;
  },
  async register(payload: { nombre_usuario: string; apellido_usuario: string; correo_usuario: string; contrasena: string }) {
    const { data } = await api.post<TokenRespuesta>('/api/auth/registro', payload);
    return data;
  },
  async profile() {
    const { data } = await api.get<Usuario>('/api/auth/perfil');
    return data;
  },
  async updateProfile(payload: { nombre_usuario?: string; apellido_usuario?: string; correo_usuario?: string }) {
    const { data } = await api.put<Usuario>('/api/auth/perfil', payload);
    return data;
  },
};
