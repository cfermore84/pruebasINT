# Pruebas de Integración con Cypress

Este directorio contiene las pruebas de integración E2E (End-to-End) para el frontend de Photo&Film4You utilizando Cypress.

## Estructura de Archivos

```
cypress/
├── e2e/                          # Pruebas E2E
│   ├── catalog.cy.ts            # Pruebas de la página de catálogo
│   ├── product-create.cy.ts     # Pruebas de creación de productos
│   ├── navigation.cy.ts         # Pruebas de navegación entre páginas
│   └── error-handling.cy.ts     # Pruebas de manejo de errores
├── fixtures/                     # Datos de prueba
│   ├── categories.json          # Categorías de ejemplo
│   └── product.json             # Producto de ejemplo
├── support/                      # Archivos de soporte
│   ├── commands.ts              # Comandos personalizados de Cypress
│   ├── component.ts             # Soporte para pruebas de componentes
│   └── e2e.ts                   # Configuración global E2E
├── screenshots/                  # Capturas de pantalla de fallos
└── videos/                       # Videos de ejecución de pruebas
```

## Comandos Disponibles

### Ejecutar Cypress en modo interactivo
```bash
npm run cypress
```
Abre la interfaz gráfica de Cypress donde puedes seleccionar y ejecutar pruebas individualmente.

### Ejecutar Cypress en modo headless
```bash
npm run cypress:headless
```
Ejecuta todas las pruebas en modo headless (sin interfaz gráfica).

### Ejecutar E2E con servidor de desarrollo
```bash
npm run e2e
```
Inicia el servidor de desarrollo automáticamente y abre Cypress.

### Ejecutar E2E en modo headless con servidor
```bash
npm run e2e:headless
```
Inicia el servidor de desarrollo y ejecuta todas las pruebas en modo headless.

## Cobertura de Pruebas

### 1. Pruebas de Catálogo (`catalog.cy.ts`)
- ✅ Renderizado correcto de la página
- ✅ Visualización de elementos del catálogo
- ✅ Navegación al formulario de creación de productos
- ✅ Estilos y componentes UI

### 2. Pruebas de Creación de Productos (`product-create.cy.ts`)
- ✅ Carga de la página y elementos UI
- ✅ Carga de categorías desde la API
- ✅ Validaciones de campos obligatorios
- ✅ Validaciones de longitud (nombre, descripción, marca, modelo)
- ✅ Validaciones de caracteres no permitidos
- ✅ Validaciones de precio (negativo, cero, máximo, decimales)
- ✅ Funcionalidad de categorías y subcategorías
- ✅ Envío exitoso del formulario
- ✅ Manejo de errores de API
- ✅ Estilos de campos con errores

### 3. Pruebas de Navegación (`navigation.cy.ts`)
- ✅ Navegación a la página de catálogo
- ✅ Navegación a la página de creación de productos
- ✅ Flujos de navegación completos
- ✅ Navegación con botones del navegador (atrás/adelante)
- ✅ Acceso directo a URLs
- ✅ Persistencia de rutas tras recargar
- ✅ Limpieza de estado al navegar

### 4. Pruebas de Manejo de Errores (`error-handling.cy.ts`)
- ✅ Página de error 404 (página no encontrada)
- ✅ Página de error 403 (acceso denegado)
- ✅ Página de error 500 (error del servidor)
- ✅ Error de red (network error)
- ✅ Manejo de errores de API
- ✅ Navegación desde páginas de error
- ✅ Mensajes y sugerencias personalizadas

## Comandos Personalizados

### `cy.interceptOrchestrator()`
Intercepta las llamadas a la API del orchestrator y proporciona respuestas mock.

**Uso:**
```typescript
beforeEach(() => {
  cy.interceptOrchestrator()
  cy.visit('/admin/products/new')
})
```

**Endpoints interceptados:**
- `GET /api/categories` - Devuelve categorías de ejemplo
- `POST /api/products/` - Simula creación exitosa de producto

## Configuración

La configuración de Cypress se encuentra en `cypress.config.ts` en la raíz del proyecto:

- **Base URL:** `http://localhost:5173`
- **Viewport:** 1280x720
- **Videos:** Deshabilitados por defecto
- **Screenshots:** Solo en fallos

## Fixtures (Datos de Prueba)

### Categories (`fixtures/categories.json`)
Contiene categorías y subcategorías de ejemplo:
- Càmeres (Reflex, Mirrorless, Compactes)
- Objectius (Gran angular, Telefoto, Macro)
- Il·luminació (Flaixos, LED)

### Product (`fixtures/product.json`)
Producto de ejemplo con todos los campos válidos.

## Buenas Prácticas

1. **Intercepta las APIs:** Usa `cy.interceptOrchestrator()` para evitar dependencias del backend
2. **Usa selectores semánticos:** Prefiere `cy.contains()` sobre selectores CSS cuando sea posible
3. **Verifica estados:** Siempre verifica que los elementos estén visibles antes de interactuar
4. **Limpia el estado:** Usa `beforeEach()` para resetear el estado entre pruebas
5. **Nombres descriptivos:** Usa descripciones claras en `describe()` e `it()`

## Ejecutar Pruebas Específicas

Para ejecutar un archivo de pruebas específico:
```bash
npx cypress run --spec "cypress/e2e/catalog.cy.ts"
```

Para ejecutar pruebas que coincidan con un patrón:
```bash
npx cypress run --spec "cypress/e2e/**/product-*.cy.ts"
```

## Depuración

### Ver resultados en la consola
Usa `cy.log()` para imprimir mensajes en el log de Cypress:
```typescript
cy.log('Verificando formulario...')
```

### Pausar ejecución
Usa `cy.pause()` para pausar la ejecución y inspeccionar:
```typescript
cy.get('#name').type('Test')
cy.pause()  // La prueba se pausará aquí
```

### Debug en modo interactivo
Usa `cy.debug()` para abrir las DevTools del navegador:
```typescript
cy.get('#name').debug()
```

## Integración Continua

Para ejecutar las pruebas en CI/CD:
```bash
npm run e2e:headless
```

Esto iniciará el servidor de desarrollo, ejecutará todas las pruebas y cerrará el servidor automáticamente.

## Resolución de Problemas

### El binario de Cypress no está instalado
Si ves un error sobre el binario de Cypress, instálalo manualmente:
```bash
npx cypress install
```

### Puerto 5173 ya en uso
Asegúrate de que no hay otro servidor corriendo en el puerto 5173, o cambia el puerto en `vite.config.ts` y `cypress.config.ts`.

### Las pruebas fallan en CI
Asegúrate de tener instaladas las dependencias del sistema necesarias para Cypress:
```bash
# Ubuntu/Debian
apt-get install libgtk2.0-0 libgtk-3-0 libgbm-dev libnotify-dev libgconf-2-4 libnss3 libxss1 libasound2 libxtst6 xauth xvfb
```

## Recursos

- [Documentación de Cypress](https://docs.cypress.io)
- [Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Cypress Vue Plugin](https://github.com/cypress-io/cypress/tree/master/npm/vue)
