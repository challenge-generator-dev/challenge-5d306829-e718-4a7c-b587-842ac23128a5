/**
 * Error de negocio para datos de producto inválidos.
 *
 * Conserva los mensajes por campo, pero no incluye causas técnicas ni
 * detalles del adaptador de persistencia. La regla de validación vive en
 * el dominio; este archivo solo transporta el resultado.
 */

/** Detalle seguro de una regla incumplida, apto para exponer por campo. */
export interface ProductValidationIssue {
  readonly field: string;
  readonly message: string;
  readonly code?: string;
}

export type ProductValidationDetail = ProductValidationIssue;
export type ProductValidationDetails = readonly ProductValidationIssue[];
export type ProductValidationFieldErrors = Readonly<Record<string, string>>;
export type ProductValidationDetailsInput =
  | ProductValidationDetails
  | ProductValidationFieldErrors;

const DEFAULT_MESSAGE = "El producto no cumple las reglas de validación.";

function isIssueList(
  input: ProductValidationDetailsInput,
): input is ProductValidationDetails {
  return Array.isArray(input);
}

function normalizeDetails(
  input: ProductValidationDetailsInput,
): ProductValidationIssue[] {
  if (isIssueList(input)) {
    return input.map((issue) => ({
      field: issue.field,
      message: issue.message,
      ...(issue.code === undefined ? {} : { code: issue.code }),
    }));
  }

  return Object.entries(input).map(([field, message]) => ({
    field,
    message,
  }));
}

export class ProductValidationError extends Error {
  readonly code = "PRODUCT_VALIDATION_ERROR" as const;
  readonly details: ProductValidationDetails;
  readonly issues: ProductValidationDetails;
  readonly fields: ProductValidationFieldErrors;

  constructor(message: string, details?: ProductValidationDetailsInput);
  constructor(details: ProductValidationDetailsInput, message?: string);
  constructor(message: string, field: string);
  constructor(
    messageOrDetails: string | ProductValidationDetailsInput = DEFAULT_MESSAGE,
    detailsOrMessage: ProductValidationDetailsInput | string = [],
  ) {
    let message = DEFAULT_MESSAGE;
    let rawDetails: ProductValidationDetailsInput = [];

    if (typeof messageOrDetails === "string") {
      message = messageOrDetails;
      rawDetails =
        typeof detailsOrMessage === "string"
          ? [{ field: detailsOrMessage, message: messageOrDetails }]
          : detailsOrMessage;
    } else {
      rawDetails = messageOrDetails;
      if (typeof detailsOrMessage === "string") {
        message = detailsOrMessage;
      }
    }

    super(message);
    this.name = "ProductValidationError";

    const normalized = normalizeDetails(rawDetails);
    const fields: Record<string, string> = {};

    for (const issue of normalized) {
      if (fields[issue.field] === undefined) {
        fields[issue.field] = issue.message;
      }
    }

    this.details = normalized;
    this.issues = normalized;
    this.fields = Object.freeze(fields);
    Object.setPrototypeOf(this, new.target.prototype);
  }

  hasField(field: string): boolean {
    return this.details.some((issue) => issue.field === field);
  }
}