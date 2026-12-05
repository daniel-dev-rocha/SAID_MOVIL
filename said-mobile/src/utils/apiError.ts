import { ENV } from '../config/env';

/**
 * Convierte un error de axios (o cualquier error) en un mensaje legible
 * para el usuario. Cuando no hay respuesta del servidor lo más probable
 * es que el backend no esté encendido o que el celular no alcance la IP
 * configurada, así que se lo decimos explícitamente.
 */
export function apiErrorMessage(error: any, fallback = 'Inténtalo de nuevo.'): string {
  const response = error?.response;
  const detail = response?.data?.detail;

  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    return detail.map((d: any) => d?.msg ?? JSON.stringify(d)).join('\n');
  }

  if (!response) {
    if (error?.code === 'ECONNABORTED') {
      return `El servidor tardó demasiado en responder (${ENV.API_URL}).`;
    }
    return `No se pudo conectar con el servidor (${ENV.API_URL}).\n\nVerifica que el backend esté encendido y que el celular esté en la misma red Wi-Fi que el PC.`;
  }

  if (response.status >= 500) {
    return 'El servidor presentó un error. Inténtalo más tarde.';
  }

  return error?.message ?? fallback;
}
