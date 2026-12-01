# RF-31: Panel de Administración — Backend (Jest) y Frontend (Vitest)

| **Campo** | **Detalle** |
|---|---|
| **Requerimiento** | RF-31 · Panel de Administración |
| **Alcance del documento** | Pruebas automatizadas del backend y frontend web |
| **Fecha de ejecución** | 2026-12-01 |
| **Resultado global** | **24 de 24 pruebas aprobadas (1 backend + 23 frontend)** |

---

## 1. Resumen

Se ejecutaron pruebas automatizadas para verificar diferentes funcionalidades del Panel de Administración de AhorrApp, incluyendo la consulta de usuarios, la visualización de métricas, la actividad reciente, la gestión de usuarios y dependientes, la consulta de movimientos financieros y la protección de rutas según el rol del usuario.

Las pruebas se realizaron utilizando Jest y Supertest para el backend, y Vitest con React Testing Library para el frontend.

### 1.1 Resumen de resultados del backend

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar usuarios | `GET /api/auth/usuarios/PanelAdmin` | 1 | 1 |
| **Total Backend** | | **1** | **1** |

### 1.2 Resumen de resultados del frontend web

| Pantalla / componente | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Panel de Administración | `src/tests/rf-31-adminFront.test.jsx` | 4 | 4 |
| Gestión de Usuarios | `src/tests/rf-31-adminFront.test.jsx` | 7 | 7 |
| Panel de Dependientes | `src/tests/rf-31-adminFront.test.jsx` | 4 | 4 |
| Panel de Movimientos | `src/tests/rf-31-adminFront.test.jsx` | 2 | 2 |
| Rutas protegidas por rol | `src/tests/rf-31-adminFront.test.jsx` | 6 | 6 |
| **Total Frontend** | | **23** | **23** |

### 1.3 Resultado global

| Componente | Pruebas ejecutadas | Aprobadas | Estado |
|---|:---:|:---:|:---:|
| Backend (Jest) | 1 | 1 | Aprobado |
| Frontend (Vitest) | 23 | 23 | Aprobado |
| **Total** | **24** | **24** | **Aprobado** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento (documento IEEE, sin modificaciones):**

> **RF-31: Panel de Administración.** El sistema deberá ofrecer a los usuarios con rol admin o superuser un panel para consultar usuarios, dependientes e historial de acciones del sistema, y eliminar dependientes de cualquier usuario. La versión web incluye además una vista "Movimientos financieros", que muestra los movimientos del propio administrador.
>
> **Precondiciones:** El usuario ha iniciado sesión con rol admin o superuser.

### 2.1 Código bajo prueba

| Archivo | Elementos o responsabilidades |
|---|---|
| `Backend/src/controllers/authController.js` | Función `getUsuariosPanelAdmin` |
| `Backend/src/routes/authRoutes.js` | Ruta `GET /usuarios/PanelAdmin` |
| `Backend/src/middlewares/authMiddleware.js` | Middleware `requireRole` |
| `Frontend/src/pages/PanelAdmin.jsx` | Dashboard principal del administrador |
| `Frontend/src/pages/PanelUsuarios.jsx` | Listado y edición de usuarios |
| `Frontend/src/pages/PanelDependientes.jsx` | Listado y eliminación de dependientes |
| `Frontend/src/components/ProtectedRoute.jsx` | Protección de rutas según el rol |
| Frontend — Panel de Movimientos | Visualización de los movimientos financieros del administrador |

---

## 3. Entorno y estrategia de pruebas

### 3.1 Herramientas utilizadas

| Elemento | Detalle |
|---|---|
| Framework de pruebas backend | Jest `^29.7.0` |
| Framework de pruebas frontend | Vitest `^5.1.0` |
| Pruebas HTTP | Supertest `^7.3.2` |
| Simulación de funciones | Mocks de Jest y Vitest |
| Simulación de interacciones | React Testing Library |
| Archivos de pruebas backend | `test/backend/rf31/admin.test.js` |
| Archivo de pruebas frontend | `src/tests/rf-31-adminFront.test.jsx` |

### 3.2 Comandos de ejecución

**Backend:**

```bash
npx jest rf-31
```

**Frontend:**

```bash
npm test -- src/tests/rf-31-adminFront.test.jsx
```

### 3.3 Estrategia de pruebas del backend

Se utilizó Jest junto con Supertest para comprobar el funcionamiento del endpoint de consulta de usuarios del panel administrativo.

La estrategia contempló:

