# RF-30: Gestionar mi Cuenta — Backend (Jest) y Frontend (Vitest)

| Información | Detalle |
|---|---|
| **Requerimiento** | RF-30 · Gestión de Mi Cuenta |
| **Alcance del documento** | Pruebas automatizadas del backend y frontend web |
| **Fecha de ejecución** | 2026-12-01 |
| **Resultado global** | **5 de 5 pruebas aprobadas** (2 backend + 3 frontend) |

---

## 1. Resumen

Se verificó el funcionamiento de las funcionalidades relacionadas con la gestión de la cuenta del usuario, incluyendo la actualización de datos personales, la validación de información del formulario y la desactivación de la cuenta propia.

Las pruebas contemplan las operaciones del backend mediante endpoints protegidos y las interacciones del formulario de Mi Cuenta desde la interfaz web.

### 1.1. Resultados del Backend (Jest)

| Operación | Endpoint | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Actualizar perfil | `PUT /api/auth/mi-perfil` | 1 | 1 |
| Desactivar cuenta | `PUT /api/auth/mi-cuenta/desactivar` | 1 | 1 |
| **Total Backend** | | **2** | **2** |

### 1.2. Resultados del Frontend web (Vitest)

| Pantalla / elemento | Archivo | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Formulario de Mi Cuenta | `src/tests/rf-30-cuentaFront.test.jsx` | 3 | 3 |
| **Total Frontend** | | **3** | **3** |

---

## 2. Requerimiento verificado

**Texto original del requerimiento funcional (documento IEEE):**

> **RF-30: Gestionar mi Cuenta.** El sistema deberá permitir al usuario editar su nombre, apellido y correo, cambiar su contraseña indicando la actual y desactivar su propia cuenta. Al desactivarla, la cuenta queda inactiva de inmediato y se elimina de forma permanente a los 30 días.
>
> **Precondiciones:** El usuario ha iniciado sesión. (Móvil) Para editar el perfil y cambiar la contraseña, el usuario se verifica con PIN o biometría.

### 2.1. Código bajo prueba

| Archivo | Elementos evaluados |
|---|---|
| `Backend/src/controllers/authController.js` | Funciones `actualizarMiPerfil` y `desactivarCuentaPropia`. |
| `Backend/src/routes/authRoutes.js` | Rutas `PUT /mi-perfil` y `PUT /mi-cuenta/desactivar`. |
| `Frontend/src/components/Micuenta.jsx` | Formulario de edición de perfil, cambio de contraseña y botón de desactivación. |

---

## 3. Entorno y estrategia de pruebas

### 3.1. Entorno de pruebas

| Elemento | Detalle |
|---|---|
| Framework Backend | Jest (`^29.7.0`) |
| Framework Frontend | Vitest (`^5.1.0`) |
| Pruebas HTTP | Supertest (`^7.3.2`) |
| Archivo de pruebas Backend | `test/backend/rf30/cuenta.test.js` |
| Archivo de pruebas Frontend | `src/tests/rf-30-cuentaFront.test.jsx` |
| Comando Backend | `npx jest rf-30` |
| Comando Frontend | `npm test -- src/tests/rf-30-cuentaFront.test.jsx` |

### 3.2. Estrategia Backend

Las pruebas utilizan simulaciones (*mocks*) de las consultas a la base de datos mediante `pool.query`, con el objetivo de aislar el comportamiento de los controladores.

Se utiliza un token JWT válido para realizar solicitudes a las rutas protegidas y comprobar las operaciones de actualización del perfil y desactivación de la cuenta.

### 3.3. Estrategia Frontend

Se simula el `AuthContext` para proporcionar un usuario de prueba con los siguientes datos:

```javascript
{
  user: {
    nombre: 'Juan',
    apellido: 'Perez',
    email: 'juan@correo.com'
  }
}
```

Se utiliza `fireEvent` para simular la escritura en los campos del formulario y las interacciones con los botones.

También se comprueba que las validaciones del formulario impidan operaciones cuando los datos ingresados no cumplen las condiciones establecidas.

---

## 4. Casos de prueba y resultados

### 4.1. Backend: Gestión de cuenta

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-CUE-01 | Actualizar perfil con datos válidos. | Código HTTP 200; actualiza los datos del perfil y devuelve una respuesta satisfactoria. | ✅ Aprobado |
| CP-CUE-02 | Desactivar la propia cuenta. | Código HTTP 200; cambia el estado de la cuenta a inactivo. | ✅ Aprobado |

### 4.2. Frontend: Pantalla de Mi Cuenta

| ID | Caso de prueba | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-CUE-03 | Validar un correo electrónico inválido. | Muestra el mensaje de error: "Ingresa un correo electrónico válido". | ✅ Aprobado |
| CP-CUE-04 | Guardar el perfil correctamente. | Ejecuta `actualizarMiPerfil` y muestra un mensaje de éxito. | ✅ Aprobado |
| CP-CUE-05 | Validar contraseñas nuevas que no coinciden. | Impide el cambio y muestra un mensaje de error de coincidencia. | ✅ Aprobado |

---

## 5. Registro de errores y soluciones

Durante el desarrollo y la ejecución de las pruebas se presentaron los siguientes inconvenientes técnicos:

| ID | Fecha | Descripción del error | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|:---:|
| ERR-CUE-01 | 2026-11-30 | No se podía simular correctamente el cambio de contraseña en el test. | La selección de campos de tipo `password` generaba dificultades cuando existían múltiples elementos. | Se utilizó `document.querySelectorAll('input[type="password"]')` para seleccionar los campos correspondientes por índice. | Resuelto |
| ERR-CUE-02 | 2026-11-30 | Error al realizar el mock del usuario. | El `AuthContext` no proporcionaba el usuario de prueba antes del renderizado del componente. | Se utilizó `useAuth.mockReturnValue({ user: usuario, login: mockLogin })` antes de renderizar el componente. | Resuelto |

