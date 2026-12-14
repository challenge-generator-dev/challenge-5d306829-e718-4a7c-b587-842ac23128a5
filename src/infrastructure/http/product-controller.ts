// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  Router,
  type Request,
  type Response,
} from "express";

import { ProductFailure } from "../../application/errors/product-failure";
import { ProductErrorPresenter } from "../../application/ports/product-error-presenter";
import { ProductServicePort } from "../../application/ports/product-service-port";
import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";
import { ExpressRouter } from "./express-router";

interface FailureHttpResponse {
  readonly status: number;
  readonly code: string;
  readonly message: string;
}

const INTERNAL_FAILURE_RESPONSE: FailureHttpResponse = {
  status: 500,
  code: "INTERNAL_ERROR",
  message: "Ocurrió un error interno al procesar la solicitud.",
};

const FAILURE_HTTP_RESPONSES: Readonly<
  Record<string, FailureHttpResponse>
> = {
  invalid: {
    status: 400,
    code: "INVALID_PRODUCT",
    message: "Los datos del producto no son válidos.",
  },
  validation: {
    status: 400,
    code: "INVALID_PRODUCT",
    message: "Los datos del producto no son válidos.",
  },
  not_found: {
    status: 404,
    code: "PRODUCT_NOT_FOUND",
    message: "El producto solicitado no existe.",
  },
  notFound: {
    status: 404,
    code: "PRODUCT_NOT_FOUND",
    message: "El producto solicitado no existe.",
  },
  notfound: {
    status: 404,
    code: "PRODUCT_NOT_FOUND",
    message: "El producto solicitado no existe.",
  },
  unavailable: {
    status: 503,
    code: "PRODUCT_UNAVAILABLE",
    message:
      "El servicio de productos no está disponible temporalmente.",
  },
  internal: INTERNAL_FAILURE_RESPONSE,
};

/**
 * Adaptador entrante HTTP. Extrae datos del request, delega en el puerto de
 * aplicación y traduce las fallas presentadas a respuestas REST seguras.
 */
export class ProductController {
  constructor(
    private readonly service: ProductServicePort,
    private readonly errors: ProductErrorPresenter,
  ) {}

  router(): ExpressRouter {
    const router = Router();

    router.post("/products", (request, response) => {
      throw new Error('TODO(reto): post');
    });

    router.get("/products", (request, response) => {
      throw new Error('TODO(reto): get');
    });

    router.get("/products/:id", (request, response) => {
      throw new Error('TODO(reto): get');
    });

    router.put("/products/:id", (request, response) => {
      throw new Error('TODO(reto): put');
    });

    router.delete("/products/:id", (request, response) => {
      throw new Error('TODO(reto): delete');
    });

    return router as unknown as ExpressRouter;
  }

  async create(
    request: Request,
    response: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async list(
    _request: Request,
    response: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(
    request: Request,
    response: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(
    request: Request,
    response: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async remove(
    request: Request,
    response: Response,
  ): Promise<void> {
    throw new Error('TODO(reto): remove');
  }

  private captureFailure(response: Response, error: unknown): void {
    throw new Error('TODO(reto): captureFailure');
  }

  private presentFailure(error: unknown): ProductFailure | undefined {
    throw new Error('TODO(reto): presentFailure');
  }

  private respondWithFailure(
    response: Response,
    failure: ProductFailure | undefined,
  ): void {
    throw new Error('TODO(reto): respondWithFailure');
  }
}