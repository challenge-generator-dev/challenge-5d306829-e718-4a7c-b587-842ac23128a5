import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

import { Product } from "../domain/product";
import { ProductChanges } from "../domain/product-changes";
import { ProductDraft } from "../domain/product-draft";
import { ProductNotFoundError } from "../domain/errors/product-not-found-error";
import { ProductRepositoryError } from "../domain/errors/product-repository-error";
import { ProductValidationError } from "../domain/errors/product-validation-error";
import { IdGenerator } from "../application/ports/id-generator";
import { ProductRepository } from "../application/ports/product-repository";
import { ProductServicePort } from "../application/ports/product-service-port";
import { ProductValidationPolicy } from "../application/ports/product-validation-policy";
import { ProductService } from "../application/services/product-service";
import { DynamoProductRepository } from "../infrastructure/persistence/dynamo-product-repository";

function aProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "product-1",
    name: "Teclado",
    price: 150000,
    stock: 8,
    category: "perifericos",
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
    ...overrides,
  };
}

function aDraft(overrides: Partial<ProductDraft> = {}): ProductDraft {
  return {
    name: "Teclado",
    price: 150000,
    stock: 8,
    category: "perifericos",
    ...overrides,
  };
}

function createRepositoryDouble(overrides: {
  create?: jest.Mock;
  findById?: jest.Mock;
  list?: jest.Mock;
  update?: jest.Mock;
  remove?: jest.Mock;
} = {}) {
  return {
    create:
      overrides.create ??
      jest.fn(async (_product: Product) => undefined),
    findById:
      overrides.findById ??
      jest.fn(async (_id: string): Promise<Product | null> => null),
    list:
      overrides.list ??
      jest.fn(async (): Promise<Product[]> => []),
    update:
      overrides.update ??
      jest.fn(
        async (product: Product): Promise<Product | null> => product,
      ),
    remove:
      overrides.remove ??
      jest.fn(async (_id: string): Promise<boolean> => true),
  };
}

function createPolicyDouble(overrides: {
  validateNew?: jest.Mock;
  validateChanges?: jest.Mock;
} = {}) {
  return {
    validateNew:
      overrides.validateNew ??
      jest.fn((input: unknown) => input as ProductDraft),
    validateChanges:
      overrides.validateChanges ??
      jest.fn((input: unknown) => input as ProductChanges),
  };
}

function buildService(
  repository: object,
  policy: object,
  idGenerator: unknown = { generate: () => "product-1" },
): ProductService {
  return new ProductService(
    repository as unknown as ProductRepository,
    policy as unknown as ProductValidationPolicy,
    idGenerator as unknown as IdGenerator,
  );
}

function clientDouble(send: jest.Mock): DynamoDBDocumentClient {
  return { send } as unknown as DynamoDBDocumentClient;
}

function conditionalFailure(): Error {
  return Object.assign(new Error("La condición de escritura falló."), {
    name: "ConditionalCheckFailedException",
  });
}

