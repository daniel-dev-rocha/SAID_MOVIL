import { api } from './http/client';
import { EstadoTarea, NotaTarea, Prioridad, RegistroHistorial, ResumenDashboard, Tarea } from '../types/models';

export const taskService = {
  async list(params?: { estado?: EstadoTarea; prioridad?: Prioridad; id_tipo_tarea?: number; buscar?: string }) {
    const { data } = await api.get<Tarea[]>('/api/tareas', { params });
    return data;
  },
  async getById(id: number) {
    const { data } = await api.get<Tarea>(`/api/tareas/${id}`);
    return data;
  },
  async create(payload: {
    id_tipo_tarea: number;
    titulo: string;
    descripcion?: string;
    fecha_vencimiento: string;
    prioridad?: Prioridad;
    estado?: EstadoTarea;
  }) {
    const { data } = await api.post<Tarea>('/api/tareas', payload);
    return data;
  },
  async update(id: number, payload: Partial<{ id_tipo_tarea: number; titulo: string; descripcion: string; fecha_vencimiento: string; prioridad: Prioridad; estado: EstadoTarea }>) {
    const { data } = await api.put<Tarea>(`/api/tareas/${id}`, payload);
    return data;
  },
  async changeStatus(id: number, estado: EstadoTarea, observacion?: string) {
    const { data } = await api.patch<Tarea>(`/api/tareas/${id}/estado`, { estado, observacion });
    return data;
  },
  async remove(id: number) {
    await api.delete(`/api/tareas/${id}`);
  },
  async calendar(anio: number, mes: number) {
    const { data } = await api.get<Tarea[]>('/api/tareas/calendario', { params: { anio, mes } });
    return data;
  },
  async dashboard() {
    const { data } = await api.get<ResumenDashboard>('/api/tareas/dashboard/resumen');
    return data;
  },
  async upcoming(dias = 3) {
    const { data } = await api.get<Tarea[]>('/api/tareas/recordatorios/proximos', { params: { dias } });
    return data;
  },
  async taskNotes(id_tarea: number) {
    const { data } = await api.get<NotaTarea[]>(`/api/tareas/${id_tarea}/notas`);
    return data;
  },
  async addTaskNote(id_tarea: number, nota: string) {
    const { data } = await api.post<NotaTarea>(`/api/tareas/${id_tarea}/notas`, { nota });
    return data;
  },
  async deleteTaskNote(id_tarea: number, id_nota: number) {
    await api.delete(`/api/tareas/${id_tarea}/notas/${id_nota}`);
  },
  async history() {
    const { data } = await api.get<RegistroHistorial[]>('/api/historial');
    return data;
  },
  async taskHistory(id_tarea: number) {
    const { data } = await api.get<RegistroHistorial[]>(`/api/historial/tarea/${id_tarea}`);
    return data;
  },
};
