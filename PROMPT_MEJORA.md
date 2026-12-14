# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/services/product-service.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamo-product-repository.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/errors/product-error-mapper.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product-controller.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products`
  - `GET /products/:id`
  - `PUT /products/:id`
  - `DELETE /products/:id`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/domain/errors/product-validation-error.ts` — `ProductValidationDetailsInput.map`: Se invoca `map` sobre `ProductValidationDetailsInput`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/domain/errors/product-validation-error.ts` — `ProductValidationDetailsInput.some`: Se invoca `some` sobre `ProductValidationDetailsInput`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-2)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 12 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 2: Implementación de operaciones CRUD — objetivo: Implementar las operaciones CRUD para productos en DynamoDB. — entregable (NO resolver): Operaciones CRUD implementadas y funcionales para productos en DynamoDB, con validaciones de precios y nombres.
- Fase 3: Pruebas unitarias con Jest — objetivo: Implementar pruebas unitarias para las operaciones CRUD con Jest. — entregable (NO resolver): API HTTP y mapeo de errores completados junto con la suite Jest que prueba todas las piezas del CRUD y sus casos de éxito y error.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1190.0",
    "@aws-sdk/lib-dynamodb": "3.1190.0",
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "supertest": "7.3.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/product.ts ===
/**
 * Entidad central del catálogo. Los timestamps se transportan como cadenas
 * ISO-8601 para que el mismo contrato pueda serializarse sin transformaciones
 * adicionales entre el repositorio, los casos de uso y la API HTTP.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

/** Vista de solo lectura útil al cruzar fronteras de aplicación. */
export type ProductSnapshot = Readonly<Product>;

/** Identidad mínima de un producto dentro del dominio. */
export type ProductIdentity = Pick<Product, "id">;

export const PRODUCT_FIELDS = [
  "id",
  "name",
  "price",
  "stock",
  "category",
  "createdAt",
  "updatedAt",
] as const;

export type ProductField = (typeof PRODUCT_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Comprobación estructural para datos que llegan desde persistencia o desde
 * pruebas. Las reglas de negocio, como precios no negativos o nombres únicos,
 * pertenecen a la política de validación y no a esta guarda de forma.
 */
export function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isNonEmptyString(value.id) &&
    isNonEmptyString(value.name) &&
    isFiniteNumber(value.price) &&
    isFiniteNumber(value.stock) &&
    isNonEmptyString(value.category) &&
    isNonEmptyString(value.createdAt) &&
    isNonEmptyString(value.updatedAt)
  );
}

// === ARCHIVO: src/domain/product-draft.ts ===
/**
 * Datos necesarios para dar de alta un producto. El identificador y las
 * marcas temporales los asigna el caso de uso; nunca forman parte de la
 * entrada pública de creación.
 */
export interface ProductDraft {
  name: string;
  price: number;
  stock?: number;
  category?: string;
}

export const PRODUCT_DRAFT_REQUIRED_FIELDS = ["name", "price"] as const;
export const PRODUCT_DRAFT_OPTIONAL_FIELDS = ["stock", "category"] as const;

