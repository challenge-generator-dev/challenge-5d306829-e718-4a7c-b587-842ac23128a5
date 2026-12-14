# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal ligera (puertos y adaptadores) con dominio sin dependencias de Express ni DynamoDB, casos de uso en aplicación, adaptadores entrantes/salientes en infraestructura y composición manual en main.ts |
| Tiempo estimado | 12 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1190.0
- @aws-sdk/lib-dynamodb 3.1190.0
- @types/supertest 7.2.1
- express 4.22.3
- supertest 7.3.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 2 — Implementación de operaciones CRUD**: Operaciones CRUD implementadas y funcionales para productos en DynamoDB, con validaciones de precios y nombres.
- **Fase 3 — Pruebas unitarias con Jest**: API HTTP y mapeo de errores completados junto con la suite Jest que prueba todas las piezas del CRUD y sus casos de éxito y error.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/services/product-service.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamo-product-repository.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/errors/product-error-mapper.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product-controller.ts` — La pieza p7 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f2 — Implementación de operaciones CRUD | orquestación de casos de uso CRUD | `src/application/services/product-service.ts:ProductService` | Las cinco operaciones funcionan contra el puerto ProductRepository y devuelven productos o errores de dominio.; El adaptador DynamoDB implementa el puerto con comandos condicionados y mapeo entre items y Product, sin incorporar reglas de validación de negocio.; Una validación inválida impide llamar al repositorio; un producto inexistente produce ProductNotFoundError.; Un fallo del cliente DynamoDB se propaga como ProductRepositoryError con contexto de la operación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de operaciones CRUD | adaptación de persistencia DynamoDB y traducción de fallos | `src/infrastructure/persistence/dynamo-product-repository.ts:DynamoProductRepository` | Las cinco operaciones funcionan contra el puerto ProductRepository y devuelven productos o errores de dominio.; El adaptador DynamoDB implementa el puerto con comandos condicionados y mapeo entre items y Product, sin incorporar reglas de validación de negocio.; Una validación inválida impide llamar al repositorio; un producto inexistente produce ProductNotFoundError.; Un fallo del cliente DynamoDB se propaga como ProductRepositoryError con contexto de la operación. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | clasificación segura de errores de aplicación | `src/application/errors/product-error-mapper.ts:ProductErrorMapper` | La corrida de Jest termina sin fallos y ejercita casos de éxito y error para create, read, update y delete.; El controlador expone POST /products, GET /products, GET /products/:id, PUT /products/:id y DELETE /products/:id con respuestas 201, 200 y 204 según corresponda.; Los errores se presentan con code y message seguros: validación con 400, producto inexistente con 404 y fallo de repositorio con 503.; Ninguna prueba unitaria necesita red, credenciales AWS ni una instancia real de DynamoDB. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Pruebas unitarias con Jest | exposición REST y traducción de errores a HTTP | `src/infrastructure/http/product-controller.ts:ProductController` | La corrida de Jest termina sin fallos y ejercita casos de éxito y error para create, read, update y delete.; El controlador expone POST /products, GET /products, GET /products/:id, PUT /products/:id y DELETE /products/:id con respuestas 201, 200 y 204 según corresponda.; Los errores se presentan con code y message seguros: validación con 400, producto inexistente con 404 y fallo de repositorio con 503.; Ninguna prueba unitaria necesita red, credenciales AWS ni una instancia real de DynamoDB. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

Fases retiradas de este reto: f1 — owner-incomplete.

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (2)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/domain/errors/product-validation-error.ts` — `ProductValidationDetailsInput.map`
      Se invoca `map` sobre `ProductValidationDetailsInput`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/domain/errors/product-validation-error.ts` — `ProductValidationDetailsInput.some`
      Se invoca `some` sobre `ProductValidationDetailsInput`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (31)

- `package.json`
- `tsconfig.json`
- `src/domain/product.ts`
- `src/domain/product-draft.ts`
- `src/domain/product-changes.ts`
- `src/domain/errors/product-validation-error.ts`
- `src/domain/errors/product-not-found-error.ts`
- `src/domain/errors/product-repository-error.ts`
- `src/application/config/load-config.ts`
- `src/domain/services/product-rules.ts`
- `src/application/services/product-service.ts`
- `src/infrastructure/persistence/dynamo-product-repository.ts`
- `src/application/errors/product-error-mapper.ts`
- `src/infrastructure/http/product-controller.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/application/config/app-config.ts`
- `src/application/config/configuration-error.ts`
- `src/application/ports/product-validation-policy.ts`
- `src/application/ports/product-service-port.ts`
- `src/application/ports/product-repository.ts`
- `src/application/ports/id-generator.ts`
- `src/application/ports/product-error-presenter.ts`
- `src/application/errors/product-failure.ts`
- `src/infrastructure/http/express-router.ts`
- `src/infrastructure/http/create-app.ts`
- `src/infrastructure/id/system-id-generator.ts`
- `src/main.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain` (presente)
- `src/domain/errors` (presente)
- `src/domain/services` (presente)
- `src/application` (presente)
- `src/application/config` (presente)
- `src/application/errors` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/id` (presente)
- `src/infrastructure/persistence` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal ligera (puertos y adaptadores) con dominio sin dependencias de Express ni DynamoDB, casos de uso en aplicación, adaptadores entrantes/salientes en infraestructura y composición manual en main.ts**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-2)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
