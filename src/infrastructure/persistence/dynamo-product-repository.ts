// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

import { Product, isProduct } from "../../domain/product";
import { ProductRepositoryError } from "../../domain/errors/product-repository-error";
import { ProductRepository } from "../../application/ports/product-repository";

interface GetItemResponse {
  Item?: Record<string, unknown>;
}

interface ScanItemsResponse {
  Items?: Record<string, unknown>[];
  LastEvaluatedKey?: Record<string, unknown>;
}

interface UpdateItemResponse {
  Attributes?: Record<string, unknown>;
}

export class DynamoProductRepository implements ProductRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
  ) {}

  async create(product: Product): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async update(product: Product): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async remove(id: string): Promise<boolean> {
    throw new Error('TODO(reto): remove');
  }

  private toItem(product: Product): Record<string, unknown> {
    throw new Error('TODO(reto): toItem');
  }

  private toProduct(
    item: Record<string, unknown>,
    operation: string,
  ): Product {
    throw new Error('TODO(reto): toProduct');
  }

  private nextPageKey(
    key: Record<string, unknown> | undefined,
  ): Record<string, unknown> | undefined {
    throw new Error('TODO(reto): nextPageKey');
  }

  private isConditionalCheckFailed(error: unknown): boolean {
    throw new Error('TODO(reto): isConditionalCheckFailed');
  }

  private toRepositoryError(
    operation: string,
    cause: unknown,
  ): ProductRepositoryError {
    throw new Error('TODO(reto): toRepositoryError');
  }
}