---

## 6. Trazabilidad con el requerimiento

| Elemento del RF-30 | Casos de prueba asociados | Cobertura |
|---|---|---|
| Editar nombre, apellido y correo. | CP-CUE-01, CP-CUE-04 | Verificado |
| Validar formato de correo. | CP-CUE-03 | Verificado |
| Cambiar contraseña. | CP-CUE-05 | Verificado (validación de coincidencia) |
| Desactivar cuenta propia. | CP-CUE-02 | Verificado |
| Eliminar permanentemente la cuenta después de 30 días. | No aplica | Fuera de alcance (Prueba de integración de Cron) |
| Verificación mediante PIN o biometría en móvil. | No aplica | Fuera de alcance (Prueba de dispositivo nativo) |

---

## 7. Evidencia de ejecución

### 7.1. Backend (Jest)

Se ejecutaron las pruebas correspondientes a la actualización del perfil y la desactivación de la cuenta propia.

**Resultado de la ejecución:**

```text
PASS  tests/rf-30-cuenta.test.js
  RF-30: Gestionar mi Cuenta
    √ Debería actualizar los datos del perfil (43 ms)
    √ Debería desactivar la cuenta (6 ms)

Test Suites: 1 passed, 1 total
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        1.188 s, estimated 6 s
Ran all test suites matching /rf-30/i.
```

**Análisis del resultado:**

Las dos pruebas del backend finalizaron satisfactoriamente. Se comprobó el funcionamiento de las operaciones de actualización de datos personales y desactivación de la cuenta mediante las rutas correspondientes.

### 7.2. Frontend (Vitest)

Se ejecutaron las pruebas correspondientes al formulario de gestión de Mi Cuenta.

**Resultado de la ejecución:**

```text
✓ src/tests/rf-30-cuentaFront.test.jsx (3 tests) 185ms
  ✓ Mi Cuenta (Frontend) (3)
    ✓ debe mostrar error si el correo es inválido 124ms
    ✓ debe guardar los datos y mostrar mensaje de éxito 28ms
    ✓ debe mostrar error si las contraseñas nuevas no coinciden 31ms

Test Files  1 passed (1)
     Tests  3 passed (3)
  Start at  00:02:34
  Duration  2.60s (environment 74%, setup 13%, tests 8%, import 4%, transform 1%)
```

**Análisis del resultado:**

Las tres pruebas del frontend finalizaron correctamente. Se verificó la validación del correo electrónico, el guardado de los datos del perfil y la detección de contraseñas nuevas que no coinciden.

### 7.3. Resumen de evidencias

| Framework | Pruebas ejecutadas | Pruebas aprobadas | Resultado |
|---|:---:|:---:|:---:|
| Jest (Backend) | 2 | 2 | ✅ Aprobado |
| Vitest (Frontend) | 3 | 3 | ✅ Aprobado |
| **Total** | **5** | **5** | **100 %** |

---

## 8. Observaciones y limitaciones

Durante la ejecución de las pruebas automatizadas se identificaron las siguientes observaciones y limitaciones:

- **Frontend:** Se simuló el `AuthContext` para inyectar un usuario de prueba. Por esta razón, no se verificó el flujo de autenticación real mediante JWT desde la interfaz web durante estas pruebas.

- **Backend:** Las pruebas utilizan simulaciones de la base de datos mediante `pool.query`. En consecuencia, no se comprueba la persistencia de los cambios contra una instancia real de PostgreSQL en Supabase.

- **Desactivación de cuenta:** La prueba del backend verifica el cambio de estado de la cuenta a inactivo. Sin embargo, no valida la eliminación física después de 30 días, ya que este proceso corresponde a una tarea programada (*Cron Job*) que requiere pruebas independientes.

- **PIN y biometría:** Las reglas de verificación mediante PIN o biometría, contempladas como precondiciones para la aplicación móvil, no se incluyeron en esta ejecución debido a que las pruebas corresponden al entorno web.

- **Cambio de contraseña:** La prueba frontend comprueba que las nuevas contraseñas coincidan, pero no se proporcionó evidencia de una prueba que valide el ingreso de la contraseña actual ni el cambio efectivo de la contraseña en el backend.

---

## 9. Conclusión

Las pruebas automatizadas realizadas para el requerimiento funcional RF-30 permitieron verificar satisfactoriamente las operaciones de actualización de datos personales y desactivación de la cuenta propia desde el backend, así como las validaciones principales del formulario de Mi Cuenta desde el frontend web.

Se obtuvo un resultado de **5 pruebas aprobadas de un total de 5**, distribuidas entre dos pruebas backend mediante Jest y tres pruebas frontend mediante Vitest.

Los resultados demuestran un comportamiento satisfactorio de los componentes evaluados dentro del alcance de las pruebas ejecutadas. No obstante, se identificaron limitaciones relacionadas con la persistencia real de los datos, el proceso de eliminación automática después de 30 días, la verificación móvil mediante PIN o biometría y la validación integral del cambio de contraseña.

Por lo anterior, se considera que las funcionalidades probadas presentan resultados satisfactorios. Para comprobar integralmente el cumplimiento del RF-30, será necesario complementar la cobertura con pruebas específicas para los procesos que no fueron incluidos en esta ejecución.