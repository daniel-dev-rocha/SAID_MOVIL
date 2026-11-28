export type Prioridad = 'alta' | 'media' | 'baja';
export type EstadoTarea = 'pendiente' | 'en_proceso' | 'terminada';

export interface Usuario {
  id_usuario: number;
  rol: 'estudiante' | 'administrador';
  nombre_usuario: string;
  apellido_usuario: string;
  correo_usuario: string;
  fecha_registro: string;
  estado: 'activo' | 'inactivo';
}

export interface TokenRespuesta {
  access_token: string;
  token_type: string;
  usuario: Usuario;
}

export interface Categoria {
  id_tipo_tarea: number;
  descripcion: string;
  color_categoria: string;
  fecha_creacion: string;
  id_usuario: number;
  total_tareas?: number | null;
}

export interface Tarea {
  id_tarea: number;
  id_usuario: number;
  id_tipo_tarea: number;
  categoria?: string | null;
  color_categoria?: string | null;
  titulo: string;
  descripcion?: string | null;
  fecha_hora: string;
  fecha_vencimiento: string;
  fecha_actualizacion: string;
  prioridad: Prioridad;
  estado: EstadoTarea;
}

export interface NotaTarea {
  id_nota: number;
  id_tarea: number;
  nota: string;
  fecha_creacion: string;
}

export interface Notificacion {
  id_notificacion: number;
  id_tarea: number;
  titulo_tarea?: string | null;
  fecha: string;
  texto: string;
  activa: boolean;
  periodicidad: 'una_vez' | 'diaria' | 'semanal';
}

export interface RegistroHistorial {
  id_historial: number;
  id_tarea: number;
  titulo_tarea?: string | null;
  prioridad: Prioridad;
  estado: EstadoTarea;
  fecha: string;
  observacion?: string | null;
}

export interface ResumenDashboard {
  pendientes: number;
  en_proceso: number;
  terminadas: number;
  proximas_3_dias: number;
  total: number;
}

// G-1: mock de notas independientes (sin backend actual)
export interface Nota {
  id_nota: number;
  id_usuario: number;
  titulo: string;
  contenido: string;
  id_tipo_tarea?: number | null;
  categoria?: string | null;
  color_categoria?: string | null;
  fecha_creacion: string;
  fecha_actualizacion: string;
}