export type ProductDraftField =
  | (typeof PRODUCT_DRAFT_REQUIRED_FIELDS)[number]
  | (typeof PRODUCT_DRAFT_OPTIONAL_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Verifica únicamente la forma del borrador. No rechaza precios negativos ni
 * cadenas vacías porque esas decisiones se expresan como reglas de dominio y
 * deben producir un ProductValidationError con detalle por campo.
 */
export function isProductDraft(value: unknown): value is ProductDraft {
  if (!isRecord(value)) {
    return false;
  }

  const hasValidStock =
    value.stock === undefined || isFiniteNumber(value.stock);
  const hasValidCategory =
    value.category === undefined || typeof value.category === "string";

  return (
    typeof value.name === "string" &&
    isFiniteNumber(value.price) &&
    hasValidStock &&
    hasValidCategory
  );
}

// === ARCHIVO: src/domain/product-changes.ts ===
/**
 * Cambios parciales admitidos sobre un producto existente. La ausencia de una
 * propiedad significa "conservar el valor actual"; por eso todos los campos
 * son opcionales y el identificador y los timestamps quedan fuera del tipo.
 */
export interface ProductChanges {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export const PRODUCT_CHANGE_FIELDS = [
  "name",
  "price",
  "stock",
  "category",
] as const;

export type ProductChangeField = (typeof PRODUCT_CHANGE_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Comprueba que las propiedades presentes tengan tipos utilizables. Un objeto
 * vacío es estructuralmente válido: el caso de uso decide si una actualización
 * sin cambios debe aceptarse o traducirse a una violación de regla.
 */
export function isProductChanges(value: unknown): value is ProductChanges {
  if (!isRecord(value)) {
    return false;
  }

  return (
    (value.name === undefined || typeof value.name === "string") &&
    (value.price === undefined || isFiniteNumber(value.price)) &&
    (value.stock === undefined || isFiniteNumber(value.stock)) &&
    (value.category === undefined || typeof value.category === "string")
  );
}

/** Indica si la petición contiene al menos uno de los campos modificables. */
export function hasProductChanges(changes: ProductChanges): boolean {
  return PRODUCT_CHANGE_FIELDS.some(
    (field) => changes[field] !== undefined,
  );
}

// === ARCHIVO: src/domain/errors/product-validation-error.ts ===
/**
 * Error de negocio para datos de producto inválidos.
 *
 * Conserva los mensajes por campo, pero no incluye causas técnicas ni
 * detalles del adaptador de persistencia. La regla de validación vive en
 * el dominio; este archivo solo transporta el resultado.
 */

/** Detalle seguro de una regla incumplida, apto para exponer por campo. */
export interface ProductValidationIssue {
  readonly field: string;
  readonly message: string;
  readonly code?: string;
}

export type ProductValidationDetail = ProductValidationIssue;
export type ProductValidationDetails = readonly ProductValidationIssue[];
export type ProductValidationFieldErrors = Readonly<Record<string, string>>;
export type ProductValidationDetailsInput =
  | ProductValidationDetails
  | ProductValidationFieldErrors;

const DEFAULT_MESSAGE = "El producto no cumple las reglas de validación.";

function isIssueList(
  input: ProductValidationDetailsInput,
): input is ProductValidationDetails {
  return Array.isArray(input);
}

function normalizeDetails(
  input: ProductValidationDetailsInput,
): ProductValidationIssue[] {
  if (isIssueList(input)) {
    return input.map((issue) => ({
      field: issue.field,
      message: issue.message,
      ...(issue.code === undefined ? {} : { code: issue.code }),
    }));
  }

  return Object.entries(input).map(([field, message]) => ({
    field,
    message,
  }));
}

export class ProductValidationError extends Error {
  readonly code = "PRODUCT_VALIDATION_ERROR" as const;
  readonly details: ProductValidationDetails;
  readonly issues: ProductValidationDetails;
  readonly fields: ProductValidationFieldErrors;

  constructor(message: string, details?: ProductValidationDetailsInput);
  constructor(details: ProductValidationDetailsInput, message?: string);
  constructor(message: string, field: string);
  constructor(
    messageOrDetails: string | ProductValidationDetailsInput = DEFAULT_MESSAGE,
    detailsOrMessage: ProductValidationDetailsInput | string = [],
  ) {
    let message = DEFAULT_MESSAGE;
    let rawDetails: ProductValidationDetailsInput = [];

    if (typeof messageOrDetails === "string") {
      message = messageOrDetails;
      rawDetails =
        typeof detailsOrMessage === "string"
          ? [{ field: detailsOrMessage, message: messageOrDetails }]
          : detailsOrMessage;
    } else {
      rawDetails = messageOrDetails;
      if (typeof detailsOrMessage === "string") {
        message = detailsOrMessage;
      }
    }

    super(message);
    this.name = "ProductValidationError";

    const normalized = normalizeDetails(rawDetails);
    const fields: Record<string, string> = {};

    for (const issue of normalized) {
      if (fields[issue.field] === undefined) {
        fields[issue.field] = issue.message;
      }
    }

    this.details = normalized;
    this.issues = normalized;
    this.fields = Object.freeze(fields);
    Object.setPrototypeOf(this, new.target.prototype);
  }

  hasField(field: string): boolean {
    return this.details.some((issue) => issue.field === field);
  }
}

// === ARCHIVO: src/domain/errors/product-not-found-error.ts ===
/** Contexto opcional para localizar la operación que no encontró el recurso. */
export interface ProductNotFoundErrorOptions {
  readonly productId?: string;
  readonly operation?: string;
  readonly message?: string;
}

/**
 * Se lanza cuando una lectura o escritura requiere un producto que no existe.
 * Mantiene el identificador como dato estructurado para que la capa de
 * aplicación pueda construir una respuesta 404 sin inspeccionar el mensaje.
 */
export class ProductNotFoundError extends Error {
  readonly code = "PRODUCT_NOT_FOUND" as const;
  readonly productId?: string;
  readonly operation?: string;

  constructor(productId?: string, message?: string);
  constructor(options?: ProductNotFoundErrorOptions);
  constructor(
    productIdOrOptions?: string | ProductNotFoundErrorOptions,
    message?: string,
  ) {
    const options: ProductNotFoundErrorOptions =
      typeof productIdOrOptions === "string"
        ? { productId: productIdOrOptions, message }
        : (productIdOrOptions ?? {});

    const resolvedMessage =
      options.message ??
      (options.productId === undefined
        ? "El producto solicitado no existe."
        : `No se encontró el producto con id "${options.productId}".`);

    super(resolvedMessage);
    this.name = "ProductNotFoundError";
    this.productId = options.productId;
    this.operation = options.operation;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Representación segura para logs de aplicación y contratos de error. */
  toSafeDetails(): Readonly<{
    code: "PRODUCT_NOT_FOUND";
    productId?: string;
    operation?: string;
  }> {
    return {
      code: this.code,
      ...(this.productId === undefined
        ? {}
        : { productId: this.productId }),
      ...(this.operation === undefined
        ? {}
        : { operation: this.operation }),
    };
  }
}

// === ARCHIVO: src/domain/errors/product-repository-error.ts ===
const DEFAULT_MESSAGE =
  "No fue posible completar la operación de persistencia del producto.";

/**
 * Error de aplicación/dominio que encapsula fallos del adaptador de
 * persistencia. El mensaje público es deliberadamente genérico: la causa
 * original se conserva para diagnóstico interno y nunca debe serializarse en
 * una respuesta HTTP.
 */
export class ProductRepositoryError extends Error {
  readonly code = "PRODUCT_REPOSITORY_ERROR" as const;
  readonly operation: string;
  readonly originalCause: unknown;

  constructor(operation: string, cause: unknown, message?: string);
  constructor(operation: string, message: string, cause: unknown);
  constructor(
    operation: string,
    causeOrMessage?: unknown,
    messageOrCause?: unknown,
  ) {
    let cause: unknown = causeOrMessage;
    let message = DEFAULT_MESSAGE;

    if (typeof messageOrCause === "string") {
      message = messageOrCause;
    }

    if (
      typeof causeOrMessage === "string" &&
      messageOrCause !== undefined &&
      typeof messageOrCause !== "string"
    ) {
      message = causeOrMessage;
      cause = messageOrCause;
    }

    super(message, { cause });
    this.name = "ProductRepositoryError";
    this.operation = operation;
    this.originalCause = cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  /** Datos acotados para logging estructurado, sin mensajes del proveedor. */
  toLogContext(): Readonly<{
    code: "PRODUCT_REPOSITORY_ERROR";
    operation: string;
    causeType: string;
  }> {
    return {
      code: this.code,
      operation: this.operation,
      causeType:
        this.originalCause instanceof Error
          ? this.originalCause.name
          : typeof this.originalCause,
    };
  }
}

// === ARCHIVO: src/application/config/load-config.ts ===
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

// === ARCHIVO: src/domain/services/product-rules.ts ===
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

// === ARCHIVO: src/application/services/product-service.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/dynamo-product-repository.ts ===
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

// === ARCHIVO: src/application/errors/product-error-mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductFailure } from "./product-failure";
import { ProductErrorPresenter } from "../ports/product-error-presenter";
import { ProductNotFoundError } from "../../domain/errors/product-not-found-error";
import { ProductRepositoryError } from "../../domain/errors/product-repository-error";
import { ProductValidationError } from "../../domain/errors/product-validation-error";

type FailureKind = "invalid" | "not_found" | "unavailable" | "internal";

const VALIDATION_FALLBACK_CODE = "PRODUCT_VALIDATION_ERROR";
const NOT_FOUND_FALLBACK_CODE = "PRODUCT_NOT_FOUND";
const UNAVAILABLE_FALLBACK_CODE = "PRODUCT_REPOSITORY_UNAVAILABLE";
const INTERNAL_ERROR_CODE = "INTERNAL_ERROR";

const VALIDATION_FALLBACK_MESSAGE =
  "Los datos del producto no son válidos.";
const NOT_FOUND_MESSAGE = "El producto solicitado no existe.";
const UNAVAILABLE_MESSAGE =
  "El servicio de productos no está disponible temporalmente.";
const INTERNAL_MESSAGE =
  "Ocurrió un error interno al procesar la solicitud.";

/**
 * Convierte errores de dominio e infraestructura en una falla segura para la
 * frontera de aplicación. No conoce HTTP ni serializa detalles internos.
 */
export class ProductErrorMapper implements ProductErrorPresenter {
  map(error: unknown): ProductFailure {
    throw new Error('TODO(reto): map');
  }

  present(error: unknown): ProductFailure {
    throw new Error('TODO(reto): present');
  }

  toFailure(error: unknown): ProductFailure {
    throw new Error('TODO(reto): toFailure');
  }

  private fromValidationError(
    error: ProductValidationError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromValidationError');
  }

  private fromNotFoundError(
    error: ProductNotFoundError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromNotFoundError');
  }

  private fromRepositoryError(
    error: ProductRepositoryError,
  ): ProductFailure {
    throw new Error('TODO(reto): fromRepositoryError');
  }

  private fromUnknownError(): ProductFailure {
    throw new Error('TODO(reto): fromUnknownError');
  }

  private safeCode(value: unknown, fallback: string): string {
    throw new Error('TODO(reto): safeCode');
  }

  private buildFailure(
    kind: FailureKind,
    code: string,
    message: string,
    retryable: boolean,
    details?: unknown,
  ): ProductFailure {
    throw new Error('TODO(reto): buildFailure');
  }
}

// === ARCHIVO: src/infrastructure/http/product-controller.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/application/config/app-config.ts ===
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

// === ARCHIVO: src/application/config/configuration-error.ts ===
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

// === ARCHIVO: src/application/ports/product-validation-policy.ts ===
import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";

/**
 * Puerto de validación de producto.
 *
 * Lo define la capa de aplicación y lo implementa el dominio: los casos de
 * uso piden altas y cambios ya validados y normalizados sin conocer reglas
 * concretas de Express ni de DynamoDB. Recibe `unknown` para que cualquier
 * entrada externa se verifique antes de cruzar la frontera del dominio.
 */
export interface ProductValidationPolicy {
  /** Valida y normaliza un alta, o lanza ProductValidationError con detalle. */
  validateNew(input: unknown): ProductDraft;

  /** Valida cambios parciales, exigiendo al menos un campo permitido. */
  validateChanges(input: unknown): ProductChanges;
}

// === ARCHIVO: src/application/ports/product-service-port.ts ===
import { ProductChanges } from "../../domain/product-changes";
import { ProductDraft } from "../../domain/product-draft";
import { Product } from "../../domain/product";

/**
 * Puerto de casos de uso CRUD consumido por el controlador.
 *
 * El adaptador HTTP solo traduce peticiones y respuestas: la orquestación
 * (validación, identidad, timestamps y detección de ausencias) vive detrás
 * de este contrato. Los fallos se expresan con errores de aplicación tipados
 * para que el adaptador los clasifique sin filtrar detalles internos.
 */
export interface ProductServicePort {
  /** Crea un producto y devuelve el estado persistido. */
  create(input: ProductDraft): Promise<Product>;

  /** Devuelve el producto o lanza ProductNotFoundError si no existe. */
  getById(id: string): Promise<Product>;

  /** Lista todos los productos del catálogo. */
  list(): Promise<Product[]>;

  /** Aplica cambios parciales y devuelve el estado actualizado. */
  update(id: string, changes: ProductChanges): Promise<Product>;

  /** Elimina el producto o lanza ProductNotFoundError si no existe. */
  remove(id: string): Promise<void>;
}

// === ARCHIVO: src/application/ports/product-repository.ts ===
import type { Product } from "../../domain/product";

/**
 * Puerto de salida para persistir productos.
 *
 * La aplicación depende de esta abstracción y no de DynamoDB: los adaptadores
 * concretos deciden cómo almacenar los datos, cómo paginarlos y cómo traducir
 * sus errores técnicos. Las operaciones de búsqueda o escritura condicionada
 * devuelven null cuando el producto no existe, permitiendo que el caso de uso
 * decida qué significa esa ausencia para el dominio.
 */
export interface ProductRepository {
  /** Persiste un producto nuevo y falla si la identidad ya está ocupada. */
  create(product: Product): Promise<void>;

  /** Devuelve el producto solicitado o null cuando no existe. */
  findById(id: string): Promise<Product | null>;

  /** Recupera el catálogo completo, ocultando cualquier paginación física. */
  list(): Promise<Product[]>;

  /**
   * Reemplaza los datos de un producto existente.
   * Devuelve la representación almacenada o null si el id no existe.
   */
  update(product: Product): Promise<Product | null>;

  /** Elimina el producto e informa si realmente existía. */
  remove(id: string): Promise<boolean>;
}

// === ARCHIVO: src/application/ports/id-generator.ts ===
/**
 * Puerto de salida para obtener identidades de productos.
 *
 * Aislar la generación del identificador permite que producción use un
 * mecanismo impredecible y que las pruebas inyecten una secuencia determinista
 * sin modificar los casos de uso. El valor devuelto debe ser texto no vacío y
 * único dentro del alcance del catálogo.
 */
export interface IdGenerator {
  generate(): string;
}

// === ARCHIVO: src/application/ports/product-error-presenter.ts ===
import type { ProductFailure } from "../errors/product-failure";

/**
 * Puerto de presentación de fallos de aplicación.
 *
 * Convierte errores de dominio, persistencia o fallos inesperados en una
 * estructura segura que otra capa pueda transportar. No conoce códigos HTTP
 * ni objetos de Express y nunca debe exponer stack traces, credenciales o
 * detalles internos del proveedor de persistencia.
 *
 * Las tres operaciones expresan la misma traducción con nombres equivalentes
 * para que los consumidores puedan usar el vocabulario de presentación que
 * resulte más claro sin depender de una implementación concreta.
 */
export interface ProductErrorPresenter {
  map(error: unknown): ProductFailure;

  present(error: unknown): ProductFailure;

  toFailure(error: unknown): ProductFailure;
}

// === ARCHIVO: src/application/errors/product-failure.ts ===
/**
 * Categoría segura de un fallo, independiente del mecanismo que lo originó.
 * El adaptador HTTP decide el código de estado a partir de este valor.
 */
export type ProductFailureKind =
  | "invalid"
  | "not_found"
  | "unavailable"
  | "internal";

/** Alias corto para consumidores que clasifican fallos dentro de aplicación. */
export type FailureKind = ProductFailureKind;

export const PRODUCT_FAILURE_KINDS = [
  "invalid",
  "not_found",
  "unavailable",
  "internal",
] as const;

/**
 * Representación de un error que puede cruzar hacia un adaptador sin exponer
 * stacks, credenciales ni mensajes internos de infraestructura.
 *
 * Los detalles son opcionales y genéricos porque cada caso de uso decide qué
 * información es segura publicar. Nunca deben contener la causa original.
 */
export interface ProductFailure<TDetails = unknown> {
  readonly kind: ProductFailureKind;
  readonly code: string;
  readonly message: string;
  readonly retryable: boolean;
  readonly details?: TDetails;
}

/** Construye un fallo omitiendo la propiedad details cuando no hay datos públicos. */
export function createProductFailure<TDetails = unknown>(
  kind: ProductFailureKind,
  code: string,
  message: string,
  retryable: boolean,
  details?: TDetails,
): ProductFailure<TDetails> {
  const failure: ProductFailure<TDetails> = {
    kind,
    code,
    message,
    retryable,
  };

  return details === undefined ? failure : { ...failure, details };
}

/** Verifica en tiempo de ejecución si un valor es una categoría admitida. */
export function isProductFailureKind(
  value: unknown,
): value is ProductFailureKind {
  return (
    typeof value === "string" &&
    (PRODUCT_FAILURE_KINDS as readonly string[]).includes(value)
  );
}

// === ARCHIVO: src/infrastructure/http/express-router.ts ===
import { Router } from "express";

/**
 * Alias tipado del Router de Express usado como contrato entre la fábrica de
 * la aplicación y el controlador de productos. createApp monta cualquier
 * valor de este tipo sin conocer la clase concreta que declara las rutas, y
 * ProductController lo devuelve desde su método router().
 *
 * Se deriva de ReturnType<typeof Router> porque en @types/express 4 el nombre
 * Router designa la función de fábrica, no al objeto enrutador en sí.
 */
export type ExpressRouter = ReturnType<typeof Router>;

/**
 * Firma de una fábrica de routers compatible con Express. Sirve para inyectar
 * dobles en pruebas sin arrastrar la implementación real del controlador.
 */
export type ExpressRouterFactory = (
  options?: Parameters<typeof Router>[0],
) => ExpressRouter;

// === ARCHIVO: src/infrastructure/http/create-app.ts ===
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { AppConfig } from "../../application/config/app-config";
import type { ExpressRouter } from "./express-router";

/** Punto de montaje del recurso de productos del contrato HTTP. */
export const PRODUCTS_BASE_PATH = "/products";
/** Ruta de verificación de vida usada por pruebas y por la infraestructura. */
export const HEALTH_PATH = "/health";
/** Límite defensivo del cuerpo JSON para no aceptar cargas desmedidas. */
export const JSON_BODY_LIMIT = "1mb";

/**
 * Dependencias que la fábrica necesita. La configuración viaja como valor
 * opaco: createApp no interpreta sus campos, solo la expone en app.locals para
 * que los adaptadores que la necesiten puedan leerla.
 */
export interface AppDependencies {
  readonly config: AppConfig;
  readonly productsRouter?: ExpressRouter;
}

/**
 * Construye la aplicación Express sin abrir puertos ni tocar servicios
 * externos. Acepta tanto (config, router) como un objeto AppDependencies para
 * que main.ts y las pruebas puedan componerla con la misma función.
 */
export function createApp(
  config: AppConfig,
  productsRouter?: ExpressRouter,
): Express;
export function createApp(dependencies: AppDependencies): Express;
export function createApp(
  configOrDependencies: AppConfig | AppDependencies,
  maybeRouter?: ExpressRouter,
): Express {
  const dependencies = resolveDependencies(configOrDependencies, maybeRouter);
  const app = express();

  app.disable("x-powered-by");
  app.locals.config = dependencies.config;

  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get(HEALTH_PATH, (_request: Request, response: Response) => {
    response.status(200).json({
      status: "ok",
      service: "products-api",
      timestamp: new Date().toISOString(),
    });
  });

  if (dependencies.productsRouter !== undefined) {
    app.use(PRODUCTS_BASE_PATH, dependencies.productsRouter);
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export default createApp;

function resolveDependencies(
  configOrDependencies: AppConfig | AppDependencies,
  maybeRouter: ExpressRouter | undefined,
): AppDependencies {
  if (isAppDependencies(configOrDependencies)) {
    return {
      config: configOrDependencies.config,
      productsRouter: configOrDependencies.productsRouter ?? maybeRouter,
    };
  }

  return {
    config: configOrDependencies,
    productsRouter: maybeRouter,
  };
}

function isAppDependencies(
  value: AppConfig | AppDependencies,
): value is AppDependencies {
  return (
    typeof value === "object" &&
    value !== null &&
    "config" in value &&
    typeof (value as AppDependencies).config === "object" &&
    (value as AppDependencies).config !== null
  );
}

/**
 * Respuesta uniforme para rutas inexistentes. Se usa JSON en lugar de la
 * página HTML por defecto de Express para no filtrar detalles del servidor.
 */
function notFoundHandler(request: Request, response: Response): void {
  response.status(404).json({
    code: "ROUTE_NOT_FOUND",
    message: `No existe la ruta ${request.method} ${request.originalUrl}.`,
  });
}

/**
 * Cierre seguro de errores HTTP: el JSON malformado y los cuerpos demasiado
 * grandes se traducen a respuestas controladas, y cualquier otro fallo queda
 * registrado del lado del servidor sin exponer stack traces al cliente.
 */
function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (isMalformedJsonError(error)) {
    response.status(400).json({
      code: "INVALID_JSON",
      message: "El cuerpo de la petición no es un JSON válido.",
    });
    return;
  }

  if (isPayloadTooLargeError(error)) {
    response.status(413).json({
      code: "PAYLOAD_TOO_LARGE",
      message: `El cuerpo de la petición supera el límite de ${JSON_BODY_LIMIT}.`,
    });
    return;
  }

  console.error("[http] Unhandled request error", error);
  response.status(500).json({
    code: "INTERNAL_ERROR",
    message: "Ocurrió un error inesperado al procesar la petición.",
  });
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const candidate = error as SyntaxError & {
    status?: number;
    type?: string;
    body?: unknown;
  };

  return (
    candidate.status === 400 &&
    (candidate.type === "entity.parse.failed" || candidate.body !== undefined)
  );
}

function isPayloadTooLargeError(error: unknown): boolean {
  const candidate = error as { status?: number; type?: string } | null;
  return (
    typeof candidate === "object" &&
    candidate !== null &&
    candidate.status === 413 &&
    candidate.type === "entity.too.large"
  );
}

// === ARCHIVO: src/infrastructure/id/system-id-generator.ts ===
import { randomUUID } from "node:crypto";

import { IdGenerator } from "../../application/ports/id-generator";

/**
 * Adaptador de salida que genera identificadores con la fuente
 * criptográficamente segura del runtime de Node.js.
 *
 * No mantiene estado ni depende de servicios externos: cada invocación
 * produce un UUID versión 4 en formato canónico. Al vivir en infraestructura,
 * el dominio y los casos de uso permanecen ajenos a la estrategia concreta de
 * generación de identidad y pueden sustituirla por otra implementación del
 * puerto sin modificar su lógica.
 */
export class SystemIdGenerator implements IdGenerator {
  /** Genera un identificador nuevo y único para un agregado del catálogo. */
  nextId(): string;
  nextId(): Promise<string>;
  nextId(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias semántico para consumidores que nombran la operación como acción de generación. */
  generateId(): string;
  generateId(): Promise<string>;
  generateId(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias semántico equivalente, útil al componer el adaptador en pruebas. */
  generate(): string;
  generate(): Promise<string>;
  generate(): string | Promise<string> {
    return this.createIdentifier();
  }

  /** Alias corto que conserva la misma garantía de unicidad y formato. */
  next(): string;
  next(): Promise<string>;
  next(): string | Promise<string> {
    return this.createIdentifier();
  }

  /**
   * Centraliza la llamada al runtime para que todas las variantes públicas
   * compartan exactamente la misma estrategia y no diverjan con el tiempo.
   */
  private createIdentifier(): string {
    return randomUUID();
  }
}

export default SystemIdGenerator;

// === ARCHIVO: src/main.ts ===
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

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `products` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "products" "id"

```
