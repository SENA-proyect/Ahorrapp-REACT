# RF-13: Notificaciones y Recordatorios — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-13 · Notificaciones y Recordatorios |
| **Alcance del documento** | Pruebas automatizadas del backend (Node.js + Express) y del frontend web (React). |
| **Fecha de ejecución** | 2026-11-30 (Backend) · 2026-11-30 (Frontend) |
| **Resultado global** | **4 de 4 pruebas aprobadas** (2 Backend + 2 Frontend). |

---

## 1. Resumen

Se verificó el funcionamiento del sistema de notificaciones mediante pruebas automatizadas en el backend y el frontend. Se evaluó la obtención del contador de notificaciones no leídas, el marcado de notificaciones como leídas y la visualización del historial de notificaciones.

**Resultados del Backend (Jest)**

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar contador de notificaciones no leídas | `GET /api/notificaciones/no-leidas/count` | 1 | 1 |
| Marcar todas las notificaciones como leídas | `PATCH /api/notificaciones/leer-todas` | 1 | 1 |
| **Total Backend** | | **2** | **2** |

**Resultados del Frontend web (Vitest)**

Se ejecutaron dos pruebas automatizadas sobre el historial de notificaciones, verificando la visualización de los mensajes y la interacción con la funcionalidad de marcado individual como leído.

| Pantalla / Elemento | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Historial de notificaciones | `src/tests/rf-13-notifiacionesFront.test.jsx` | 2 | 2 |
| **Total Frontend** | | **2** | **2** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional (documento IEEE, sin modificaciones):**

> **RF-13: Notificaciones.** El sistema deberá generar y mostrar notificaciones (sistema, recordatorio, sugerencia, alerta) basadas en eventos financieros y permitir al usuario gestionarlas (leer, archivar, eliminar).
>
> **Precondiciones:** El usuario ha iniciado sesión. Existe información financiera que genere eventos notificables.

### 2.1. Código bajo prueba (Backend)

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/Notificacionescontroller.js` | Funciones `getNoLeidasCount` y `marcarTodasLeidas`. |
| `Backend/src/routes/NotificacionesRoutes.js` | Rutas correspondientes a las operaciones de notificaciones. |

### 2.2. Código bajo prueba (Frontend)

| Archivo | Elementos evaluados |
|---|---|
| `Frontend/src/components/Historialnotificaciones.jsx` | Renderizado del listado de notificaciones y botones de acción. |
| `Frontend/src/context/NotificacionesContext.jsx` | Gestión del estado y actualización de las notificaciones. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Frameworks de pruebas | Jest (`^29.7.0`) y Vitest (`^5.1.0`). |
| Pruebas HTTP | Supertest. |
| Archivo de pruebas (Backend) | `test/backend/rf13/notificaciones.test.js` |
| Archivo de pruebas (Frontend) | `src/tests/rf-13-notifiacionesFront.test.jsx` |
| Configuración Backend | `Backend/jest.config.js` |
| Configuración Frontend | `Frontend/vite.config.js` |
| Comando Backend | `npx jest rf-13` |
| Comando Frontend | `npm test -- src/tests/rf-13-notifiacionesFront.test.jsx` |

### 3.2. Estrategia Backend

Las pruebas montan la aplicación Express y utilizan simulaciones (*mocks*) de las consultas a la base de datos mediante `pool.query`, evitando realizar conexiones reales con Supabase durante la ejecución.

Se utiliza un token JWT simulado para realizar las solicitudes a los endpoints protegidos y comprobar el funcionamiento del middleware de autenticación.

La estrategia permite verificar las respuestas HTTP de los endpoints relacionados con la consulta del contador de notificaciones no leídas y el marcado masivo de notificaciones como leídas.

### 3.3. Estrategia Frontend

Las pruebas del frontend utilizan `vi.mock('../services/api')` para simular las respuestas de la API y aislar el comportamiento del componente.

También se simulan los contextos `Toast` y `Notificaciones` para evitar dependencias externas durante la ejecución de las pruebas.

Se utiliza `fireEvent` de React Testing Library para simular las interacciones del usuario, incluyendo los clics sobre los botones de acción del historial de notificaciones.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Endpoints de notificaciones

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-NOT-01 | Obtener el contador de notificaciones no leídas. | Código HTTP 200; devuelve el objeto `{ count: 3 }`. | ✅ Aprobado |
| CP-NOT-02 | Marcar todas las notificaciones como leídas. | Código HTTP 200; confirma la actualización de las notificaciones. | ✅ Aprobado |

### 4.2. Frontend: Historial de notificaciones

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-NOT-03 | Renderizar el historial de notificaciones. | Muestra en pantalla los mensajes obtenidos de la API. | ✅ Aprobado |
| CP-NOT-04 | Marcar una notificación como leída individualmente. | Ejecuta `marcarNotificacionLeida` con el identificador correspondiente. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se presentaron los siguientes inconvenientes técnicos:

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|:---:|
| ERR-NOT-01 | 2026-11-30 | Error `document is not defined` durante la ejecución de Vitest. | El entorno de pruebas no tenía configurado un entorno que simulara las funcionalidades del navegador. | Se configuró `@vitest-environment jsdom` en la cabecera del archivo de pruebas. | Resuelto |
| ERR-NOT-02 | 2026-11-30 | Error `Invalid Chai property: toBeInTheDocument`. | La librería `jest-dom` no estaba cargada correctamente en el entorno de Vitest. | Se agregó la importación `import '@testing-library/jest-dom/vitest'` para habilitar los matchers de Testing Library. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente tabla relaciona los elementos establecidos en el requerimiento funcional RF-13 con los casos de prueba implementados para verificar su funcionamiento.

| Elemento del RF-13 | Casos de prueba asociados |
|---|---|
| Obtener el contador de notificaciones no leídas. | CP-NOT-01 |
| Marcar notificaciones como leídas. | CP-NOT-02, CP-NOT-04 |
| Visualizar el listado de notificaciones. | CP-NOT-03 |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)

**Resultado de la ejecución:**

```text
PASS  test/backend/rf13/notificaciones.test.js

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        1.5s
```

**Análisis del resultado:**

Las dos pruebas del backend finalizaron satisfactoriamente:

- **CP-NOT-01:** Se verificó que el endpoint devuelve correctamente el contador de notificaciones no leídas.
- **CP-NOT-02:** Se comprobó que el endpoint permite marcar todas las notificaciones como leídas y devuelve una respuesta satisfactoria.

### 7.2. Frontend (Vitest)

**Resultado de la ejecución:**

```text
✓ src/tests/rf-13-notifiacionesFront.test.jsx (2 tests) 163ms
  ✓ RF-13: Notificaciones (Frontend) (2)
    ✓ debe mostrar las notificaciones obtenidas de la API (24 ms)
    ✓ debe llamar a la API al hacer clic en marcar como leída (12 ms)