describe("ProductService", () => {
  it("crea y persiste un producto válido", async () => {
    const repository = createRepositoryDouble();
    const service = buildService(repository, createPolicyDouble());

    const created = await service.create(aDraft());

    expect(created).toMatchObject({
      id: "product-1",
      name: "Teclado",
      price: 150000,
      stock: 8,
      category: "perifericos",
    });
    expect(typeof created.createdAt).toBe("string");
    expect(created.updatedAt).toBe(created.createdAt);
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledWith(created);
  });

  it("rechaza un alta inválida sin persistir", async () => {
    const failure = ProductValidationError.forField(
      "price",
      "El precio debe ser mayor que cero.",
    );
    const repository = createRepositoryDouble();
    const policy = createPolicyDouble({
      validateNew: jest.fn(() => {
        throw failure;
      }),
    });
    const service = buildService(repository, policy);

    await expect(
      service.create(aDraft({ price: -1 })),
    ).rejects.toBe(failure);
    expect(repository.create).not.toHaveBeenCalled();
  });

  it("consulta por id y lista productos", async () => {
    const first = aProduct();
    const second = aProduct({
      id: "product-2",
      name: "Mouse",
      price: 80000,
    });
    const repository = createRepositoryDouble({
      findById: jest.fn(async (id: string) =>
        id === first.id ? first : null,
      ),
      list: jest.fn(async () => [first, second]),
    });
    const service = buildService(repository, createPolicyDouble());

    await expect(service.getById(first.id)).resolves.toBe(first);
    await expect(service.list()).resolves.toEqual([first, second]);
  });

  it("informa una consulta inexistente", async () => {
    const repository = createRepositoryDouble({
      findById: jest.fn(async () => null),
    });
    const service = buildService(repository, createPolicyDouble());

    await expect(service.getById("missing")).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
  });

  it("actualiza conservando identidad", async () => {
    jest.useFakeTimers();
    try {
      const now = "2025-02-01T10:00:00.000Z";
      jest.setSystemTime(new Date(now));
      const existing = aProduct();
      const repository = createRepositoryDouble({
        findById: jest.fn(async () => existing),
        update: jest.fn(
          async (product: Product): Promise<Product | null> => product,
        ),
      });
      const service = buildService(repository, createPolicyDouble());

      const updated = await service.update(existing.id, {
        price: 175000,
        stock: 6,
      });

      expect(updated).toEqual({
        ...existing,
        price: 175000,
        stock: 6,
        updatedAt: now,
      });
      expect(updated.id).toBe(existing.id);
      expect(updated.createdAt).toBe(existing.createdAt);
      expect(repository.update).toHaveBeenCalledWith(updated);
    } finally {
      jest.useRealTimers();
    }
  });

  it("no actualiza con cambios inválidos o producto ausente", async () => {
    const validationFailure = ProductValidationError.forField(
      "price",
      "El precio no es válido.",
    );
    const invalidRepository = createRepositoryDouble();
    const invalidService = buildService(
      invalidRepository,
      createPolicyDouble({
        validateChanges: jest.fn(() => {
          throw validationFailure;
        }),
      }),
    );

    await expect(
      invalidService.update("product-1", { price: -10 }),
    ).rejects.toBe(validationFailure);
    expect(invalidRepository.update).not.toHaveBeenCalled();

    const absentRepository = createRepositoryDouble({
      findById: jest.fn(async () => null),
    });
    const absentService = buildService(
      absentRepository,
      createPolicyDouble(),
    );

    await expect(
      absentService.update("missing", { price: 1000 }),
    ).rejects.toBeInstanceOf(ProductNotFoundError);
    expect(absentRepository.update).not.toHaveBeenCalled();

    const conditionalRepository = createRepositoryDouble({
      findById: jest.fn(async () => aProduct()),
      update: jest.fn(async () => null),
    });
    const conditionalService = buildService(
      conditionalRepository,
      createPolicyDouble(),
    );

    await expect(
      conditionalService.update("product-1", { price: 1000 }),
    ).rejects.toBeInstanceOf(ProductNotFoundError);
  });

  it("elimina un producto existente", async () => {
    const repository = createRepositoryDouble({
      remove: jest.fn(async () => true),
    });
    const service = buildService(repository, createPolicyDouble());

    await expect(service.remove("product-1")).resolves.toBeUndefined();
    expect(repository.remove).toHaveBeenCalledWith("product-1");
  });

  it("informa al eliminar un producto inexistente", async () => {
    const repository = createRepositoryDouble({
      remove: jest.fn(async () => false),
    });
    const service = buildService(repository, createPolicyDouble());

    await expect(service.remove("missing")).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
  });
});

