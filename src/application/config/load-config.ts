import type { AppConfig } from "./app-config";
import { ConfigurationError } from "./configuration-error";

const DEFAULT_PORT = 3000;
const DEFAULT_AWS_REGION = "us-east-1";

interface ConfigurationIssue {
  readonly field: string;
  readonly message: string;
}

type ConfigurationErrorConstructor = new (
  message: string,
  issues: readonly ConfigurationIssue[],
) => Error;

function buildConfigurationError(
  issues: readonly ConfigurationIssue[],
): Error {
  const detail = issues.map((issue) => issue.message).join(" ");
  const ErrorConstructor =
    ConfigurationError as unknown as ConfigurationErrorConstructor;

  return new ErrorConstructor(
    `Configuración de arranque inválida. ${detail}`,
    issues,
  );
}

function readPort(
  rawPort: string | undefined,
  issues: ConfigurationIssue[],
): number {
  if (rawPort === undefined) {
    return DEFAULT_PORT;
  }

  const normalized = rawPort.trim();

  if (!/^\d+$/.test(normalized)) {
    issues.push({
      field: "PORT",
      message: "PORT debe ser un número entero entre 1 y 65535.",
    });
    return DEFAULT_PORT;
  }

  const port = Number(normalized);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    issues.push({
      field: "PORT",
      message: "PORT debe ser un número entero entre 1 y 65535.",
    });
    return DEFAULT_PORT;
  }

  return port;
}

/**
 * Construye la configuración exclusivamente a partir del entorno recibido.
 * No consulta process.env para que el arranque pueda probarse de forma aislada.
 */
export function loadConfig(env: NodeJS.ProcessEnv): AppConfig {
  const issues: ConfigurationIssue[] = [];
  const port = readPort(env.PORT, issues);
  const productsTable = env.PRODUCTS_TABLE?.trim();

  if (!productsTable) {
    issues.push({
      field: "PRODUCTS_TABLE",
      message: "PRODUCTS_TABLE es obligatorio.",
    });
  }

  if (issues.length > 0) {
    throw buildConfigurationError(issues);
  }

  const awsRegion = env.AWS_REGION?.trim() || DEFAULT_AWS_REGION;
  const rawEndpoint = env.DYNAMODB_ENDPOINT?.trim();
  const dynamoDbEndpoint = rawEndpoint ? rawEndpoint : undefined;

  return {
    port,
    awsRegion,
    productsTable: productsTable ?? "",
    dynamoDbEndpoint,
  } as unknown as AppConfig;
}