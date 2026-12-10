# qa-automation-avl

![API Tests](https://github.com/lau52/qa-automation-avl/actions/workflows/api-tests.yml/badge.svg)

Prueba técnica de automatización QA (nivel junior) para AVL Mobility Solutions: pruebas de una API pública (DummyJSON) y de la app móvil SauceLabs My Demo App para Android.

## Estado del proyecto

| Capa | Estado |
|---|---|
| API (Playwright) | Completa: 5 pruebas automatizadas (TC-06 a TC-10), reporte HTML y CI en GitHub Actions |
| Móvil (Appium + WebdriverIO) | casos TC-01 a TC-05 diseñados en `TEST_CASES.md`, aún no automatizados |
| Kafka (reto opcional) | No incluido |

Las secciones marcadas como **PENDIENTE** se completarán cuando la suite móvil esté funcionando.

## Stack y justificación

| Capa | Herramienta | Por qué |
|---|---|---|
| Móvil | Appium + WebdriverIO (JavaScript) | Es muy usado en la industria, tiene mucha documentación y permite usar Page Objects. Elegí Appium sobre Maestro para una configuración más completa. |
| API | Playwright API Testing | Mismo lenguaje (JavaScript) para todo el repo, reporte HTML nativo y no necesita navegadores para probar APIs. |
| API pública | DummyJSON | Tiene GET, POST, login y errores 4xx documentados. |
| Contrato | Ajv (JSON Schema) | Valida campos y tipos de la respuesta. |
| CI | GitHub Actions | Ejecuta las pruebas de API en cada push. |

## Requisitos previos

**Para las pruebas de API** (lo único necesario hoy):
- Node.js 22 LTS (probado con v22.24.0) y npm 10
- Git

**Para las pruebas móviles (PENDIENTE):**
- JDK 17 (Temurin) y variable `JAVA_HOME` apuntando a la carpeta del JDK, sin `\bin` ni barra final
- Android SDK con `platform-tools` y `emulator`, y variable `ANDROID_HOME` (en mi equipo: `C:\Android\Sdk`)
- Appium y el driver UiAutomator2

## Instalación

```powershell
git clone https://github.com/lau52/qa-automation-avl.git
cd qa-automation-avl
npm ci
Copy-Item .env.example .env
```
En macOS/Linux, el último comando es `cp .env.example .env`.

### Variables de entorno

| Variable | Valor de ejemplo | Uso |
|---|---|---|
| `BASE_URL` | `https://dummyjson.com` | URL base de la API, sin `/` final |
| `API_USERNAME` | `emilys` | Usuario de prueba de DummyJSON |
| `API_PASSWORD` | `emilyspass` | Clave de prueba de DummyJSON |
| `MAX_RESPONSE_MS` | `1500` | Tiempo máximo de respuesta aceptado (ms) |

## Ejecutar las pruebas de API

```powershell
npm run test:api
```

Resultado esperado: `5 passed`. Para abrir el reporte HTML:

```powershell
npm run report
```

Se abre en `http://localhost:9323`. Detén el servidor con `Ctrl+C`.

![Reporte HTML de la API](docs/ReporteHTML-API-Prueba.png)

| Prueba | Qué valida |
|---|---|
| TC-06 | `GET /products/1`: status 200, `Content-Type` contiene `application/json`, campos `id`, `title`, `price` |
| TC-07 | `POST /products/add` con título dinámico: status 201 y el título enviado en la respuesta |
| TC-08 | `GET /products/999999`: status 404 y mensaje de error |
| TC-09 | `POST /auth/login` con clave incorrecta: status 400 y mensaje `Invalid credentials` |
| TC-10 | Contrato JSON Schema de `GET /products/1` y respuesta en menos de 1,5 s |

## Integración continua

El workflow `.github/workflows/api-tests.yml` ejecuta `npm ci` y `npm run test:api` en cada push y sube el reporte HTML como artefacto (pestaña **Actions**, sección *Artifacts*). Las variables se definen en el propio workflow porque `.env` no existe en GitHub.

## Pruebas móviles (PENDIENTE)

**App bajo prueba:** SauceLabs My Demo App para Android, release 2.3.0, archivo `mda-2.3.0-27.apk` (paquete `com.saucelabs.mydemoapp.android`). El archivo `mda-androidTest-2.3.0-27.apk` es de pruebas internas del proyecto original y no se usa.

El `.apk` no se versiona (`*.apk` está en `.gitignore`). Se descarga de:
`https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk`

**Entorno:** emulador Android creado con Android Studio (API 33/34, imagen "Google APIs", sin Play Store). Alternativa permitida por el instructivo: un celular Android físico por USB con Depuración USB activada y comprobación con `adb devices`.

**Diseño previsto:**
- Page Object Model: una pantalla por archivo en `mobile-tests/page-objects`
- Datos de prueba en JSON dentro de `mobile-tests/test-data`
- Selectores por `accessibilityId` o `resource-id`, sin XPath absolutos
- Esperas explícitas (`waitForDisplayed`), sin pausas fijas
- Cada prueba independiente de las demás


## Estructura del repositorio

```
qa-automation-avl/
├── .github/workflows/api-tests.yml   # CI de la API
├── api-tests/
│   ├── config/env.js                 # Carga y valida variables de entorno
│   ├── schemas/product.schema.json   # JSON Schema del producto
│   └── specs/                        # products, auth y contract
├── docs/ 
├── mobile-tests/                     # Suite móvil (en progreso)
│   ├── page-objects/
│   ├── test-data/
│   └── specs/
├── node_modules
├── playwright-report
├── test-results
├── env.                         
├── .env.example
├── .gitignore
├── package-lock.json
├── playwright.config.js
├── README.md
├── TEST_CASES.md                     # Casos de prueba y priorización
└──AI_USAGE.md                       # Bitácora de uso de IA
```

## Decisiones técnicas y hallazgos

- **`Content-Type` con "contiene":** la API devuelve `application/json; charset=utf-8`, así que una igualdad exacta fallaría.
- **El POST de DummyJSON no persiste datos:** la prueba solo valida la respuesta del POST; no consulta el producto creado.
- **TC-09 valida el mensaje exacto:** un JSON mal formado también devuelve 400, pero con otro mensaje. Sin validar el texto, el test pasaría por una causa equivocada.
- **Límite de peticiones:** DummyJSON limita a 100 peticiones. La suite es pequeña y se ejecuta con un solo worker.
- **Credenciales fuera del código:** la URL y los datos de acceso salen de variables de entorno.

## Limitaciones conocidas

- La suite móvil aún no está automatizada.
- Las pruebas dependen de una API pública externa; una caída o lentitud de la red puede afectar a TC-10 (tiempo de respuesta).

## Documentación adicional

- [`TEST_CASES.md`](TEST_CASES.md): 10 casos de prueba, prioridades y justificación
- [`AI_USAGE.md`](AI_USAGE.md): bitácora de uso de IA