import { Nota } from '../../types/models';

// G-1: mock local. Reemplazar por API real cuando exista /api/notas.
let notes: Nota[] = [
  {
    id_nota: 101,
    id_usuario: 1,
    titulo: 'Apuntes Python',
    contenido: 'Funciones, listas, diccionarios y ejemplos de clase.',
    id_tipo_tarea: 2,
    categoria: 'Apuntes de Python',
    color_categoria: '#EC4899',
    fecha_creacion: '2026-11-06T10:00:00Z',
    fecha_actualizacion: '2026-11-06T10:00:00Z',
  },
];

export const notesMock = {
  async list() {
    return [...notes].sort((a, b) => +new Date(b.fecha_creacion) - +new Date(a.fecha_creacion));
  },
  async save(payload: Omit<Nota, 'id_nota' | 'fecha_creacion' | 'fecha_actualizacion'> & { id_nota?: number }) {
    const now = new Date().toISOString();
    if (payload.id_nota) {
      notes = notes.map((n) => (n.id_nota === payload.id_nota ? { ...n, ...payload, fecha_actualizacion: now } as Nota : n));
      return notes.find((n) => n.id_nota === payload.id_nota)!;
    }
    const created: Nota = {
      id_nota: Math.max(100, ...notes.map((n) => n.id_nota)) + 1,
      fecha_creacion: now,
      fecha_actualizacion: now,
      ...payload,
    } as Nota;
    notes = [created, ...notes];
    return created;
  },
  async remove(id_nota: number) {
    notes = notes.filter((n) => n.id_nota !== id_nota);
  },
};
