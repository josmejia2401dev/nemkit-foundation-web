import { inject } from "@angular/core";
import { FOUNDATION_CONFIG } from "../../config/foundation.config";

const DEFAULT_BUSINESS_TYPE_LABELS: Record<string, string> = {
  retail: "Tienda",
  restaurant: "Restaurante",
};

/** Etiqueta visible del tipo de negocio, con override opcional por producto. */
export function businessTypeLabel(
  businessType: string | null | undefined,
  labels?: Record<string, string>,
): string {
  if (!businessType) return "—";
  return labels?.[businessType] ?? DEFAULT_BUSINESS_TYPE_LABELS[businessType] ?? businessType;
}

/** Resuelve la etiqueta usando la configuración del producto actual. */
export function injectBusinessTypeLabel(): (businessType: string | null | undefined) => string {
  const labels = inject(FOUNDATION_CONFIG).product.businessTypeLabels;
  return (businessType) => businessTypeLabel(businessType, labels);
}