Test Files  1 passed (1)
     Tests  2 passed (2)
  Start at  23:40:00
  Duration  466ms
```

**Análisis del resultado:**

Las dos pruebas automatizadas del frontend finalizaron satisfactoriamente:

- **CP-NOT-03:** Se comprobó que el componente muestra correctamente las notificaciones obtenidas mediante la API.
- **CP-NOT-04:** Se verificó que, al hacer clic en la opción de marcar como leída, se ejecuta la función `marcarNotificacionLeida` con el identificador correspondiente.

El resultado confirma que los dos casos de prueba del frontend fueron aprobados, sin registrar fallos durante su ejecución.

---

## 8. Observaciones y limitaciones

Durante la ejecución de las pruebas automatizadas se identificaron las siguientes observaciones y limitaciones relacionadas con el alcance y el entorno de pruebas:

- **Notificaciones Push:** Las pruebas verifican el funcionamiento de las operaciones de consulta y actualización de notificaciones, así como su visualización en el frontend. Sin embargo, no comprueban el envío real de notificaciones push mediante Firebase Cloud Messaging (FCM).

- **Contexto de notificaciones:** Se simuló el `NotificacionesContext` en el frontend para aislar el componente y evitar dependencias adicionales durante la ejecución de las pruebas. Por esta razón, no se valida integralmente el comportamiento del contexto real en conjunto con el resto de la aplicación.

- **Base de datos simulada:** Las pruebas del backend utilizan simulaciones de las consultas mediante `pool.query`, por lo que no se comprueba la persistencia real de los cambios en Supabase.

- **Alcance de las pruebas:** Los casos implementados cubren la consulta del contador de notificaciones no leídas, el marcado individual y el marcado masivo como leídas, además de la visualización del historial. No se incluyen pruebas para las funcionalidades de archivar y eliminar notificaciones.

- **Generación automática:** Las pruebas actuales no verifican integralmente la generación automática de notificaciones a partir de eventos financieros ni el comportamiento de los recordatorios programados.

---

## 9. Conclusión

Con base en los resultados obtenidos, se considera que el requerimiento funcional RF-13 cuenta con una verificación satisfactoria dentro del alcance definido para las pruebas automatizadas.

Se ejecutaron cuatro casos de prueba, distribuidos entre el backend y el frontend, obteniendo un resultado de **4 pruebas aprobadas de 4 ejecutadas**.

Las pruebas permitieron comprobar la consulta del contador de notificaciones no leídas, el marcado individual y masivo de notificaciones como leídas y la visualización del historial desde la interfaz web.

No obstante, las limitaciones identificadas evidencian la necesidad de complementar las pruebas con verificaciones de persistencia sobre una base de datos real, el envío de notificaciones push mediante Firebase Cloud Messaging y las funcionalidades de archivado, eliminación y generación automática de recordatorios.

En consecuencia, los componentes evaluados presentan resultados satisfactorios para los escenarios cubiertos, aunque se requieren pruebas adicionales para validar integralmente todas las funcionalidades contempladas en el requerimiento RF-13.