- Simulación de las consultas a la base de datos mediante `pool.query`.
- Inyección de un token JWT con el rol `admin`.
- Envío de una petición HTTP al endpoint correspondiente.
- Verificación del código de respuesta y de la información devuelta por el controlador.

### 3.4 Estrategia de pruebas del frontend

Se utilizó Vitest junto con React Testing Library para comprobar la representación de los paneles y las interacciones disponibles para los administradores.

La estrategia contempló:

- Simulación del `AuthContext` para proporcionar usuarios con roles `admin` y `superuser`.
- Uso de `vi.stubGlobal('fetch', ...)` para simular las respuestas de red de los componentes que utilizan `fetch` directamente.
- Simulación de las confirmaciones de eliminación mediante `window.confirm`.
- Verificación de la información presentada en pantalla.
- Comprobación de las restricciones de acceso según el rol.
- Simulación de escenarios exitosos, respuestas vacías y errores de consulta.

---

## 4. Casos de prueba y resultados

### 4.1 Backend: consulta de usuarios

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-01 | Consultar usuarios con un token de administrador | Respuesta HTTP 200 y devolución de la lista de usuarios | Aprobado |

### 4.2 Frontend: Panel de Administración

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-02 | Mostrar las métricas del panel | Presenta el total de usuarios y dependientes | Aprobado |
| CP-ADM-07 | Mostrar la actividad reciente | Presenta las acciones registradas | Aprobado |
| CP-ADM-08 | Consultar el panel sin actividad registrada | Muestra un mensaje cuando no existe actividad | Aprobado |
| CP-ADM-09 | Mostrar los enlaces a otros paneles | Presenta los enlaces de navegación correspondientes | Aprobado |

### 4.3 Frontend: Gestión de Usuarios

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-03 | Listar los usuarios | Muestra los usuarios con su correo y rol | Aprobado |
| CP-ADM-10 | Gestionar un error de consulta | Muestra el mensaje de error devuelto por el backend | Aprobado |
| CP-ADM-11 | Consultar el listado sin usuarios | Muestra un mensaje cuando no existen usuarios | Aprobado |
| CP-ADM-12 | Abrir el modal de edición | Presenta los datos del usuario seleccionado | Aprobado |
| CP-ADM-04 | Verificar el selector de rol para un administrador | El administrador no visualiza el selector de rol | Aprobado |
| CP-ADM-05 | Verificar el selector de rol para un superusuario | El superusuario visualiza el selector de rol | Aprobado |
| CP-ADM-13 | Eliminar un usuario | Ejecuta la solicitud `DELETE` después de confirmar la acción | Aprobado |

### 4.4 Frontend: Panel de Dependientes

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-14 | Listar dependientes | Muestra los dependientes con sus datos | Aprobado |
| CP-ADM-15 | Eliminar un dependiente | Ejecuta la solicitud de eliminación después de confirmar | Aprobado |
| CP-ADM-16 | Cancelar la eliminación de un dependiente | No ejecuta la eliminación si el administrador cancela | Aprobado |
| CP-ADM-17 | Gestionar un error de consulta | Muestra el mensaje de error devuelto por el backend | Aprobado |

### 4.5 Frontend: Panel de Movimientos

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-18 | Mostrar los movimientos del administrador | Presenta los movimientos financieros correspondientes | Aprobado |
| CP-ADM-19 | Consultar movimientos sin registros | Muestra un mensaje cuando no existen movimientos | Aprobado |

### 4.6 Frontend: Protección de rutas

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-ADM-20 | Verificar el estado de carga de la sesión | Muestra el mensaje "Cargando..." mientras verifica la sesión | Aprobado |
| CP-ADM-21 | Acceder sin sesión iniciada | Redirige al inicio de sesión | Aprobado |
| CP-ADM-06 | Acceder con un usuario de rol `user` | Rechaza el acceso y muestra la restricción correspondiente | Aprobado |
| CP-ADM-22 | Acceder con un usuario de rol `admin` | Permite el acceso al panel administrativo | Aprobado |
| CP-ADM-23 | Acceder con un usuario de rol `superuser` | Permite el acceso incluso si la ruta exige únicamente `admin` | Aprobado |
| CP-ADM-24 | Acceder a una ruta que no exige roles específicos | Permite el acceso a cualquier usuario con sesión iniciada | Aprobado |

---

## 5. Registro de errores y soluciones

