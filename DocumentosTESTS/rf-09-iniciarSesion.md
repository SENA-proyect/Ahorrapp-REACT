# RF-09: Iniciar Sesión — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-09 · Iniciar Sesión (Autenticación) |
| **Alcance del documento** | Pruebas automatizadas del backend (Node.js + Express) y del frontend web (React). |
| **Fecha de ejecución** | 2026-11-30 (Backend) · 2026-11-30 (Frontend) |
| **Resultado global** | **6 de 6 pruebas aprobadas** (4 Backend + 2 Frontend). |

---

## 1. Resumen

Se verificó el comportamiento del sistema en el proceso de autenticación de usuarios mediante JWT, así como las validaciones de seguridad asociadas. Las pruebas automatizadas se ejecutaron tanto en el backend como en el frontend, obteniendo resultados satisfactorios en todos los casos evaluados.

**Resultados del Backend (Jest)**

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Inicio de sesión exitoso | `POST /api/auth/login` | 1 | 1 |
| Inicio de sesión fallido (contraseña incorrecta) | `POST /api/auth/login` | 1 | 1 |
| Bloqueo de rutas sin token | Varias | 1 | 1 |
| Validación de token inválido | Varias | 1 | 1 |
| **Total Backend** | | **4** | **4** |

**Resultados del Frontend web (Vitest)**

Se implementaron dos pruebas automatizadas sobre la pantalla de inicio de sesión, verificando la validación del formulario y el proceso de autenticación exitoso.

| Pantalla / Elemento | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Validación y envío del formulario | `src/tests/rf-09-loginFront.test.jsx` | 2 | 2 |
| **Total Frontend** | | **2** | **2** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional (documento IEEE, sin modificaciones):**

> **RF-09: Iniciar Sesión.** El sistema deberá permitir a los usuarios autenticarse con correo y contraseña para acceder a las funcionalidades correspondientes a su rol. Al autenticarse se emite un token de sesión (JWT) con vigencia de 8 horas que incluye los roles del usuario.
>
> **Precondiciones:** El usuario está registrado (RF-01). La cuenta está activa.
>
> **Restricciones:** El correo y la contraseña deben coincidir con un registro válido. Las cuentas desactivadas no pueden iniciar sesión. El token JWT tiene vigencia de 8 horas.

