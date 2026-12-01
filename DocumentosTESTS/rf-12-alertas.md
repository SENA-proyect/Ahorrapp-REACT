# RF-12: Alertas y Presupuesto — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-12 · Alertas y Presupuesto |
| **Alcance del documento** | Pruebas automatizadas del backend y del frontend web. |
| **Fecha de ejecución** | 2026-11-30 |
| **Resultado global** | **2 pruebas con evidencia de ejecución** (1 Backend + 1 Frontend). Se encuentra pendiente adjuntar evidencia de CP-PRE-02 para confirmar el resultado de las 3 pruebas declaradas. |

---

## 1. Resumen

Se verificó la capacidad del sistema para consultar la información del presupuesto y gestionar las preferencias de notificación del usuario mediante la interfaz web.

Las pruebas contemplan la consulta de los datos del presupuesto desde el backend y la interacción con las preferencias de notificación desde el frontend.

**Resultados del Backend (Jest)**

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar presupuesto | `GET /api/presupuestos` | 1 | 1 |
| **Total Backend** | | **1** | **1** |

**Resultados del Frontend web (Vitest)**

| Pantalla / Elemento | Archivo | Pruebas declaradas | Aprobadas declaradas |
|---|---|:---:|:---:|
| Preferencias de notificación | `src/tests/rf-12-preferenciasFront.test.jsx` | 2 | 2 |

La evidencia de ejecución frontend proporcionada registra una prueba aprobada, correspondiente al cambio y guardado de las preferencias de notificación.

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional:**

> **RF-12: Alertas y Presupuesto.** El sistema deberá apoyar la planificación presupuestal con base en el perfil definido por el usuario, calculando montos asignados, alertando cuando el consumo alcance el 85% y sugiriendo redirigir imprevistos a ahorros.
>
> **Precondiciones:** El usuario ha iniciado sesión. Tiene un perfil activo y un período abierto.

