import express from "express";
import request from "supertest";

import { ProductErrorMapper } from "../application/errors/product-error-mapper";
import { ProductFailure } from "../application/errors/product-failure";
import { ProductErrorPresenter } from "../application/ports/product-error-presenter";
import { ProductServicePort } from "../application/ports/product-service-port";
import { ProductChanges } from "../domain/product-changes";
import { ProductDraft } from "../domain/product-draft";
import { Product } from "../domain/product";
import { ProductNotFoundError } from "../domain/errors/product-not-found-error";
import { ProductRepositoryError } from "../domain/errors/product-repository-error";
import { ProductValidationError } from "../domain/errors/product-validation-error";
import { ProductController } from "../infrastructure/http/product-controller";

const BASE_PRODUCT: Product = {
  id: "prod-1",
  name: "Teclado mecánico",
  price: 250000,
  stock: 8,
  category: "perifericos",
  createdAt: "2026-01-10T10:00:00.000Z",
  updatedAt: "2026-01-10T10:00:00.000Z",
};

interface FailureView {
  kind: string;
  code: string;
  message: string;
  retryable: boolean;
  details?: unknown;
}

function makeProduct(overrides: Partial<Product> = {}): Product {
  return { ...BASE_PRODUCT, ...overrides };
}

function failureView(failure: ProductFailure): FailureView {
  return failure as unknown as FailureView;
}

function asFailure(value: {
  kind: string;
  code: string;
  message: string;
  retryable: boolean;
  details?: unknown;
}): ProductFailure {
  return value as unknown as ProductFailure;
}

class FakeProductService {
  create = jest.fn(async (draft: ProductDraft): Promise<Product> =>
    makeProduct({
      name: draft.name,
      price: draft.price,
      stock: draft.stock ?? 0,
      category: draft.category ?? "general",
    }),
  );

  list = jest.fn(async (): Promise<Product[]> => [makeProduct()]);

  getById = jest.fn(async (id: string): Promise<Product> =>
    makeProduct({ id }),
  );

  update = jest.fn(
    async (id: string, changes: ProductChanges): Promise<Product> =>
      makeProduct({
        id,
        name: changes.name ?? BASE_PRODUCT.name,
        price: changes.price ?? BASE_PRODUCT.price,
        stock: changes.stock ?? BASE_PRODUCT.stock,
        category: changes.category ?? BASE_PRODUCT.category,
      }),
  );

  remove = jest.fn(async (_id: string): Promise<void> => undefined);
}

class FakeProductErrorPresenter {
  constructor(
    private readonly responder: (error: unknown) => ProductFailure,
  ) {}

  present(error: unknown): ProductFailure {
    return this.responder(error);
  }

  map(error: unknown): ProductFailure {
    return this.responder(error);
  }
}

function referencePresenter(): ProductErrorPresenter {
  return new ProductErrorMapper() as unknown as ProductErrorPresenter;
}

function buildApp(
  service: FakeProductService,
  presenter: ProductErrorPresenter,
) {
  const controller = new ProductController(
    service as unknown as ProductServicePort,
    presenter,
  );
  const app = express();
  app.use(express.json());
  app.use(controller.router());
  return app;
}

describe("ProductErrorMapper", () => {
  const mapper = new ProductErrorMapper();

  it("clasifica errores de validación", () => {
    const error = new ProductValidationError(
      "Los datos del producto no son válidos.",
      [
        {
          field: "name",
          message: "El nombre es obligatorio.",
          code: "required",
        },
        {
          field: "price",
          message: "El precio debe ser mayor que cero.",
          code: "positive",
        },
      ],
    );

    const failure = failureView(mapper.map(error));

    expect(failure.kind).toBe("invalid");
    expect(failure.retryable).toBe(false);
    expect(failure.details).toEqual(error.details);
  });

  it("clasifica productos inexistentes", () => {
    const failure = failureView(
      mapper.map(new ProductNotFoundError("prod-inexistente")),
    );

    expect(failure.kind).toBe("not_found");
    expect(failure.retryable).toBe(false);
    expect(typeof failure.message).toBe("string");
    expect(failure.message.length).toBeGreaterThan(0);
  });

  it("clasifica indisponibilidad del repositorio", () => {
    const sensitiveCause =
      "timeout al conectar con dynamodb.internal usando token AKIA-SECRETO";
    const failure = failureView(
      mapper.map(
        new ProductRepositoryError(
          "list",
          new Error(sensitiveCause),
        ),
      ),
    );

    expect(failure.kind).toBe("unavailable");
    expect(failure.retryable).toBe(true);
    expect(failure.message).not.toContain("timeout");
    expect(failure.message).not.toContain("dynamodb.internal");
    expect(failure.message).not.toContain("AKIA-SECRETO");
  });

  it("oculta errores desconocidos", () => {
    const sensitiveMessage = "password=super-secreto; stack=interno";
    const failure = failureView(
      mapper.map(new Error(sensitiveMessage)),
    );

    expect(failure.kind).toBe("internal");
    expect(failure.retryable).toBe(false);
    expect(failure.message).not.toContain(sensitiveMessage);
    expect(failure.message.length).toBeGreaterThan(0);
    expect(JSON.stringify(failure)).not.toContain(sensitiveMessage);
    expect(failure).not.toHaveProperty("stack");
  });
});

