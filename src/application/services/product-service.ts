// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product, isProduct } from "../../domain/product";
import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { IdGenerator } from "../ports/id-generator";
import { ProductRepository } from "../ports/product-repository";
import { ProductServicePort } from "../ports/product-service-port";
import { ProductValidationPolicy } from "../ports/product-validation-policy";

const DEFAULT_STOCK = 0;
const DEFAULT_CATEGORY = "general";

interface ProductRepositoryRuntime {
  create(product: Product): Promise<unknown>;
  findById(id: string): Promise<Product | null | undefined>;
  list(): Promise<Product[]>;
  update(product: Product): Promise<unknown>;
  remove(id: string): Promise<unknown>;
}

export class ProductService implements ProductServicePort {
  constructor(
    private readonly repository: ProductRepository,
    private readonly validationPolicy: ProductValidationPolicy,
    private readonly idGenerator: IdGenerator,
  ) {}

  async create(input: ProductDraft): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async update(
    id: string,
    changes: ProductChanges,
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<void> {
    throw new Error('TODO(reto): remove');
  }

  private get repositoryRuntime(): ProductRepositoryRuntime {
    return this.repository as unknown as ProductRepositoryRuntime;
  }

  private async persistUpdate(product: Product): Promise<unknown> {
    throw new Error('TODO(reto): persistUpdate');
  }

  private async generateId(): Promise<string> {
    throw new Error('TODO(reto): generateId');
  }

  private currentTimestamp(): string {
    throw new Error('TODO(reto): currentTimestamp');
  }
}