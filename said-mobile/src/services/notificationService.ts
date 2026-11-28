import { api } from './http/client';
import { Notificacion } from '../types/models';

export const notificationService = {
  async list(soloActivas = true) {
    const { data } = await api.get<Notificacion[]>('/api/notificaciones', { params: { solo_activas: soloActivas } });
    return data;
  },
  async create(payload: { id_tarea: number; fecha: string; texto: string; periodicidad: 'una_vez' | 'diaria' | 'semanal' }) {
    const { data } = await api.post<Notificacion>('/api/notificaciones', payload);
    return data;
  },
  async update(id: number, payload: { texto?: string; activa?: boolean }) {
    const { data } = await api.put<Notificacion>(`/api/notificaciones/${id}`, payload);
    return data;
  },
  async remove(id: number) {
    await api.delete(`/api/notificaciones/${id}`);
  },
};