Durante la preparación y ejecución de las pruebas se identificaron inconvenientes relacionados con la simulación de funciones globales y el contexto de autenticación.

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|---|
| ERR-ADM-01 | 2026-11-30 | Error `fetch` no definido en los tests | Los componentes utilizan `fetch` directamente en lugar de `api.js` | Se utilizó `vi.stubGlobal('fetch', ...)` para simular las respuestas del servidor | Resuelto |
| ERR-ADM-02 | 2026-11-30 | Problemas con los permisos de rol en la simulación | El mock de `useAuth` no retornaba el método `hasRole` | Se actualizó el mock para incluir `hasRole: (rol) => roles.includes(rol)` | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente matriz relaciona las funcionalidades del RF-31 con los casos de prueba ejecutados y establece el alcance real de la cobertura obtenida.

| Elemento del RF-31 | Casos de prueba asociados | Cobertura |
|---|---|---|
| Acceso restringido a administradores y superusuarios | CP-ADM-01, CP-ADM-06, CP-ADM-20, CP-ADM-21, CP-ADM-22, CP-ADM-23, CP-ADM-24 | Verificado parcialmente |
| Consultar usuarios | CP-ADM-01, CP-ADM-03, CP-ADM-10, CP-ADM-11 | Verificado |
| Visualizar métricas administrativas | CP-ADM-02 | Verificado |
| Consultar actividad reciente | CP-ADM-07, CP-ADM-08 | Verificado en frontend |
| Navegar entre paneles administrativos | CP-ADM-09 | Verificado |
| Editar usuarios y visualizar sus datos | CP-ADM-12 | Verificado en frontend |
| Restricción de modificación de roles para `admin` | CP-ADM-04 | Verificado en frontend |
| Modificación de roles para `superuser` | CP-ADM-05 | Verificado en frontend |
| Eliminar usuarios | CP-ADM-13 | Verificado en frontend |
| Consultar dependientes | CP-ADM-14 | Verificado en frontend |
| Eliminar dependientes | CP-ADM-15, CP-ADM-16 | Verificado en frontend |
| Gestionar errores en el panel de dependientes | CP-ADM-17 | Verificado en frontend |
| Consultar movimientos financieros del administrador | CP-ADM-18, CP-ADM-19 | Verificado en frontend |
| Protección de rutas según el rol | CP-ADM-06, CP-ADM-20, CP-ADM-21, CP-ADM-22, CP-ADM-23, CP-ADM-24 | Verificado en frontend |

**Nota sobre la cobertura:** La eliminación de dependientes sí cuenta con pruebas de interacción en el frontend. Sin embargo, no se dispone de evidencia de una prueba backend que valide la operación de eliminación, su autorización y su persistencia en la base de datos. Por esta razón, no se considera comprobada integralmente la funcionalidad.

---

## 7. Evidencia de ejecución

### 7.1 Backend — Jest

Archivo ejecutado: `tests/rf-31-admin.test.js`

```text
PASS  tests/rf-31-admin.test.js
  RF-31: Panel de Administración
    √ Debería obtener la lista de usuarios en el panel (21 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.877 s, estimated 6 s
Ran all test suites matching /rf-31/i.
```

**Resultado:** 1 prueba ejecutada y aprobada.

### 7.2 Frontend — Vitest

Archivo ejecutado: `src/tests/rf-31-adminFront.test.jsx`

```text
✓ src/tests/rf-31-adminFront.test.jsx (23 tests) 453ms
  ✓ RF-31: Panel Admin (Frontend) (4)
    ✓ debe mostrar el total de usuarios y de dependientes 73ms
    ✓ debe mostrar la actividad reciente 31ms
    ✓ debe avisar cuando no hay actividad registrada 13ms
    ✓ debe mostrar los enlaces a los otros paneles 87ms
  ✓ RF-31.3: Panel de Usuarios (Frontend) (7)
    ✓ debe listar los usuarios con su correo y rol 14ms
    ✓ debe mostrar el mensaje del backend si la consulta falla 12ms
    ✓ debe avisar cuando no hay usuarios 8ms
    ✓ debe abrir el modal de edición con los datos del usuario 24ms
    ✓ un admin no debe ver el selector de rol en el modal 19ms
    ✓ un superuser sí debe ver el selector de rol en el modal 20ms
    ✓ debe eliminar el usuario cuando el admin confirma 32ms
  ✓ RF-31.4: Panel de Dependientes (Frontend) (4)
    ✓ debe listar los dependientes con sus datos 15ms
    ✓ debe eliminar el dependiente cuando el admin confirma 30ms
    ✓ no debe eliminar si el admin cancela la confirmación 23ms
    ✓ debe mostrar el mensaje del backend si la consulta falla 9ms
  ✓ RF-31.5: Panel de Movimientos (Frontend) (2)
    ✓ debe mostrar los movimientos del administrador 18ms
    ✓ debe avisar cuando no hay movimientos 13ms
  ✓ RF-31.1 / RF-31.2: Ruta protegida por rol (Frontend) (6)
    ✓ debe mostrar "Cargando..." mientras se verifica la sesión 3ms
    ✓ debe redirigir al login si no hay sesión 3ms
    ✓ debe rechazar a un usuario con rol user 2ms
    ✓ debe permitir el acceso a un admin 1ms
    ✓ debe permitir el acceso a un superuser aunque la ruta pida solo admin 1ms
    ✓ debe permitir el acceso a cualquier usuario con sesión si la ruta no exige roles 1ms

Test Files  1 passed (1)
     Tests  23 passed (23)
  Start at 00:06:42
  Duration 2.18s (environment 61%, tests 23%, setup 11%, import 4%, transform 2%)
```

