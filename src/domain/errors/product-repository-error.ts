const DEFAULT_MESSAGE =
  "No fue posible completar la operación de persistencia del producto.";

/**
 * Error de aplicación/dominio que encapsula fallos del adaptador de
 * persistencia. El mensaje público es deliberadamente genérico: la causa
 * original se conserva para diagnóstico interno y nunca debe serializarse en
 * una respuesta HTTP.
 */
export class ProductRepositoryError extends Error {
  readonly code = "PRODUCT_REPOSITORY_ERROR" as const;
  readonly operation: string;
  readonly originalCause: unknown;

  constructor(operation: string, cause: unknown, message?: string);
  constructor(operation: string, message: string, cause: unknown);
  constructor(
    operation: string,
    causeOrMessage?: unknown,
    messageOrCause?: unknown,
  ) {
    let cause: unknown = causeOrMessage;
    let message = DEFAULT_MESSAGE;

    if (typeof messageOrCause === "string") {
      message = messageOrCause;
    }

    if (
      typeof causeOrMessage === "string" &&
      messageOrCause !== undefined &&
      typeof messageOrCause !== "string"
    ) {
      message = causeOrMessage;
      cause = messageOrCause;
    }

    super(message, { cause });
    this.name = "ProductRepositoryError";
    this.operation = operation;
    this.originalCause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Datos acotados para logging estructurado, sin mensajes del proveedor. */
  toLogContext(): Readonly<{
    code: "PRODUCT_REPOSITORY_ERROR";
    operation: string;
    causeType: string;
  }> {
    return {
      code: this.code,
      operation: this.operation,
      causeType:
        this.originalCause instanceof Error
          ? this.originalCause.name
          : typeof this.originalCause,
    };
  }
}