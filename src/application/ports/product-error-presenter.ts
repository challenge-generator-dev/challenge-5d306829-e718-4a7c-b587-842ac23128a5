import type { ProductFailure } from "../errors/product-failure";

/**
 * Puerto de presentación de fallos de aplicación.
 *
 * Convierte errores de dominio, persistencia o fallos inesperados en una
 * estructura segura que otra capa pueda transportar. No conoce códigos HTTP
 * ni objetos de Express y nunca debe exponer stack traces, credenciales o
 * detalles internos del proveedor de persistencia.
 *
 * Las tres operaciones expresan la misma traducción con nombres equivalentes
 * para que los consumidores puedan usar el vocabulario de presentación que
 * resulte más claro sin depender de una implementación concreta.
 */
export interface ProductErrorPresenter {
  map(error: unknown): ProductFailure;

  present(error: unknown): ProductFailure;

  toFailure(error: unknown): ProductFailure;
}