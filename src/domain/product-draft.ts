/**
 * Datos necesarios para dar de alta un producto. El identificador y las
 * marcas temporales los asigna el caso de uso; nunca forman parte de la
 * entrada pública de creación.
 */
export interface ProductDraft {
  name: string;
  price: number;
  stock?: number;
  category?: string;
}

export const PRODUCT_DRAFT_REQUIRED_FIELDS = ["name", "price"] as const;
export const PRODUCT_DRAFT_OPTIONAL_FIELDS = ["stock", "category"] as const;

export type ProductDraftField =
  | (typeof PRODUCT_DRAFT_REQUIRED_FIELDS)[number]
  | (typeof PRODUCT_DRAFT_OPTIONAL_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Verifica únicamente la forma del borrador. No rechaza precios negativos ni
 * cadenas vacías porque esas decisiones se expresan como reglas de dominio y
 * deben producir un ProductValidationError con detalle por campo.
 */
export function isProductDraft(value: unknown): value is ProductDraft {
  if (!isRecord(value)) {
    return false;
  }

  const hasValidStock =
    value.stock === undefined || isFiniteNumber(value.stock);
  const hasValidCategory =
    value.category === undefined || typeof value.category === "string";

  return (
    typeof value.name === "string" &&
    isFiniteNumber(value.price) &&
    hasValidStock &&
    hasValidCategory
  );
}