/**
 * Categoría segura de un fallo, independiente del mecanismo que lo originó.
 * El adaptador HTTP decide el código de estado a partir de este valor.
 */
export type ProductFailureKind =
  | "invalid"
  | "not_found"
  | "unavailable"
  | "internal";

/** Alias corto para consumidores que clasifican fallos dentro de aplicación. */
export type FailureKind = ProductFailureKind;

export const PRODUCT_FAILURE_KINDS = [
  "invalid",
  "not_found",
  "unavailable",
  "internal",
] as const;

/**
 * Representación de un error que puede cruzar hacia un adaptador sin exponer
 * stacks, credenciales ni mensajes internos de infraestructura.
 *
 * Los detalles son opcionales y genéricos porque cada caso de uso decide qué
 * información es segura publicar. Nunca deben contener la causa original.
 */
export interface ProductFailure<TDetails = unknown> {
  readonly kind: ProductFailureKind;
  readonly code: string;
  readonly message: string;
  readonly retryable: boolean;
  readonly details?: TDetails;
}

/** Construye un fallo omitiendo la propiedad details cuando no hay datos públicos. */
export function createProductFailure<TDetails = unknown>(
  kind: ProductFailureKind,
  code: string,
  message: string,
  retryable: boolean,
  details?: TDetails,
): ProductFailure<TDetails> {
  const failure: ProductFailure<TDetails> = {
    kind,
    code,
    message,
    retryable,
  };

  return details === undefined ? failure : { ...failure, details };
}

/** Verifica en tiempo de ejecución si un valor es una categoría admitida. */
export function isProductFailureKind(
  value: unknown,
): value is ProductFailureKind {
  return (
    typeof value === "string" &&
    (PRODUCT_FAILURE_KINDS as readonly string[]).includes(value)
  );
}