/**
 * Entidad central del catálogo. Los timestamps se transportan como cadenas
 * ISO-8601 para que el mismo contrato pueda serializarse sin transformaciones
 * adicionales entre el repositorio, los casos de uso y la API HTTP.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

/** Vista de solo lectura útil al cruzar fronteras de aplicación. */
export type ProductSnapshot = Readonly<Product>;

/** Identidad mínima de un producto dentro del dominio. */
export type ProductIdentity = Pick<Product, "id">;

export const PRODUCT_FIELDS = [
  "id",
  "name",
  "price",
  "stock",
  "category",
  "createdAt",
  "updatedAt",
] as const;

export type ProductField = (typeof PRODUCT_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Comprobación estructural para datos que llegan desde persistencia o desde
 * pruebas. Las reglas de negocio, como precios no negativos o nombres únicos,
 * pertenecen a la política de validación y no a esta guarda de forma.
 */
export function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.name) &&
    isFiniteNumber(value.price) &&
    isFiniteNumber(value.stock) &&
    isNonEmptyString(value.category) &&
    isNonEmptyString(value.createdAt) &&
    isNonEmptyString(value.updatedAt)
  );
}