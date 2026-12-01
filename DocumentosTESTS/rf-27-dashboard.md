# RF-27: Panel de Control (Dashboard) — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-27 · Panel de Control Financiero |
| **Alcance del documento** | Pruebas automatizadas del backend y frontend web |
| **Fecha de ejecución** | 2026-11-30 |
| **Resultado global** | **2 de 2 pruebas aprobadas** (1 backend + 1 frontend) |

---

## 1. Resumen

Se verificó la capacidad del backend para consultar y devolver los totales financieros del usuario, así como la capacidad del frontend para representar estos datos en la interfaz del Dashboard.

Las pruebas contemplan la consulta del resumen financiero mediante el backend y la visualización de los montos obtenidos desde la API en el frontend web.

### 1.1. Resultados del Backend (Jest)

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar resumen financiero | `GET /api/dashboard/resumen` | 1 | 1 |
| **Total Backend** | | **1** | **1** |

### 1.2. Resultados del Frontend web (Vitest)

| Pantalla / elemento | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Renderizado de totales financieros | `src/tests/rf-27-dashboardFront.test.jsx` | 1 | 1 |
| **Total Frontend** | | **1** | **1** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional:**

> **RF-27: Panel de Control.** El sistema deberá mostrar en la versión web un panel con el resumen financiero, la comparación entre lo presupuestado y lo ejecutado por módulo y el flujo de dinero por semana.
>
> **Precondiciones:** El usuario ha iniciado sesión.

### 2.1. Código bajo prueba

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/DashboardController.js` | Funciones `getResumen` y `getPresupuestoVsEjecutado`. |
| `Frontend/src/pages/Dashboard.jsx` | Componente visual del Dashboard y llamadas a los servicios de la API. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Framework Backend | Jest |
| Framework Frontend | Vitest |
| Simulación de base de datos | Mocks de consultas |
| Autenticación | Token JWT simulado |
| Simulación de API frontend | `vi.mock` |
| Herramientas de interfaz | Testing Library |

### 3.2. Estrategia Backend

Se simuló la conexión a la base de datos y se utilizó un token JWT de prueba para realizar la consulta de los datos financieros del período.

El objetivo fue comprobar que el endpoint `GET /api/dashboard/resumen` respondiera correctamente y devolviera los totales financieros esperados, correspondientes a ingresos, gastos y ahorros.

### 3.3. Estrategia Frontend

Se utilizaron simulaciones mediante `vi.mock` para aislar las llamadas a los siguientes servicios:

- `getDashboardData`
- `getPresupuestoVsEjecutado`
- `getFlujoPorSemana`

También se empleó `waitFor` para esperar la carga de los datos y comprobar que los montos financieros se mostraran correctamente en la interfaz.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Consulta del resumen financiero

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-DASH-01 | Consultar el resumen financiero del Dashboard. | Código HTTP 200; devuelve los totales correspondientes a ingresos, gastos y ahorros. | ✅ Aprobado |

### 4.2. Frontend: Renderizado de los totales

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-DASH-02 | Renderizar los totales financieros en la interfaz. | Muestra los montos obtenidos y formateados correctamente, por ejemplo, `$1.000` y `$500`. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se identificaron los siguientes inconvenientes técnicos:

| ID | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|:---:|
| ERR-DASH-01 | El componente no renderizaba correctamente los gráficos durante las pruebas. | Recharts requiere dimensiones del contenedor que el entorno `jsdom` no proporciona de manera predeterminada. | Se simuló el componente `ResponsiveContainer` o se limitaron las verificaciones a los textos de los totales financieros. | Resuelto |
| ERR-DASH-02 | Error de CORS al consultar el backend desde producción. | La IP de AWS no se encontraba autorizada en la configuración CORS del backend. | Se agregó la IP correspondiente al arreglo de orígenes permitidos en `app.js`. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente tabla relaciona los elementos del requerimiento RF-27 con los casos de prueba ejecutados.

| Elemento del RF-27 | Casos de prueba asociados | Cobertura |
|---|---|---|
| Mostrar el resumen financiero. | CP-DASH-01, CP-DASH-02 | Verificado |
| Consultar los totales financieros del período. | CP-DASH-01 | Verificado |
| Mostrar la comparación entre lo presupuestado y lo ejecutado por módulo. | No se proporcionó un caso de prueba específico. | Sin evidencia |
| Mostrar el flujo de dinero por semana. | No se proporcionó un caso de prueba específico. | Sin evidencia |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)

Se ejecutó la prueba correspondiente a la consulta del resumen financiero mediante el endpoint del Dashboard.

**Resultado de la ejecución:**

```text
PASS  tests/rf-27-dashboard.test.js
  RF-27: Panel de Control (Dashboard)
    √ Debería obtener el resumen financiero (15 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
```

**Análisis del resultado:**

La prueba finalizó satisfactoriamente. Se verificó que el backend pudiera obtener y devolver el resumen financiero esperado mediante el endpoint correspondiente.

### 7.2. Frontend (Vitest)

Se ejecutó la prueba correspondiente al renderizado de los totales financieros en la interfaz web.

**Resultado de la ejecución:**

```text
✓ src/tests/rf-27-dashboardFront.test.jsx (1 test)
  ✓ RF-27: Panel de Control (Frontend)
    ✓ debe mostrar los totales financieros tras cargar los datos

Test Files  1 passed (1)
     Tests  1 passed (1)
```

**Análisis del resultado:**

La prueba finalizó correctamente y permitió comprobar que el componente del Dashboard muestra los totales financieros después de cargar los datos simulados de la API.

### 7.3. Resumen de evidencias

| Framework | Pruebas ejecutadas | Pruebas aprobadas | Resultado |
|---|:---:|:---:|:---:|
| Jest (Backend) | 1 | 1 | ✅ Aprobado |
| Vitest (Frontend) | 1 | 1 | ✅ Aprobado |
| **Total** | **2** | **2** | **100 %** |

---

## 8. Observaciones y limitaciones

*   **Gráficos:** Las pruebas automatizadas de frontend validan que los montos totales se rendericen, pero no validan la representación visual de las gráficas (Recharts) en el DOM de jsdom.
*   **Alcance de la prueba:** Las pruebas actuales cubren la visualización de los totales financieros (Ingresos, Gastos, Ahorros, Balance). La comparación de "Presupuesto vs Ejecutado" y el "Flujo Semanal" son componentes visuales (gráficas) que no se incluyeron en las pruebas automatizadas de esta iteración por la complejidad de renderizar SVG/Canvas en jsdom. Se recomienda validar estos elementos mediante pruebas manuales o E2E (End-to-End).

---

## 9. Conclusión

Las pruebas automatizadas realizadas para el requerimiento funcional RF-27 permitieron verificar satisfactoriamente la consulta del resumen financiero desde el backend y la visualización de los totales correspondientes en la interfaz web del Dashboard.

Se obtuvo un resultado de **2 pruebas aprobadas de un total de 2**, distribuidas entre el backend mediante Jest y el frontend mediante Vitest.

Sin embargo, la cobertura documentada se concentra en la consulta y representación de los totales financieros. No se cuenta con evidencia de pruebas específicas para la comparación entre el presupuesto y la ejecución por módulo, ni para el flujo de dinero semanal.

Por lo anterior, se considera que los componentes evaluados presentan resultados satisfactorios dentro del alcance de las pruebas ejecutadas. Para comprobar integralmente el cumplimiento del RF-27, será necesario ampliar la cobertura con pruebas específicas para las funcionalidades restantes y para los escenarios sin información financiera.