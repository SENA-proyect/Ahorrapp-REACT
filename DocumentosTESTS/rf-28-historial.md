# RF-28: Mis Movimientos e Historial de Actividad — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-28 · Mis Movimientos e Historial |
| **Alcance del documento** | Pruebas automatizadas del backend y frontend web |
| **Fecha de ejecución** | 2026-11-30 |
| **Resultado global** | **7 de 7 pruebas aprobadas** (1 backend + 6 frontend) |

---

## 1. Resumen

Se validó la capacidad del sistema para consultar el historial de acciones y mostrar el listado unificado de movimientos financieros del usuario mediante la interfaz web.

Las pruebas contemplan la consulta del historial desde el backend, el renderizado de las acciones registradas, el manejo de listas vacías y errores de la API, así como la visualización de los movimientos ordenados por fecha.

### 1.1. Resultados del Backend (Jest)

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar historial de acciones | `GET /api/historial` | 1 | 1 |
| **Total Backend** | | **1** | **1** |

### 1.2. Resultados del Frontend web (Vitest)

| Pantalla / elemento | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Panel de historial (`PanelHistorial`) | `src/tests/rf-28-historialFront.test.jsx` | 4 | 4 |
| Lista de movimientos (`MisMovimientos`) | `src/tests/rf-28-historialFront.test.jsx` | 2 | 2 |
| **Total Frontend** | | **6** | **6** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional (documento IEEE):**

> **RF-28: Mis Movimientos e Historial.** El sistema deberá permitir consultar un listado unificado de movimientos y, a los administradores, consultar el historial de acciones del sistema.
>
> **Precondiciones:** Sesión iniciada. Para el historial, rol de admin o superuser.

