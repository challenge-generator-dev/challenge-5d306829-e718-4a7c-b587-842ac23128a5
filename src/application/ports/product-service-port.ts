import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";
import { Product } from "../../domain/product";

/**
 * Puerto de casos de uso CRUD consumido por el controlador.
 *
 * El adaptador HTTP solo traduce peticiones y respuestas: la orquestación
 * (validación, identidad, timestamps y detección de ausencias) vive detrás
 * de este contrato. Los fallos se expresan con errores de aplicación tipados
 * para que el adaptador los clasifique sin filtrar detalles internos.
 */
export interface ProductServicePort {
  /** Crea un producto y devuelve el estado persistido. */
  create(input: ProductDraft): Promise<Product>;

  /** Devuelve el producto o lanza ProductNotFoundError si no existe. */
  getById(id: string): Promise<Product>;

  /** Lista todos los productos del catálogo. */
  list(): Promise<Product[]>;

  /** Aplica cambios parciales y devuelve el estado actualizado. */
  update(id: string, changes: ProductChanges): Promise<Product>;

  /** Elimina el producto o lanza ProductNotFoundError si no existe. */
  remove(id: string): Promise<void>;
}