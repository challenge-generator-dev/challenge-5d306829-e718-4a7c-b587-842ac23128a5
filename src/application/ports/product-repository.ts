import type { Product } from "../../domain/product";

/**
 * Puerto de salida para persistir productos.
 *
 * La aplicación depende de esta abstracción y no de DynamoDB: los adaptadores
 * concretos deciden cómo almacenar los datos, cómo paginarlos y cómo traducir
 * sus errores técnicos. Las operaciones de búsqueda o escritura condicionada
 * devuelven null cuando el producto no existe, permitiendo que el caso de uso
 * decida qué significa esa ausencia para el dominio.
 */
export interface ProductRepository {
  /** Persiste un producto nuevo y falla si la identidad ya está ocupada. */
  create(product: Product): Promise<void>;

  /** Devuelve el producto solicitado o null cuando no existe. */
  findById(id: string): Promise<Product | null>;

  /** Recupera el catálogo completo, ocultando cualquier paginación física. */
  list(): Promise<Product[]>;

  /**
   * Reemplaza los datos de un producto existente.
   * Devuelve la representación almacenada o null si el id no existe.
   */
  update(product: Product): Promise<Product | null>;

  /** Elimina el producto e informa si realmente existía. */
  remove(id: string): Promise<boolean>;
}