### 2.1. Código bajo prueba

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/HistorialController.js` | Función `getHistorial`. |
| `Backend/src/routes/Historialroutes.js` | Ruta `GET /`. |
| `Frontend/src/pages/PanelHistorial.jsx` | Renderizado del historial de acciones. |
| `Frontend/src/components/Mismovimientos.jsx` | Listado unificado de movimientos financieros. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Framework Backend | Jest (`^29.7.0`) |
| Framework Frontend | Vitest (`^5.1.0`) |
| Pruebas HTTP | Supertest (`^7.3.2`) |
| Archivo de pruebas Backend | `test/backend/rf28/historial.test.js` |
| Archivo de pruebas Frontend | `src/tests/rf-28-historialFront.test.jsx` |
| Comando Backend | `npx jest rf-28` |
| Comando Frontend | `npm test -- src/tests/rf-28-historialFront.test.jsx` |

### 3.2. Estrategia Backend

Las pruebas montan la aplicación Express y simulan (`mocks`) las consultas a la base de datos para aislar el comportamiento del controlador.

Se utiliza un token JWT firmado con el `JWT_SECRET` de prueba para validar el middleware de autenticación y realizar la solicitud al endpoint correspondiente.

El objetivo es comprobar que la ruta `GET /api/historial` responda correctamente y devuelva la lista de acciones registradas.

### 3.3. Estrategia Frontend

Se utiliza `vi.mock('../services/api')` para simular las respuestas de la API y comprobar el comportamiento de los componentes sin depender de una conexión real con el backend.

También se simula el modal `InfoActividad` para evitar dependencias externas durante la ejecución de las pruebas.

Se emplea `waitFor` para esperar la carga de los datos y verificar el renderizado del historial y de los movimientos financieros.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Historial de acciones

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-HIS-01 | Consultar historial con token válido. | Código HTTP 200; devuelve la lista de acciones correspondientes. | ✅ Aprobado |

### 4.2. Frontend: Panel de historial

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-HIS-02 | Renderizar el componente `PanelHistorial`. | Muestra las acciones obtenidas de la API. | ✅ Aprobado |
| CP-HIS-04 | Manejar una lista de historial vacía. | Informa que no existen registros disponibles. | ✅ Aprobado |
| CP-HIS-05 | Manejar errores de la API. | Muestra un mensaje de error cuando falla la consulta. | ✅ Aprobado |
| CP-HIS-06 | Abrir y cerrar el modal de información. | Permite mostrar y cerrar el modal de información de la actividad. | ✅ Aprobado |

### 4.3. Frontend: Mis movimientos

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-HIS-03 | Renderizar el componente `MisMovimientos`. | Muestra los movimientos del usuario ordenados por fecha, del más reciente al más antiguo. | ✅ Aprobado |
| CP-HIS-07 | Manejar una lista de movimientos vacía. | Informa que no existen movimientos registrados. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se presentaron los siguientes inconvenientes técnicos:

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|:---:|
| ERR-HIS-01 | 2026-11-30 | Se encontraron múltiples elementos al buscar botones en el DOM. | El DOM renderizaba componentes ocultos que generaban coincidencias en las consultas. | Se utilizaron `querySelectorAll` y búsquedas más específicas para identificar los elementos correspondientes. | Resuelto |
| ERR-HIS-02 | 2026-11-30 | Error `document is not defined` durante la ejecución de Vitest. | El entorno de pruebas no estaba configurado para simular un navegador. | Se configuró el entorno `jsdom` mediante `@vitest-environment jsdom`. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente tabla relaciona los elementos del RF-28 con los casos de prueba ejecutados.

| Elemento del RF-28 | Casos de prueba asociados | Cobertura |
|---|---|---|
| Consultar el historial de acciones del sistema. | CP-HIS-01, CP-HIS-02 | Verificado |
| Mostrar el listado unificado de movimientos del usuario. | CP-HIS-03 | Verificado |
| Manejar una lista de historial vacía. | CP-HIS-04 | Verificado |
| Manejar errores de consulta del historial. | CP-HIS-05 | Verificado |
| Consultar información adicional de una actividad. | CP-HIS-06 | Verificado mediante modal simulado |
| Manejar una lista de movimientos vacía. | CP-HIS-07 | Verificado |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)

Se ejecutó la prueba correspondiente a la consulta del historial de acciones mediante el controlador del backend.

**Resultado de la ejecución:**

```text
PASS  tests/rf-28-historial.test.js
  RF-28: Mis Movimientos e Historial
    √ Debería obtener el historial de acciones propio (19 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.879 s, estimated 1 s
Ran all test suites matching /rf-28/i.
```

**Análisis del resultado:**

La prueba finalizó satisfactoriamente. Se comprobó que el backend pudiera obtener el historial de acciones mediante una solicitud autenticada.

### 7.2. Frontend (Vitest)

Se ejecutaron pruebas sobre los componentes `PanelHistorial` y `MisMovimientos`.

**Resultado de la ejecución:**

```text
✓ src/tests/rf-28-historialFront.test.jsx (6 tests) 234ms
  ✓ Historial: PanelHistorial (Frontend) (4)
    ✓ debe mostrar las acciones registradas 94ms
    ✓ debe avisar cuando no hay historial 15ms
    ✓ debe mostrar un error si la API falla 15ms
    ✓ debe abrir y cerrar el modal de información 74ms
  ✓ Historial: MisMovimientos (Frontend) (2)
    ✓ debe mostrar los movimientos del usuario, el más reciente primero 23ms
    ✓ debe avisar cuando no hay movimientos 12ms

Test Files  1 passed (1)
     Tests  6 passed (6)
  Start at  23:58:25
  Duration  1.90s (environment 69%, tests 14%, setup 12%, import 3%, transform 2%, worker 1%)
```

**Análisis del resultado:**

Las seis pruebas del frontend finalizaron correctamente:

- Se verificó la visualización de las acciones registradas.
- Se comprobó el comportamiento cuando no existen registros.
- Se validó el manejo de errores de la API.
- Se verificó la apertura y el cierre del modal de información.
- Se comprobó la visualización de movimientos ordenados por fecha.
- Se validó el mensaje mostrado cuando no existen movimientos.

### 7.3. Resumen de evidencias

| Framework | Pruebas ejecutadas | Pruebas aprobadas | Resultado |
|---|:---:|:---:|:---:|
| Jest (Backend) | 1 | 1 | ✅ Aprobado |
| Vitest (Frontend) | 6 | 6 | ✅ Aprobado |
| **Total** | **7** | **7** | **100 %** |

---

## 8. Observaciones y limitaciones

Durante la ejecución de las pruebas automatizadas se identificaron las siguientes observaciones y limitaciones:

- **Frontend:** El componente `Mismovimientos` se probó utilizando un mock de `api.getMovimientos`. Se verificó que los movimientos se mostraran ordenados por fecha, desde el más reciente hasta el más antiguo. Sin embargo, no se probó la paginación, en caso de que esta funcionalidad esté implementada.

- **Historial:** El modal `InfoActividad` se simuló (`mock`) durante las pruebas para evitar dependencias externas. Por esta razón, se verificó la interacción de apertura y cierre, pero no el funcionamiento interno completo del componente original.

- **Base de datos simulada:** Las pruebas del backend utilizan mocks de `pool.query`, por lo que no se valida la ejecución de las consultas contra una instancia real de PostgreSQL en Supabase ni la persistencia real de los registros.

- **Alcance:** Las pruebas cubren la consulta y visualización de los datos, pero no validan la lógica de negocio interna relacionada con el registro de las acciones en la base de datos. Por ejemplo, no se comprueba el proceso que registra automáticamente una acción cuando un administrador realiza una operación dentro del sistema.

- **Control de acceso:** Aunque se utiliza un token JWT para validar el middleware, la evidencia proporcionada no incluye casos específicos que comprueben el rechazo de usuarios con roles no autorizados para consultar el historial administrativo.

---

## 9. Conclusión

Las pruebas automatizadas realizadas para el requerimiento funcional RF-28 permitieron verificar satisfactoriamente la consulta del historial de acciones desde el backend y la visualización de la información desde el frontend web.

Se obtuvo un resultado de **7 pruebas aprobadas de un total de 7**, distribuidas entre una prueba backend mediante Jest y seis pruebas frontend mediante Vitest.

Los resultados permitieron comprobar la visualización de registros, el manejo de listas vacías, la respuesta ante errores de la API, la interacción con el modal de información y el orden cronológico de los movimientos financieros.

No obstante, se identificaron limitaciones relacionadas con la simulación de la base de datos, el funcionamiento interno del modal, la paginación y la lógica de registro de acciones.

Por lo anterior, se considera que los componentes evaluados presentan resultados satisfactorios dentro del alcance de las pruebas ejecutadas. Para comprobar integralmente el cumplimiento del RF-28, se recomienda complementar la cobertura con pruebas de persistencia real, registro automático de acciones y control de acceso según los roles establecidos.