describe("ProductController", () => {
  it("crea un producto por HTTP", async () => {
    const service = new FakeProductService();
    const app = buildApp(service, referencePresenter());
    const draft: ProductDraft = {
      name: "Mouse inalámbrico",
      price: 90000,
      stock: 12,
      category: "perifericos",
    };

    const response = await request(app)
      .post("/products")
      .set("Content-Type", "application/json")
      .send(draft);

    expect(response.status).toBe(201);
    expect(response.body).toEqual(
      expect.objectContaining({
        id: "prod-1",
        name: draft.name,
        price: draft.price,
        stock: draft.stock,
        category: draft.category,
      }),
    );
    expect(service.create).toHaveBeenCalledTimes(1);
    expect(service.create).toHaveBeenCalledWith(draft);
  });

  it("consulta colección y producto por id", async () => {
    const service = new FakeProductService();
    const app = buildApp(service, referencePresenter());

    const collectionResponse = await request(app).get("/products");
    const productResponse = await request(app).get(
      `/products/${BASE_PRODUCT.id}`,
    );

    expect(collectionResponse.status).toBe(200);
    expect(collectionResponse.body).toEqual({
      items: [makeProduct()],
    });
    expect(productResponse.status).toBe(200);
    expect(productResponse.body).toEqual(makeProduct());
    expect(service.list).toHaveBeenCalledTimes(1);
    expect(service.getById).toHaveBeenCalledWith(BASE_PRODUCT.id);
  });

  it("actualiza un producto por HTTP", async () => {
    const service = new FakeProductService();
    const app = buildApp(service, referencePresenter());
    const changes: ProductChanges = {
      price: 275000,
      stock: 5,
    };

    const response = await request(app)
      .put(`/products/${BASE_PRODUCT.id}`)
      .set("Content-Type", "application/json")
      .send(changes);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(
      expect.objectContaining({
        id: BASE_PRODUCT.id,
        price: changes.price,
        stock: changes.stock,
      }),
    );
    expect(service.update).toHaveBeenCalledWith(
      BASE_PRODUCT.id,
      changes,
    );
  });

  it("elimina un producto por HTTP", async () => {
    const service = new FakeProductService();
    const app = buildApp(service, referencePresenter());

    const response = await request(app).delete(
      `/products/${BASE_PRODUCT.id}`,
    );

    expect(response.status).toBe(204);
    expect(response.text ?? "").toBe("");
    expect(service.remove).toHaveBeenCalledWith(BASE_PRODUCT.id);
  });

  it("presenta validación e inexistencia como errores HTTP", async () => {
    const service = new FakeProductService();
    const validationError = new ProductValidationError(
      "Los cambios del producto no son válidos.",
      [
        {
          field: "price",
          message: "El precio debe ser mayor que cero.",
          code: "positive",
        },
      ],
    );

    service.update.mockImplementation(async () => {
      throw validationError;
    });
    service.getById.mockImplementation(async (id: string) => {
      throw new ProductNotFoundError(id);
    });

    const app = buildApp(service, referencePresenter());

    const invalidResponse = await request(app)
      .put("/products/prod-1")
      .set("Content-Type", "application/json")
      .send({ price: -1 });
    const missingResponse = await request(app).get(
      "/products/prod-inexistente",
    );

    expect(invalidResponse.status).toBe(400);
    expect(typeof invalidResponse.body.code).toBe("string");
    expect(typeof invalidResponse.body.message).toBe("string");
    expect(invalidResponse.body).not.toHaveProperty("stack");

    expect(missingResponse.status).toBe(404);
    expect(typeof missingResponse.body.code).toBe("string");
    expect(typeof missingResponse.body.message).toBe("string");
    expect(missingResponse.body).not.toHaveProperty("stack");
  });

  it("presenta un fallo de repositorio como indisponibilidad", async () => {
    const service = new FakeProductService();
    const sensitiveCause =
      "No se pudo contactar dynamodb.internal con la credencial AKIA-SECRETA";

    service.list.mockImplementation(async () => {
      throw new ProductRepositoryError(
        "list",
        new Error(sensitiveCause),
      );
    });

    const app = buildApp(service, referencePresenter());
    const response = await request(app).get("/products");

    expect(response.status).toBe(503);
    expect(typeof response.body.code).toBe("string");
    expect(typeof response.body.message).toBe("string");
    expect(response.body).not.toHaveProperty("stack");
    expect(JSON.stringify(response.body)).not.toContain(
      "dynamodb.internal",
    );
    expect(JSON.stringify(response.body)).not.toContain(
      "AKIA-SECRETA",
    );
  });
});