### 2.1. Código bajo prueba (Backend)

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/authController.js` | Función `login`. |
| `Backend/src/routes/authRoutes.js` | Ruta `POST /login`. |
| `Backend/src/middlewares/authMiddleware.js` | Funciones `verifyToken` y `requireRole`. |

### 2.2. Código bajo prueba (Frontend)

| Archivo | Elementos evaluados |
|---|---|
| `Frontend/src/pages/Login.jsx` | Formulario, validaciones y envío de credenciales. |
| `Frontend/src/context/AuthContext.jsx` | Función `login`, almacenamiento del token y gestión de los datos del usuario. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Frameworks de pruebas | Jest (`^29.7.0`) y Vitest (`^5.1.0`). |
| Pruebas HTTP | Supertest (`^7.3.2`). |
| Archivo de pruebas (Backend) | `test/backend/rf09/rf-09-login.test.js` |
| Archivo de pruebas (Frontend) | `src/tests/rf-09-loginFront.test.jsx` |
| Configuración Backend | `Backend/jest.config.js` |
| Configuración Frontend | `Frontend/vite.config.js` |
| Comando Backend | `npx jest rf-09` |
| Comando Frontend | `npm test -- src/tests/rf-09-loginFront.test.jsx` |

### 3.2. Estrategia Backend

Las pruebas montan la aplicación Express y utilizan simulaciones (*mocks*) de las consultas a la base de datos mediante `pool.query`, evitando realizar conexiones reales con Supabase durante la ejecución.

Asimismo, el servicio de Firebase se simula para evitar errores relacionados con la configuración de credenciales en el entorno de pruebas.

El token JWT se firma utilizando el secreto configurado para las pruebas mediante `JWT_SECRET`, lo que permite verificar el funcionamiento del middleware de autenticación y la validación de los tokens.

### 3.3. Estrategia Frontend

Las pruebas del frontend utilizan `vi.mock('../services/api')` para simular las respuestas de la API y aislar el comportamiento de la interfaz.

También se simula el `AuthContext` para controlar el proceso de autenticación sin depender de una sesión real.

Se utiliza `userEvent` de React Testing Library para simular la interacción del usuario con el formulario, incluyendo la escritura de credenciales y el clic en el botón de inicio de sesión.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Inicio de sesión y seguridad

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-LOG-01 | Inicio de sesión con credenciales válidas. | Código HTTP 200; devuelve el token JWT y los datos del usuario. | ✅ Aprobado |
| CP-LOG-02 | Inicio de sesión con contraseña incorrecta. | Código HTTP 401; devuelve un mensaje genérico de error. | ✅ Aprobado |
| CP-LOG-03 | Acceso a una ruta protegida sin token. | Código HTTP 401; mensaje: "Acceso denegado, token no proporcionado". | ✅ Aprobado |
| CP-LOG-04 | Acceso a una ruta protegida con token inválido. | Código HTTP 401; mensaje: "Token inválido o expirado". | ✅ Aprobado |

### 4.2. Frontend: Pantalla de inicio de sesión

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-LOG-05 | Envío del formulario con correo electrónico inválido. | Muestra el mensaje: "Ingresa un correo electrónico válido". | ✅ Aprobado |
| CP-LOG-06 | Inicio de sesión exitoso. | Ejecuta la solicitud a la API, almacena el token y redirige al usuario al Dashboard. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se presentaron los siguientes inconvenientes técnicos, junto con las soluciones aplicadas:

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|:---:|
| ERR-LOG-01 | 2026-11-15 | Error de CORS al intentar iniciar sesión desde AWS. | El backend desplegado en Render no tenía permitida la IP elástica de AWS en su configuración de CORS. | Se agregó `http://52.45.67.160` al arreglo de orígenes permitidos en `app.js`. | Resuelto |
| ERR-LOG-02 | 2026-11-18 | El frontend realizaba solicitudes al backend de otro integrante (`pkj9`) en lugar de utilizar el propio (`gia9`). | La URL de la API estaba definida directamente en el código de React. | Se actualizó la URL en `api.js` y se recompiló el frontend para su despliegue en AWS. | Resuelto |
| ERR-LOG-03 | 2026-11-20 | Error `Cannot find module 'firebase-admin'` al ejecutar las pruebas de Jest. | El archivo `firebase.js` intentaba acceder a la variable `FIREBASE_SERVICE_ACCOUNT`, que no estaba disponible en el entorno de pruebas. | Se utilizó `jest.mock()` para simular el servicio de Firebase en el archivo de pruebas. | Resuelto |
| ERR-LOG-04 | 2026-11-25 | Error `Invalid Chai property: toBeInTheDocument` durante la ejecución de Vitest. | La librería `jest-dom` no estaba configurada correctamente en el entorno de Vitest. | Se importó correctamente `@testing-library/jest-dom/vitest`. | Resuelto |
| ERR-LOG-05 | 2026-11-28 | Error `Unexpected token '<'` al ejecutar las pruebas desde la terminal de VS Code. | La ejecución estaba utilizando una resolución incorrecta del comando de pruebas, en lugar de utilizar la configuración de Vitest para procesar el archivo JSX. | Se ejecutó el comando mediante `npm test` y se limpiaron las dependencias de `node_modules`. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

La siguiente tabla relaciona los elementos establecidos en el requerimiento funcional RF-09 con los casos de prueba implementados para verificar su cumplimiento.

