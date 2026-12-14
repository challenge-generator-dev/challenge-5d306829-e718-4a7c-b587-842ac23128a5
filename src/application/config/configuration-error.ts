/**
 * Detalle seguro de una variable inválida. Solo contiene el nombre lógico del
 * campo y una explicación; nunca el valor recibido ni una copia parcial de la
 * configuración.
 */
export interface ConfigurationIssue {
  readonly field: string;
  readonly message: string;
  readonly code?: string;
}

export type ConfigurationIssues = readonly ConfigurationIssue[];

/** Forma alternativa de construir el error sin acoplarse al orden de argumentos. */
export interface ConfigurationErrorOptions {
  readonly message?: string;
  readonly issues?: ConfigurationIssues;
}

export const DEFAULT_CONFIGURATION_ERROR_MESSAGE =
  "Invalid application configuration";

const EMPTY_ISSUES: ConfigurationIssues = Object.freeze([]);

function isIssueCollection(value: unknown): value is ConfigurationIssues {
  return Array.isArray(value);
}

function isOptions(value: unknown): value is ConfigurationErrorOptions {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function copyIssues(issues: ConfigurationIssues | undefined): ConfigurationIssues {
  if (!issues || issues.length === 0) {
    return EMPTY_ISSUES;
  }

  return Object.freeze(
    issues.map((issue) => {
      const copy: { field: string; message: string; code?: string } = {
        field: issue.field,
        message: issue.message,
      };

      if (issue.code !== undefined) {
        copy.code = issue.code;
      }

      return Object.freeze(copy);
    }),
  );
}

interface NormalizedErrorArguments {
  readonly issues: ConfigurationIssues;
  readonly message: string;
}

function normalizeArguments(
  first: ConfigurationIssues | string | ConfigurationErrorOptions,
  second: string | ConfigurationIssues | undefined,
): NormalizedErrorArguments {
  let rawIssues: ConfigurationIssues | undefined;
  let explicitMessage: string | undefined;

  if (typeof first === "string") {
    explicitMessage = first;
    if (isIssueCollection(second)) {
      rawIssues = second;
    }
  } else if (isIssueCollection(first)) {
    rawIssues = first;
    if (typeof second === "string") {
      explicitMessage = second;
    }
  } else if (isOptions(first)) {
    rawIssues = first.issues;
    explicitMessage = first.message;
  }

  const issues = copyIssues(rawIssues);
  const message =
    explicitMessage !== undefined && explicitMessage.trim().length > 0
      ? explicitMessage
      : DEFAULT_CONFIGURATION_ERROR_MESSAGE;

  return { issues, message };
}

/**
 * Error de arranque para configuración ausente o inválida.
 *
 * No guarda el entorno, valores rechazados ni una AppConfig parcial. Los
 * consumidores pueden inspeccionar `issues` para informar qué campos deben
 * corregirse sin convertir el error en un contenedor de secretos.
 */
export class ConfigurationError extends Error {
  readonly code: "INVALID_CONFIGURATION";
  readonly issues: ConfigurationIssues;
  readonly details: ConfigurationIssues;
  readonly fields: readonly string[];

  constructor(issues?: ConfigurationIssues, message?: string);
  constructor(message?: string, issues?: ConfigurationIssues);
  constructor(options?: ConfigurationErrorOptions);
  constructor(
    first: ConfigurationIssues | string | ConfigurationErrorOptions = EMPTY_ISSUES,
    second?: string | ConfigurationIssues,
  ) {
    super(DEFAULT_CONFIGURATION_ERROR_MESSAGE);

    const normalized = normalizeArguments(first, second);

    this.name = "ConfigurationError";
    this.message = normalized.message;
    this.code = "INVALID_CONFIGURATION";
    this.issues = normalized.issues;
    this.details = normalized.issues;
    this.fields = Object.freeze(
      normalized.issues.map((issue) => issue.field),
    );

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Representación segura para logs estructurados o respuestas de diagnóstico. */
  toJSON(): {
    readonly name: string;
    readonly code: string;
    readonly message: string;
    readonly issues: ConfigurationIssues;
  } {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      issues: this.issues,
    };
  }
}