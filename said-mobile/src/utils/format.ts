export function formatDate(value?: string | null) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatDateTime(value?: string | null) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('es-CO', {
    day: '2-digit', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit',
  });
}

export function isOverdue(fechaVencimiento?: string | null, estado?: string | null) {
  if (!fechaVencimiento || estado === 'terminada') return false;
  const d = new Date(fechaVencimiento);
  if (Number.isNaN(d.getTime())) return false;
  return d.getTime() < Date.now();
}

export function priorityLabel(p: string) {
  return p === 'alta' ? 'ALTA' : p === 'media' ? 'MEDIA' : 'BAJA';
}

export function estadoLabel(e: string) {
  if (e === 'en_proceso') return 'En proceso';
  if (e === 'terminada') return 'Terminada';
  return 'Pendiente';
}
