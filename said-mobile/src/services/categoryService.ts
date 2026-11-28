import { api } from './http/client';
import { Categoria } from '../types/models';

export const categoryService = {
  async list() {
    const { data } = await api.get<Categoria[]>('/api/categorias');
    return data;
  },
  async create(payload: { descripcion: string; color_categoria: string }) {
    const { data } = await api.post<Categoria>('/api/categorias', payload);
    return data;
  },
  async update(id: number, payload: { descripcion?: string; color_categoria?: string }) {
    const { data } = await api.put<Categoria>(`/api/categorias/${id}`, payload);
    return data;
  },
  async remove(id: number) {
    await api.delete(`/api/categorias/${id}`);
  },
};
