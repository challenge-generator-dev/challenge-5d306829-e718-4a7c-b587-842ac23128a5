/**
 * Cambios parciales admitidos sobre un producto existente. La ausencia de una
 * propiedad significa "conservar el valor actual"; por eso todos los campos
 * son opcionales y el identificador y los timestamps quedan fuera del tipo.
 */
export interface ProductChanges {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export const PRODUCT_CHANGE_FIELDS = [
  "name",
  "price",
  "stock",
  "category",
] as const;

export type ProductChangeField = (typeof PRODUCT_CHANGE_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Comprueba que las propiedades presentes tengan tipos utilizables. Un objeto
 * vacío es estructuralmente válido: el caso de uso decide si una actualización
 * sin cambios debe aceptarse o traducirse a una violación de regla.
 */
export function isProductChanges(value: unknown): value is ProductChanges {
  if (!isRecord(value)) {
    return false;
  }

  return (
    (value.name === undefined || typeof value.name === "string") &&
    (value.price === undefined || isFiniteNumber(value.price)) &&
    (value.stock === undefined || isFiniteNumber(value.stock)) &&
    (value.category === undefined || typeof value.category === "string")
  );
}

/** Indica si la petición contiene al menos uno de los campos modificables. */
export function hasProductChanges(changes: ProductChanges): boolean {
  return PRODUCT_CHANGE_FIELDS.some(
    (field) => changes[field] !== undefined,
  );
}