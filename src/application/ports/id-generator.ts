/**
 * Puerto de salida para obtener identidades de productos.
 *
 * Aislar la generación del identificador permite que producción use un
 * mecanismo impredecible y que las pruebas inyecten una secuencia determinista
 * sin modificar los casos de uso. El valor devuelto debe ser texto no vacío y
 * único dentro del alcance del catálogo.
 */
export interface IdGenerator {
  generate(): string;
}