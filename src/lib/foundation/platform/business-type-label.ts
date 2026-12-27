import { inject } from "@angular/core";
import { FOUNDATION_CONFIG } from "../../config/foundation.config";

const BUSINESS_TYPE_LABELS: Record<string, string> = {
  retail: "Tienda",
  restaurant: "Restaurante",
};

export type BusinessTypeLabel = (businessType: string | null | undefined) => string;

/**
 * Devuelve la etiqueta del tipo de negocio solo si el producto lo maneja.
 * Gym y Notify no tienen tipo de negocio: null oculta la columna/sección.
 */
export function injectBusinessTypeLabel(): BusinessTypeLabel | null {
  if (!inject(FOUNDATION_CONFIG).product.businessType) return null;
  return (businessType) => {
    if (!businessType) return "—";
    return BUSINESS_TYPE_LABELS[businessType] ?? businessType;
  };
}
