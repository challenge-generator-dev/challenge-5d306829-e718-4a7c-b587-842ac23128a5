import type { ProductValidationPolicy } from "../../application/ports/product-validation-policy";
import { ProductValidationError } from "../errors/product-validation-error";
import type { ProductChanges } from "../product-changes";
import type { ProductDraft } from "../product-draft";

const DRAFT_FIELDS: ReadonlySet<string> = new Set([
  "name",
  "price",
  "stock",
  "category",
]);

const CHANGE_FIELDS: ReadonlySet<string> = new Set([
  "name",
  "price",
  "stock",
  "category",
]);

function fail(field: string, message: string, code: string): never {
  throw ProductValidationError.forField(field, message, code);
}

function readRecord(input: unknown): Record<string, unknown> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    fail("input", "La entrada debe ser un objeto.", "INVALID_INPUT");
  }

  return input as Record<string, unknown>;
}

function assertKnownFields(
  record: Record<string, unknown>,
  allowedFields: ReadonlySet<string>,
): void {
  for (const field of Object.keys(record)) {
    if (!allowedFields.has(field)) {
      fail(
        field,
        `El campo ${field} no está permitido.`,
        "UNKNOWN_FIELD",
      );
    }
  }
}

function normalizeName(value: unknown): string {
  if (typeof value !== "string") {
    fail("name", "El nombre debe ser texto.", "INVALID_NAME");
  }

  const name = value.trim();

  if (name.length === 0) {
    fail("name", "El nombre no puede estar vacío.", "REQUIRED_NAME");
  }

  if (name.length > 120) {
    fail(
      "name",
      "El nombre no puede superar los 120 caracteres.",
      "NAME_TOO_LONG",
    );
  }

  return name;
}

function normalizePrice(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    fail(
      "price",
      "El precio debe ser un número finito mayor que cero.",
      "INVALID_PRICE",
    );
  }

  const scaled = value * 100;
  const rounded = Math.round(scaled);
  const hasAtMostTwoDecimals =
    Number.isFinite(scaled) &&
    scaled >= 1 &&
    Math.abs(scaled - rounded) <= 1e-8;

  if (!hasAtMostTwoDecimals) {
    fail(
      "price",
      "El precio admite como máximo dos decimales.",
      "INVALID_PRICE_PRECISION",
    );
  }

  return value;
}

function normalizeStock(value: unknown): number {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    !Number.isInteger(value) ||
    value < 0
  ) {
    fail(
      "stock",
      "El stock debe ser un entero mayor o igual que cero.",
      "INVALID_STOCK",
    );
  }

  return value;
}

function normalizeCategory(value: unknown): string {
  if (typeof value !== "string") {
    fail("category", "La categoría debe ser texto.", "INVALID_CATEGORY");
  }

  return value.trim();
}

/**
 * Política de dominio para altas y cambios parciales. No conoce el transporte
 * HTTP ni el mecanismo de persistencia: únicamente valida y normaliza datos.
 */
export class ProductRules implements ProductValidationPolicy {
  validateNew(input: unknown): ProductDraft {
    const record = readRecord(input);
    assertKnownFields(record, DRAFT_FIELDS);

    const draft: ProductDraft = {
      name: normalizeName(record.name),
      price: normalizePrice(record.price),
    };

    if (record.stock !== undefined) {
      draft.stock = normalizeStock(record.stock);
    }

    if (record.category !== undefined) {
      draft.category = normalizeCategory(record.category);
    }

    return draft;
  }

  validateChanges(input: unknown): ProductChanges {
    const record = readRecord(input);
    assertKnownFields(record, CHANGE_FIELDS);

    const changes: ProductChanges = {};

    if (record.name !== undefined) {
      changes.name = normalizeName(record.name);
    }

    if (record.price !== undefined) {
      changes.price = normalizePrice(record.price);
    }

    if (record.stock !== undefined) {
      changes.stock = normalizeStock(record.stock);
    }

    if (record.category !== undefined) {
      changes.category = normalizeCategory(record.category);
    }

    if (Object.keys(changes).length === 0) {
      fail(
        "input",
        "La actualización debe incluir al menos un campo modificable.",
        "EMPTY_CHANGES",
      );
    }

    return changes;
  }
}