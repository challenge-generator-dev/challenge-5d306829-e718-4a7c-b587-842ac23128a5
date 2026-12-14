import { randomUUID } from "node:crypto";

import { IdGenerator } from "../../application/ports/id-generator";

/**
 * Adaptador de salida que genera identificadores con la fuente
 * criptográficamente segura del runtime de Node.js.
 *
 * No mantiene estado ni depende de servicios externos: cada invocación
 * produce un UUID versión 4 en formato canónico. Al vivir en infraestructura,
 * el dominio y los casos de uso permanecen ajenos a la estrategia concreta de
 * generación de identidad y pueden sustituirla por otra implementación del
 * puerto sin modificar su lógica.
 */
export class SystemIdGenerator implements IdGenerator {
  /** Genera un identificador nuevo y único para un agregado del catálogo. */
  nextId(): string;
  nextId(): Promise<string>;
  nextId(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias semántico para consumidores que nombran la operación como acción de generación. */
  generateId(): string;
  generateId(): Promise<string>;
  generateId(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias semántico equivalente, útil al componer el adaptador en pruebas. */
  generate(): string;
  generate(): Promise<string>;
  generate(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias corto que conserva la misma garantía de unicidad y formato. */
  next(): string;
  next(): Promise<string>;
  next(): string | Promise<string> {
    return this.createIdentifier();
  }

  /**
   * Centraliza la llamada al runtime para que todas las variantes públicas
   * compartan exactamente la misma estrategia y no diverjan con el tiempo.
   */
  private createIdentifier(): string {
    return randomUUID();
  }
}

export default SystemIdGenerator;