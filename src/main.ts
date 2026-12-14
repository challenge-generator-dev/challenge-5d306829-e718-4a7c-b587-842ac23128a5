import type { Server } from "node:http";
import type { Express } from "express";

import type { AppConfig } from "./application/config/app-config";
import { loadConfig } from "./application/config/load-config";
import { ProductErrorMapper } from "./application/errors/product-error-mapper";
import { createApp } from "./infrastructure/http/create-app";
import { DynamoProductRepository } from "./infrastructure/persistence/dynamo-product-repository";
import { createDynamoDocumentClient } from "./infrastructure/persistence/create-dynamo-document-client";

/**
 * Composición manual de la aplicación (sin contenedor de DI).
 *
 * Convención de capas: este archivo es el único que conecta puertos con
 * adaptadores. El dominio no conoce Express ni DynamoDB; los adaptadores de
 * infraestructura implementan los contratos definidos en application/ports.
 * La lectura de process.env ocurre solo aquí, a través de start().
 *
 * Las piezas de la práctica (servicio, controlador) se consumen desde sus
 * archivos dueños: este bootstrap no reimplementa su lógica.
 */

const LOCAL_DEFAULTS = {
  awsRegion: "us-east-1",
  dynamodbEndpoint: "http://localhost:8000",
  productsTable: "products",
} as const;

function environmentWithLocalDefaults(
  environment: NodeJS.ProcessEnv,
): NodeJS.ProcessEnv {
  return {
    ...environment,
    AWS_REGION: environment.AWS_REGION ?? LOCAL_DEFAULTS.awsRegion,
    DYNAMODB_ENDPOINT:
      environment.DYNAMODB_ENDPOINT ?? LOCAL_DEFAULTS.dynamodbEndpoint,
    PRODUCTS_TABLE:
      environment.PRODUCTS_TABLE ?? LOCAL_DEFAULTS.productsTable,
  };
}

export function createApplication(config: AppConfig): Express {
  const documentClient = createDynamoDocumentClient({
    region: config.awsRegion,
    endpoint: config.dynamodbEndpoint,
  });

  const repository = new DynamoProductRepository(
    documentClient,
    config.productsTable,
  );
  const errorPresenter = new ProductErrorMapper();

  return createApp({
    config,
    productsRouter: undefined,
    repository,
    errorPresenter,
  });
}

export function start(
  environment: NodeJS.ProcessEnv = process.env,
): Server {
  const config = loadConfig(environmentWithLocalDefaults(environment));
  const application = createApplication(config);

  const server = application.listen(config.port, () => {
    console.log(`[startup] Products API escuchando en el puerto ${config.port}`);
  });

  server.on("error", (error: Error) => {
    console.error("[startup] Error del servidor HTTP", error);
    process.exitCode = 1;
  });

  return server;
}

if (require.main === module) {
  try {
    start();
  } catch (error) {
    console.error("[startup] No se pudo iniciar la Products API", error);
    process.exitCode = 1;
  }
}