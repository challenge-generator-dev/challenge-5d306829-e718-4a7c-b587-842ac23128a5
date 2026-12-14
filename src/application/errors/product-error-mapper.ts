// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductFailure } from "./product-failure";
import { ProductErrorPresenter } from "../ports/product-error-presenter";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { ProductRepositoryError } from "../../domain/errors/product-repository-error";
import { ProductValidationError } from "../../domain/errors/product-validation-error";

type FailureKind = "invalid" | "not_found" | "unavailable" | "internal";

const VALIDATION_FALLBACK_CODE = "PRODUCT_VALIDATION_ERROR";
const NOT_FOUND_FALLBACK_CODE = "PRODUCT_NOT_FOUND";
const UNAVAILABLE_FALLBACK_CODE = "PRODUCT_REPOSITORY_UNAVAILABLE";
const INTERNAL_ERROR_CODE = "INTERNAL_ERROR";

const VALIDATION_FALLBACK_MESSAGE =
  "Los datos del producto no son válidos.";
const NOT_FOUND_MESSAGE = "El producto solicitado no existe.";
const UNAVAILABLE_MESSAGE =
  "El servicio de productos no está disponible temporalmente.";
const INTERNAL_MESSAGE =
  "Ocurrió un error interno al procesar la solicitud.";

/**
 * Convierte errores de dominio e infraestructura en una falla segura para la
 * frontera de aplicación. No conoce HTTP ni serializa detalles internos.
 */
export class ProductErrorMapper implements ProductErrorPresenter {
  map(error: unknown): ProductFailure {
    throw new Error('TODO(reto): map');
  }

  present(error: unknown): ProductFailure {
    throw new Error('TODO(reto): present');
  }

  toFailure(error: unknown): ProductFailure {
    throw new Error('TODO(reto): toFailure');
  }

  private fromValidationError(
    error: ProductValidationError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromValidationError');
  }

  private fromNotFoundError(
    error: ProductNotFoundError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromNotFoundError');
  }

  private fromRepositoryError(
    error: ProductRepositoryError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromRepositoryError');
  }

  private fromUnknownError(): ProductFailure {
    throw new Error('TODO(reto): fromUnknownError');
  }

  private safeCode(value: unknown, fallback: string): string {
    throw new Error('TODO(reto): safeCode');
  }

  private buildFailure(
    kind: FailureKind,
    code: string,
    message: string,
    retryable: boolean,
    details?: unknown,
  ): ProductFailure {
    throw new Error('TODO(reto): buildFailure');
  }
}