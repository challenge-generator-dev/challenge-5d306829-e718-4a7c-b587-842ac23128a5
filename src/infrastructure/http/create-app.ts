import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { AppConfig } from "../../application/config/app-config";
import type { ExpressRouter } from "./express-router";

/** Punto de montaje del recurso de productos del contrato HTTP. */
export const PRODUCTS_BASE_PATH = "/products";
/** Ruta de verificación de vida usada por pruebas y por la infraestructura. */
export const HEALTH_PATH = "/health";
/** Límite defensivo del cuerpo JSON para no aceptar cargas desmedidas. */
export const JSON_BODY_LIMIT = "1mb";

/**
 * Dependencias que la fábrica necesita. La configuración viaja como valor
 * opaco: createApp no interpreta sus campos, solo la expone en app.locals para
 * que los adaptadores que la necesiten puedan leerla.
 */
export interface AppDependencies {
  readonly config: AppConfig;
  readonly productsRouter?: ExpressRouter;
}

/**
 * Construye la aplicación Express sin abrir puertos ni tocar servicios
 * externos. Acepta tanto (config, router) como un objeto AppDependencies para
 * que main.ts y las pruebas puedan componerla con la misma función.
 */
export function createApp(
  config: AppConfig,
  productsRouter?: ExpressRouter,
): Express;
export function createApp(dependencies: AppDependencies): Express;
export function createApp(
  configOrDependencies: AppConfig | AppDependencies,
  maybeRouter?: ExpressRouter,
): Express {
  const dependencies = resolveDependencies(configOrDependencies, maybeRouter);
  const app = express();

  app.disable("x-powered-by");
  app.locals.config = dependencies.config;

  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get(HEALTH_PATH, (_request: Request, response: Response) => {
    response.status(200).json({
      status: "ok",
      service: "products-api",
      timestamp: new Date().toISOString(),
    });
  });

  if (dependencies.productsRouter !== undefined) {
    app.use(PRODUCTS_BASE_PATH, dependencies.productsRouter);
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp;

function resolveDependencies(
  configOrDependencies: AppConfig | AppDependencies,
  maybeRouter: ExpressRouter | undefined,
): AppDependencies {
  if (isAppDependencies(configOrDependencies)) {
    return {
      config: configOrDependencies.config,
      productsRouter: configOrDependencies.productsRouter ?? maybeRouter,
    };
  }

  return {
    config: configOrDependencies,
    productsRouter: maybeRouter,
  };
}

function isAppDependencies(
  value: AppConfig | AppDependencies,
): value is AppDependencies {
  return (
    typeof value === "object" &&
    value !== null &&
    "config" in value &&
    typeof (value as AppDependencies).config === "object" &&
    (value as AppDependencies).config !== null
  );
}

/**
 * Respuesta uniforme para rutas inexistentes. Se usa JSON en lugar de la
 * página HTML por defecto de Express para no filtrar detalles del servidor.
 */
function notFoundHandler(request: Request, response: Response): void {
  response.status(404).json({
    code: "ROUTE_NOT_FOUND",
    message: `No existe la ruta ${request.method} ${request.originalUrl}.`,
  });
}

/**
 * Cierre seguro de errores HTTP: el JSON malformado y los cuerpos demasiado
 * grandes se traducen a respuestas controladas, y cualquier otro fallo queda
 * registrado del lado del servidor sin exponer stack traces al cliente.
 */
function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (isMalformedJsonError(error)) {
    response.status(400).json({
      code: "INVALID_JSON",
      message: "El cuerpo de la petición no es un JSON válido.",
    });
    return;
  }

  if (isPayloadTooLargeError(error)) {
    response.status(413).json({
      code: "PAYLOAD_TOO_LARGE",
      message: `El cuerpo de la petición supera el límite de ${JSON_BODY_LIMIT}.`,
    });
    return;
  }

  console.error("[http] Unhandled request error", error);
  response.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Ocurrió un error inesperado al procesar la petición.",
  });
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const candidate = error as SyntaxError & {
    status?: number;
    type?: string;
    body?: unknown;
  };

  return (
    candidate.status === 400 &&
    (candidate.type === "entity.parse.failed" || candidate.body !== undefined)
  );
}

function isPayloadTooLargeError(error: unknown): boolean {
  const candidate = error as { status?: number; type?: string } | null;
  return (
    typeof candidate === "object" &&
    candidate !== null &&
    candidate.status === 413 &&
    candidate.type === "entity.too.large"
  );
}