/**
 * Configuración completa y ya validada que necesita la aplicación para
 * arrancar. Este contrato no contiene detalles de Express, DynamoDB ni del
 * origen de las variables: la lectura y validación del entorno pertenece al
 * caso de uso de configuración.
 */
export interface AppConfig {
  /** Puerto en el que el adaptador HTTP queda escuchando. */
  readonly port: number;

  /** Región AWS usada por el cliente de DynamoDB. */
  readonly awsRegion: string;

  /**
   * Endpoint alternativo para DynamoDB local o un entorno de pruebas. Cuando
   * está ausente, el SDK resuelve el endpoint regional correspondiente.
   */
  readonly dynamodbEndpoint?: string;

  /** Nombre de la tabla que almacena los productos. */
  readonly productsTable: string;
}

/** Puerto local utilizado cuando PORT no está definido. */
export const DEFAULT_PORT = 3000;

/** Región utilizada cuando AWS_REGION no está definida o llega vacía. */
export const DEFAULT_AWS_REGION = "us-east-1";

/**
 * Nombres canónicos de las variables de entorno. Mantenerlos en un único
 * lugar evita que el arranque y su validación usen claves diferentes.
 */
export const CONFIG_ENV_KEYS = {
  port: "PORT",
  awsRegion: "AWS_REGION",
  dynamodbEndpoint: "DYNAMODB_ENDPOINT",
  productsTable: "PRODUCTS_TABLE",
} as const;

export type AppConfigEnvironmentKey =
  (typeof CONFIG_ENV_KEYS)[keyof typeof CONFIG_ENV_KEYS];

/**
 * Origen de configuración de solo lectura. Es compatible con process.env,
 * pero también permite probar el cargador con un objeto aislado y sin mutar
 * el entorno del proceso.
 */
export type AppEnvironment = Readonly<Record<string, string | undefined>>;

/** Alias semántico para el origen recibido por el cargador. */
export type ConfigurationSource = AppEnvironment;