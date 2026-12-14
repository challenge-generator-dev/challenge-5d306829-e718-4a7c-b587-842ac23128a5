# Implementación de CRUD de productos en DynamoDB con Express

El sistema de gestión de productos requiere la implementación de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre una base de datos DynamoDB, expuestas a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, stock y categoría. El sistema debe asegurar que los precios no sean negativos y que no haya nombres duplicados. Además, se deben implementar pruebas unitarias con Jest para asegurar la funcionalidad de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 12 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 2: Implementación de operaciones CRUD

**Objetivo:** Implementar las operaciones CRUD para productos en DynamoDB.

**Tiempo estimado:** 5 horas

**Instrucciones:**

- Implementa las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) para productos en DynamoDB.
- Asegura que los precios no sean negativos y que no haya nombres duplicados.
- Maneja adecuadamente los errores y casos borde del dominio.

**Entregable:** Operaciones CRUD implementadas y funcionales para productos en DynamoDB, con validaciones de precios y nombres.

<details>
<summary>Pistas de conocimiento</summary>

- Implementación de operaciones CRUD en una API REST.
- Validación de datos en el nivel de aplicación.
- Manejo de errores y casos borde en el dominio.

</details>

### Fase 3: Pruebas unitarias con Jest

**Objetivo:** Implementar pruebas unitarias para las operaciones CRUD con Jest.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa ProductErrorMapper y ProductController como código de producción conducido por pruebas; el controlador debe depender únicamente de puertos.
- Escribe pruebas Jest para loadConfig, ProductRules, createApp, ProductService y DynamoProductRepository, además de las nuevas piezas, usando dobles para ProductRepository y DynamoDBDocumentClient.
- No conviertas los archivos de prueba en piezas ni uses una tabla real: la evidencia es la corrida de Jest con casos de éxito, validación, inexistencia y fallo de infraestructura.

**Entregable:** API HTTP y mapeo de errores completados junto con la suite Jest que prueba todas las piezas del CRUD y sus casos de éxito y error.

<details>
<summary>Pistas de conocimiento</summary>

- Uso de Jest para escribir y ejecutar pruebas unitarias.
- Cobertura de casos de éxito y error en las pruebas.
- Ejecución y análisis de resultados de pruebas.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se implementan en una API REST con Express y DynamoDB?
- **paraQueSirve**: ¿Para qué sirven las validaciones de datos en las operaciones CRUD y cómo se implementan en el nivel de aplicación?
- **comoSeUsa**: ¿Cómo se utilizan Jest para escribir y ejecutar pruebas unitarias para las operaciones CRUD?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de operaciones CRUD en DynamoDB y cómo se justifican?

## Criterios de Evaluacion

- Configuración del entorno de desarrollo y creación de la estructura básica del proyecto con Express y DynamoDB.
- Implementación de las operaciones CRUD para productos en DynamoDB, con validaciones de precios y nombres.
- Implementación de pruebas unitarias para las operaciones CRUD con Jest, con cobertura de casos de éxito y error.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f2 — Implementación de operaciones CRUD | orquestación de casos de uso CRUD | `src/application/services/product-service.ts:ProductService` | Las cinco operaciones funcionan contra el puerto ProductRepository y devuelven productos o errores de dominio.; El adaptador DynamoDB implementa el puerto con comandos condicionados y mapeo entre items y Product, sin incorporar reglas de validación de negocio.; Una validación inválida impide llamar al repositorio; un producto inexistente produce ProductNotFoundError.; Un fallo del cliente DynamoDB se propaga como ProductRepositoryError con contexto de la operación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD | adaptación de persistencia DynamoDB y traducción de fallos | `src/infrastructure/persistence/dynamo-product-repository.ts:DynamoProductRepository` | Las cinco operaciones funcionan contra el puerto ProductRepository y devuelven productos o errores de dominio.; El adaptador DynamoDB implementa el puerto con comandos condicionados y mapeo entre items y Product, sin incorporar reglas de validación de negocio.; Una validación inválida impide llamar al repositorio; un producto inexistente produce ProductNotFoundError.; Un fallo del cliente DynamoDB se propaga como ProductRepositoryError con contexto de la operación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | clasificación segura de errores de aplicación | `src/application/errors/product-error-mapper.ts:ProductErrorMapper` | La corrida de Jest termina sin fallos y ejercita casos de éxito y error para create, read, update y delete.; El controlador expone POST /products, GET /products, GET /products/:id, PUT /products/:id y DELETE /products/:id con respuestas 201, 200 y 204 según corresponda.; Los errores se presentan con code y message seguros: validación con 400, producto inexistente con 404 y fallo de repositorio con 503.; Ninguna prueba unitaria necesita red, credenciales AWS ni una instancia real de DynamoDB. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Pruebas unitarias con Jest | exposición REST y traducción de errores a HTTP | `src/infrastructure/http/product-controller.ts:ProductController` | La corrida de Jest termina sin fallos y ejercita casos de éxito y error para create, read, update y delete.; El controlador expone POST /products, GET /products, GET /products/:id, PUT /products/:id y DELETE /products/:id con respuestas 201, 200 y 204 según corresponda.; Los errores se presentan con code y message seguros: validación con 400, producto inexistente con 404 y fallo de repositorio con 503.; Ninguna prueba unitaria necesita red, credenciales AWS ni una instancia real de DynamoDB. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

Fases retiradas de este reto: f1 — owner-incomplete.

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
