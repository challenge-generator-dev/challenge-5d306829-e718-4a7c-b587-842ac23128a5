import { Router } from "express";

/**
 * Alias tipado del Router de Express usado como contrato entre la fábrica de
 * la aplicación y el controlador de productos. createApp monta cualquier
 * valor de este tipo sin conocer la clase concreta que declara las rutas, y
 * ProductController lo devuelve desde su método router().
 *
 * Se deriva de ReturnType<typeof Router> porque en @types/express 4 el nombre
 * Router designa la función de fábrica, no al objeto enrutador en sí.
 */
export type ExpressRouter = ReturnType<typeof Router>;

/**
 * Firma de una fábrica de routers compatible con Express. Sirve para inyectar
 * dobles en pruebas sin arrastrar la implementación real del controlador.
 */
export type ExpressRouterFactory = (
  options?: Parameters<typeof Router>[0],
) => ExpressRouter;