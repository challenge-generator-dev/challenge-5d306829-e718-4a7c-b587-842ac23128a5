import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";

/**
 * Puerto de validación de producto.
 *
 * Lo define la capa de aplicación y lo implementa el dominio: los casos de
 * uso piden altas y cambios ya validados y normalizados sin conocer reglas
 * concretas de Express ni de DynamoDB. Recibe `unknown` para que cualquier
 * entrada externa se verifique antes de cruzar la frontera del dominio.
 */
export interface ProductValidationPolicy {
  /** Valida y normaliza un alta, o lanza ProductValidationError con detalle. */
  validateNew(input: unknown): ProductDraft;

  /** Valida cambios parciales, exigiendo al menos un campo permitido. */
  validateChanges(input: unknown): ProductChanges;
}