| Elemento del RF-09 | Casos de prueba asociados |
|---|---|
| Autenticación mediante correo electrónico y contraseña. | CP-LOG-01, CP-LOG-02 |
| Generación del token de sesión JWT. | CP-LOG-01 |
| Validación del token en rutas protegidas. | CP-LOG-03, CP-LOG-04 |
| Validación del formato del correo electrónico en el frontend. | CP-LOG-05 |
| Redirección al Dashboard después de una autenticación exitosa. | CP-LOG-06 |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)

**Resultado de la ejecución:**

```text
PASS  test/backend/rf09/rf-09-login.test.js

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
Time:        2.5s
```


### 7.2. Frontend (Vitest)

**Resultado de la ejecución:**

```text
✓ src/tests/rf-09-loginFront.test.jsx (2 tests) 121ms
   ✓ RF-09: Iniciar Sesión (2)
     ✓ debe mostrar error si el correo es inválido 97ms
     ✓ debe llamar a la API y guardar el token si el login es exitoso 22ms

 Test Files  1 passed (1)
      Tests  2 passed (2)
   Start at  23:26:26
   Duration  1.73s (environment 74%, setup 12%, tests 8%, import 5%, transform 1%, worker 1%)
```

**Análisis del resultado:**

Las dos pruebas automatizadas del frontend finalizaron satisfactoriamente:

- **CP-LOG-05:** Se comprobó que el formulario muestra un mensaje de error cuando se introduce un correo electrónico inválido.
- **CP-LOG-06:** Se verificó que, al realizar un inicio de sesión exitoso, se llama a la API y se almacena el token de autenticación.

El resultado confirma que los dos casos de prueba del frontend fueron aprobados, sin registrar fallos durante la ejecución.


## 8. Observaciones y limitaciones

Durante la ejecución de las pruebas automatizadas se identificaron las siguientes observaciones y limitaciones relacionadas con el alcance y el entorno de pruebas:

- **Base de datos simulada:** Las pruebas del backend utilizan simulaciones (*mocks*) de las consultas a la base de datos mediante `pool.query`. Por esta razón, no se valida directamente la restricción de cuenta activa ni las políticas de seguridad a nivel SQL. Para comprobar estos aspectos, sería necesario realizar pruebas de integración con una base de datos de pruebas real.

- **JWT simulado:** El secreto utilizado para firmar los tokens durante las pruebas corresponde a un valor de entorno simulado. En producción, este valor se encuentra protegido mediante variables de entorno configuradas en Render.

- **Redirección en frontend:** La prueba verifica que se ejecuta la función `navigate('/Dashboard')` después de un inicio de sesión exitoso; sin embargo, no comprueba la carga real del componente Dashboard dentro del entorno de pruebas.

- **Dependencia de mocks:** Las pruebas del frontend dependen de la simulación de `services/api` y del `AuthContext`. Por lo tanto, cualquier modificación en la estructura o el comportamiento de la API puede requerir la actualización manual de estas simulaciones.

- **Alcance de las pruebas:** Las pruebas cubren el flujo crítico de autenticación, incluyendo el inicio de sesión exitoso, el inicio de sesión fallido, el bloqueo de rutas protegidas y la validación del formato del correo electrónico. No se contemplan escenarios adicionales como la expiración del token en tiempo real o la recuperación de contraseña, debido a que corresponden a otros requerimientos funcionales.

---

## 9. Conclusión

Con base en los resultados obtenidos, se considera que el requerimiento funcional RF-09 cuenta con una verificación satisfactoria dentro del alcance definido para las pruebas automatizadas.

Se ejecutaron seis casos de prueba, distribuidos entre el backend y el frontend, obteniendo un resultado de **6 pruebas aprobadas de 6 ejecutadas**.

Las pruebas permitieron comprobar el funcionamiento del proceso de autenticación, la generación y validación de tokens JWT, el bloqueo de rutas protegidas y las validaciones del formulario de inicio de sesión.

No obstante, las limitaciones identificadas evidencian la necesidad de complementar las pruebas automatizadas con pruebas de integración sobre una base de datos real y verificaciones adicionales de los escenarios de seguridad que no forman parte del alcance actual.