**Resultado:** 23 pruebas ejecutadas y aprobadas.

### 7.3 Consolidado de evidencias

| Framework | Suites aprobadas | Pruebas aprobadas | Resultado |
|---|:---:|:---:|---|
| Jest | 1 | 1 | Aprobado |
| Vitest | 1 | 23 | Aprobado |
| **Total** | **2** | **24** | **Aprobado** |

---

## 8. Observaciones y limitaciones

- **Simulación de roles:** La validación de `ProtectedRoute` se realizó mediante la simulación del `AuthContext`. Por lo tanto, no se comprobó el comportamiento completo del frontend utilizando un proceso de autenticación real con un token JWT.

- **Consulta de usuarios en backend:** La prueba del endpoint utiliza una simulación de `pool.query`. Esto permite verificar la respuesta HTTP y el comportamiento del controlador, pero no garantiza la correcta ejecución de la consulta sobre la base de datos real.

- **Eliminación de usuarios:** La interacción se validó mediante `window.confirm`, simulando la confirmación del administrador. No se dispone de evidencia de una prueba backend que compruebe la eliminación y su persistencia en la base de datos.

- **Eliminación de dependientes:** Se comprobó desde el frontend que la acción de eliminación se ejecuta al confirmar y que se cancela cuando el administrador rechaza la confirmación. No se validó la lógica de negocio del endpoint ni la eliminación efectiva en la base de datos.

- **Actividad reciente:** Se verificó la presentación de la actividad y el estado vacío en el panel. No se comprobó integralmente el registro de acciones en la base de datos.

- **Movimientos financieros:** Se comprobó la visualización de los movimientos del administrador y el mensaje correspondiente cuando no existen registros. No se cuenta con evidencia de una validación completa contra datos reales.

- **Edición de usuarios:** Se comprobó la visualización del modal y la disponibilidad del selector de rol según el tipo de usuario. Esto no demuestra por sí solo que todos los cambios se guarden correctamente en el backend.

- **Alcance de las pruebas:** Los resultados corresponden a las funcionalidades y escenarios incluidos en los archivos de prueba. No representan una validación integral de todos los procesos administrativos definidos en el RF-31.

---

## 9. Conclusión

La ejecución de las pruebas automatizadas correspondientes al RF-31 permitió verificar satisfactoriamente los escenarios implementados para el Panel de Administración de AhorrApp.

Se obtuvieron **24 pruebas aprobadas de 24 ejecutadas**, distribuidas en una prueba backend con Jest y 23 pruebas frontend con Vitest.

Los resultados permiten confirmar, dentro del alcance evaluado, el funcionamiento de la consulta de usuarios, la presentación de métricas y actividad reciente, la interacción con los paneles de usuarios y dependientes, la visualización de movimientos financieros y la protección de rutas según los roles.

Sin embargo, debido al uso de mocks para simular la autenticación, las consultas a la base de datos y las respuestas de red, todavía es necesario complementar las pruebas con validaciones de integración que comprueben las operaciones reales del backend, especialmente la edición y eliminación de usuarios y la eliminación de dependientes.

En consecuencia, se considera que **las pruebas automatizadas ejecutadas fueron aprobadas**, aunque la cobertura obtenida no garantiza por sí sola el cumplimiento integral de todas las funcionalidades establecidas en el requerimiento RF-31.