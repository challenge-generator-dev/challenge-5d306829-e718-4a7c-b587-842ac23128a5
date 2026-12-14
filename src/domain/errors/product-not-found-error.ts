/** Contexto opcional para localizar la operación que no encontró el recurso. */
export interface ProductNotFoundErrorOptions {
  readonly productId?: string;
  readonly operation?: string;
  readonly message?: string;
}

/**
 * Se lanza cuando una lectura o escritura requiere un producto que no existe.
 * Mantiene el identificador como dato estructurado para que la capa de
 * aplicación pueda construir una respuesta 404 sin inspeccionar el mensaje.
 */
export class ProductNotFoundError extends Error {
  readonly code = "PRODUCT_NOT_FOUND" as const;
  readonly productId?: string;
  readonly operation?: string;

  constructor(productId?: string, message?: string);
  constructor(options?: ProductNotFoundErrorOptions);
  constructor(
    productIdOrOptions?: string | ProductNotFoundErrorOptions,
    message?: string,
  ) {
    const options: ProductNotFoundErrorOptions =
      typeof productIdOrOptions === "string"
        ? { productId: productIdOrOptions, message }
        : (productIdOrOptions ?? {});

    const resolvedMessage =
      options.message ??
      (options.productId === undefined
        ? "El producto solicitado no existe."
        : `No se encontró el producto con id "${options.productId}".`);

    super(resolvedMessage);
    this.name = "ProductNotFoundError";
    this.productId = options.productId;
    this.operation = options.operation;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Representación segura para logs de aplicación y contratos de error. */
  toSafeDetails(): Readonly<{
    code: "PRODUCT_NOT_FOUND";
    productId?: string;
    operation?: string;
  }> {
    return {
      code: this.code,
      ...(this.productId === undefined
        ? {}
        : { productId: this.productId }),
      ...(this.operation === undefined
        ? {}
        : { operation: this.operation }),
    };
  }
}