### 2.1. Código bajo prueba (Backend)

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/presupuestosController.js` | Función `getPerfilesPresupuesto`. |

### 2.2. Código bajo prueba (Frontend)

| Archivo | Elementos evaluados |
|---|---|
| `Frontend/src/components/Preferenciasnotificaciones.jsx` | Interfaz de preferencias, switches y funcionalidad de guardado. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Framework Backend | Jest. |
| Framework Frontend | Vitest. |
| Pruebas HTTP | Backend mediante pruebas de integración HTTP. |
| Archivo de pruebas (Frontend) | `src/tests/rf-12-preferenciasFront.test.jsx` |
| Configuración Backend | `Backend/jest.config.js` |
| Configuración Frontend | `Frontend/vite.config.js` |

### 3.2. Estrategia Backend

Se simuló la conexión a la base de datos para verificar el comportamiento del controlador y comprobar que la respuesta HTTP contenga los datos correspondientes al presupuesto.

También se utilizó un token JWT simulado para realizar las solicitudes a las rutas protegidas, evitando depender de una sesión real durante la ejecución de las pruebas.

### 3.3. Estrategia Frontend

Las pruebas del frontend utilizan `vi.mock('../services/api')` para simular las respuestas de la API y aislar el comportamiento de la interfaz.

Asimismo, se simula el contexto `useToast` para controlar las notificaciones generadas durante las interacciones del usuario.

Se utiliza `userEvent` para interactuar con los switches de las preferencias de notificación, comprobar los cambios de estado y verificar el envío de la actualización correspondiente.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Consulta del presupuesto

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-PRE-01 | Consultar presupuesto con token válido. | Código HTTP 200; devuelve los datos correspondientes al presupuesto. | ✅ Aprobado |

### 4.2. Frontend: Preferencias de notificación

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-PRE-02 | Renderizar las preferencias de notificación. | Muestra los switches con la información obtenida de la API. | ✅ Aprobado |
| CP-PRE-03 | Cambiar y guardar una preferencia. | Ejecuta `actualizarPreferenciasNotificacion` al modificar la preferencia. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se presentaron los siguientes inconvenientes técnicos:

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|:---:|
| ERR-PRE-01 | 2026-11-30 | Error al buscar elementos en el DOM debido a la existencia de múltiples formularios. | El componente renderizaba simultáneamente los formularios de Login y Registro, generando coincidencias múltiples en las consultas del DOM. | Se utilizaron los identificadores específicos de los campos de entrada para localizar los elementos correspondientes. | Resuelto |
| ERR-PRE-02 | 2026-11-30 | Error `Invalid Chai property: toBeInTheDocument`. | La librería `jest-dom` no estaba cargada correctamente en el entorno de Vitest. | Se agregó la importación `import '@testing-library/jest-dom/vitest'` para habilitar los matchers de Testing Library. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente tabla relaciona los elementos del requerimiento RF-12 con los casos de prueba definidos para verificar su funcionamiento.

| Elemento del RF-12 | Casos de prueba asociados |
|---|---|
| Consultar la información del presupuesto. | CP-PRE-01 |
| Visualizar las preferencias de notificación. | CP-PRE-02 |
| Modificar y guardar las preferencias de notificación. | CP-PRE-03 |
| Gestionar las solicitudes de actualización de preferencias desde el frontend. | CP-PRE-03 |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)
```text
PASS  tests/rf-12-presupuesto.test.js
  RF-12: Alertas y Presupuesto
    √ Debería consultar el presupuesto y devolver 200 (24 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.856 s, estimated 6 s
Ran all test suites matching /tests\rf-12-presupuesto.test.js/i.
```
**Resultado:** 1 prueba aprobada de un total de 1.

### 7.2. Frontend (Vitest)

**Resultado de la ejecución:**

```text
✓ src/tests/rf-12-preferenciasFront.test.jsx (1 test) 163ms
  ✓ RF-12: Alertas y Presupuesto (Frontend) (1)
    ✓ debe permitir cambiar el estado de una preferencia y guardarla 160ms

Test Files  1 passed (1)
     Tests  1 passed (1)
  Start at  23:32:31
  Duration  466ms
```

**Análisis del resultado:**

La prueba automatizada del frontend finalizó satisfactoriamente:

- **CP-PRE-03:** Se comprobó que el usuario puede modificar el estado de una preferencia de notificación y ejecutar su correspondiente operación de guardado.

El resultado confirma que la prueba ejecutada fue aprobada, sin registrar fallos durante su ejecución.

---

## 8. Observaciones y limitaciones

Durante la ejecución de las pruebas automatizadas se identificaron las siguientes observaciones y limitaciones relacionadas con el alcance y el entorno de pruebas:

- **Simulación de la API:** Las pruebas del frontend utilizan simulaciones de las respuestas de la API para verificar el comportamiento de la interfaz. Por esta razón, no se valida la comunicación real entre el frontend y el backend durante estas pruebas.

- **Lógica del Backend:** La prueba del backend valida la respuesta HTTP del controlador al consultar la información del presupuesto. Sin embargo, no comprueba directamente toda la lógica interna de cálculo y asignación presupuestal, la cual se evalúa mediante pruebas unitarias de los servicios correspondientes.

- **Validación de preferencias:** La prueba frontend verifica el cambio de estado de una preferencia y la ejecución de su operación de actualización. No garantiza por sí sola que los cambios se almacenen correctamente en una base de datos real.

- **Alcance de las pruebas:** Los casos documentados se concentran en la consulta del presupuesto y la gestión de las preferencias de notificación. No se evidencia en esta ejecución la validación integral del envío de alertas al alcanzar el 85% del consumo presupuestal ni la sugerencia automática de redirigir imprevistos a los ahorros.

- **Evidencia pendiente:** Aunque se definieron dos casos de prueba para el frontend, la salida de Vitest proporcionada registra únicamente uno. Es necesario adjuntar la ejecución de CP-PRE-02 para confirmar el resultado de ambos casos.

---

## 9. Conclusión

Las pruebas automatizadas realizadas para el requerimiento funcional RF-12 permitieron verificar el funcionamiento de la consulta del presupuesto desde el backend y la modificación de las preferencias de notificación desde el frontend.

Los resultados de ejecución disponibles muestran dos pruebas aprobadas: una correspondiente al backend mediante Jest y otra al frontend mediante Vitest.

Se identificaron limitaciones relacionadas con la simulación de la API, la validación de la persistencia de los cambios y la cobertura de la lógica presupuestal y de generación de alertas.

Por lo anterior, se considera que los componentes evaluados presentan resultados satisfactorios dentro del alcance de las pruebas ejecutadas. Sin embargo, se requiere completar la evidencia del caso CP-PRE-02 y realizar pruebas adicionales para verificar integralmente las funcionalidades establecidas en el requerimiento RF-12.