describe("DynamoProductRepository", () => {
  it("ejecuta y mapea el ciclo CRUD", async () => {
    const product = aProduct();
    const updated = aProduct({
      name: "Teclado mecánico",
      price: 199000,
      updatedAt: "2025-03-01T00:00:00.000Z",
    });
    const send = jest.fn(async (command: any): Promise<any> => {
      if (command instanceof PutCommand) {
        return {};
      }
      if (command instanceof GetCommand) {
        return { Item: { ...product, _internal: "no exponer" } };
      }
      if (command instanceof ScanCommand) {
        return { Items: [{ ...product, _internal: "no exponer" }] };
      }
      if (command instanceof UpdateCommand) {
        return { Attributes: updated };
      }
      if (command instanceof DeleteCommand) {
        return {};
      }
      throw new Error("Comando inesperado.");
    });
    const repository = new DynamoProductRepository(
      clientDouble(send),
      "products",
    );

    await repository.create(product);
    const found = await repository.findById(product.id);
    const listed = await repository.list();
    const saved = await repository.update(updated);
    const removed = await repository.remove(product.id);

    expect(found).toEqual(product);
    expect(found).not.toHaveProperty("_internal");
    expect(listed).toEqual([product]);
    expect(saved).toEqual(updated);
    expect(removed).toBe(true);

    const commands = send.mock.calls.map(([command]) => command);
    const put = commands.find(
      (command) => command instanceof PutCommand,
    );
    const get = commands.find(
      (command) => command instanceof GetCommand,
    );
    const update = commands.find(
      (command) => command instanceof UpdateCommand,
    );
    const deletion = commands.find(
      (command) => command instanceof DeleteCommand,
    );

    expect(put.input).toMatchObject({
      TableName: "products",
      Item: product,
    });
    expect(get.input).toMatchObject({
      TableName: "products",
      Key: { id: product.id },
    });
    expect(update.input).toMatchObject({
      TableName: "products",
      Key: { id: updated.id },
      ReturnValues: "ALL_NEW",
    });
    expect(update.input.ConditionExpression).toContain(
      "attribute_exists(id)",
    );
    expect(deletion.input).toMatchObject({
      TableName: "products",
      Key: { id: product.id },
    });
    expect(deletion.input.ConditionExpression).toContain(
      "attribute_exists(id)",
    );
  });

  it("recorre todas las páginas del listado", async () => {
    const first = aProduct();
    const second = aProduct({ id: "product-2", name: "Mouse" });
    let scanCount = 0;
    const send = jest.fn(async (command: any): Promise<any> => {
      if (!(command instanceof ScanCommand)) {
        throw new Error("Se esperaba ScanCommand.");
      }
      scanCount += 1;
      if (scanCount === 1) {
        return {
          Items: [first],
          LastEvaluatedKey: { id: first.id },
        };
      }
      expect(command.input.ExclusiveStartKey).toEqual({ id: first.id });
      return { Items: [second] };
    });
    const repository = new DynamoProductRepository(
      clientDouble(send),
      "products",
    );

    await expect(repository.list()).resolves.toEqual([first, second]);
    expect(scanCount).toBe(2);
  });

  it("representa ausencias sin lanzar errores de infraestructura", async () => {
    const send = jest.fn(async (command: any): Promise<any> => {
      if (command instanceof GetCommand) {
        return {};
      }
      if (
        command instanceof UpdateCommand ||
        command instanceof DeleteCommand
      ) {
        throw conditionalFailure();
      }
      throw new Error("Comando inesperado.");
    });
    const repository = new DynamoProductRepository(
      clientDouble(send),
      "products",
    );

    await expect(repository.findById("missing")).resolves.toBeNull();
    await expect(repository.update(aProduct())).resolves.toBeNull();
    await expect(repository.remove("missing")).resolves.toBe(false);
  });

  it("envuelve fallos del cliente con la operación", async () => {
    const timeout = Object.assign(new Error("timeout"), {
      name: "TimeoutError",
    });
    const send = jest.fn(async (): Promise<any> => {
      throw timeout;
    });
    const repository = new DynamoProductRepository(
      clientDouble(send),
      "products",
    );

    let captured: unknown;
    try {
      await repository.create(aProduct());
    } catch (error) {
      captured = error;
    }

    expect(captured).toBeInstanceOf(ProductRepositoryError);
    const failure = captured as ProductRepositoryError;
    expect(failure.operation).toBe("create");
    expect(failure.originalCause).toBe(timeout);
  });
});

const serviceContract: ProductServicePort | undefined = undefined;
void serviceContract;