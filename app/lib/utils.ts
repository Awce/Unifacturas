import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Función para combinar clases de Tailwind CSS de forma inteligente.
 * - Usa `clsx` para manejar clases condicionales.
 * - Usa `twMerge` para evitar conflictos de clases en Tailwind.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
