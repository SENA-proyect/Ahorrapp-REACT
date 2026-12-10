# AhorrApp · Registro de errores de las pruebas

Este documento reúne los errores que surgieron o se verificaron al probar los requisitos funcionales los 27 requisitos funcionales incluidos en la suite (RF-01 a RF-32 según el trabajo de cada integrante). Para cada uno se indica **qué pasó, a qué se originó, cómo se solucionó (o cómo se soluciona) y cuál es la corrección concreta**.

Se separan en tres grupos:

- **Parte A · Errores inesperados (defectos).** Comportamientos del sistema que no coinciden con el requisito o que impiden ejecutar el sistema.
- **Parte C · Errores documentados por el equipo.** Errores de configuración y de escritura de pruebas que Santiago registró mientras las construía, con su causa y solución.
- **Parte B · Errores esperados (controlados).** Errores que las pruebas provocan a propósito con entradas indebidas (campo vacío, texto en un monto, fecha incoherente…) y que el sistema debe rechazar con un mensaje claro.


---

## Resumen

| ID | Tipo | Severidad | RF afectados | Error | Estado |
|---|---|---|---|---|---|
| [E-01](#e-01) | Inesperado | **Alta (bloqueante)** | 02–07 | `getMovimientos` se exporta pero no existe: el backend no arranca | Guía lista, por aplicar |
| [E-02](#e-02) | Inesperado | Media | 26 | Período abierto el último día del mes con corte 1 da `fecha_fin = fecha_inicio` | Guía lista, por aplicar (hay prueba `it.failing`) |
| [E-03](#e-03) | Inesperado | Baja | 04, 06, 07, 26 | La web muestra «Error al conectar con el servidor» cuando el backend rechaza con 4xx | Guía lista, por aplicar |
| [E-04](#e-04) | Inesperado | Baja | 11, 24 | PDF: página en blanco, secciones sin leyenda «no disponible» e «ingresos por fuente» sin imprimir | Guía lista, por aplicar |
| [E-05](#e-05) | Inesperado | Baja | 07 | Número de cuotas «obligatorio» en el RF, pero opcional en backend y web | Requiere decisión |
| [E-06](#e-06) | Informativo | Informativa | 02, 03, 05 | Reglas que solo se validan en la web (monto mínimo 50, causa obligatoria, fecha no futura) | Requiere decisión |
| [E-07](#e-07) | Consolidación | Baja | 09 | El documento declara 4 pruebas de backend y el archivo solo contiene 2 (faltan CP-LOG-03 y CP-LOG-04) | Guía lista, por aplicar |
| [E-08](#e-08) | Consolidación | Baja | 12, 13 | Falta la prueba CP-PRE-02 y los documentos citan nombres de archivo distintos a los reales | Guía lista, por aplicar |
| [E-09](#e-09) | Consolidación | Baja | 25 | Las 5 pruebas móviles (Flutter) del RF-25 no venían en el material | Requiere el archivo |
| [E-10](#e-10) | Consolidación | Baja | 10, 15, 16, 19 | Las pruebas de David no usan Jest ni Vitest y dependen de su ubicación | Guía lista, por aplicar |
| [E-11](#e-11) | Inesperado | Media | 10, 15 | `SQL/supabase.sql` tiene una coma faltante: el script de David la corrige solo en su copia | Guía lista, por aplicar |
| [Parte C](#parte-c) | Documentado | — | 09, 12, 13, 25, 27, 28, 30, 31 | Errores de entorno y de escritura de pruebas, ya resueltos por Santiago | Resueltos |
| [Parte B](#parte-b) | Esperado | — | todos | Errores controlados provocados por entradas indebidas | Verificados por la suite final |

> Los IDs E-01 a E-06 corresponden a los hallazgos H-01 a H-06 del README anterior. E-07 a E-11 surgieron al consolidar las pruebas de Manuel, Santiago y David; no se modificó código de la aplicación, por lo que todas traen guía.

---

# Parte A · Errores inesperados

<a id="e-01"></a>
## E-01 · El backend no arranca: `getMovimientos is not defined`

| | |
|---|---|
| **Severidad** | Alta (bloqueante) |
| **RF afectados** | RF-02, 03, 04, 05, 06, 07 (todo lo que carga `movimientosController.js`) |
| **Dónde se detectó** | Al cargar las suites de backend: `ReferenceError: getMovimientos is not defined` |
| **Prueba que lo evidencia** | Todas las suites de `test/backend/rf02` a `rf07` (fallan al importar el controlador) |

**Qué pasó.** El módulo `movimientosController.js` exporta `getMovimientos` en el `module.exports` final, pero la función no está definida en el archivo. Al cargar el módulo Node lanza `ReferenceError`, por lo que el servidor no arranca y las pruebas de RF-02 a RF-07 no pueden cargar el controlador.

**Origen.** Regresión introducida después del 2026-11-08 (ese día la suite RF-02 pasaba 59/59). Lo más probable es que la función se borrara o renombrara durante una refactorización y no se quitara del export ni de la ruta `GET /api/movimientos`, que sigue apuntando a ella.

**Solución aplicada.** Para poder ejecutar las suites se usó una copia de trabajo con un stub (`const getMovimientos = async (req, res) => res.status(200).json([]);`). **Ese cambio no está en tu código**: qué debe devolver el listado general es una decisión tuya.

### Corrección (guía)

**Archivos afectados**

| Archivo | Qué cambiar |
|---|---|
| `Backend/src/controllers/movimientosController.js` | Definir `getMovimientos` antes del `module.exports` (línea ~1177) **o** quitarla del export |
| `Backend/src/routes/movimientosRoutes.js` | `GET /api/movimientos` (línea ~30): dejarla si se restaura la función; eliminarla si ya no se usa |
| `Frontend/src/services/api.js` | `getMovimientos`: eliminarla solo si se opta por quitar el endpoint |

**Opción A · restaurar la función** (si el frontend todavía usa el listado general):

```js
// Backend/src/controllers/movimientosController.js  (antes del module.exports)
const getMovimientos = async (req, res) => {
  try {
    // Usa el mismo origen del id de usuario que getIngresos / getGastos
    // (en las pruebas el id llega en el token JWT y se filtra por m.id_usuario).
    const { rows } = await pool.query(
      `SELECT * FROM movimientos WHERE id_usuario = $1 ORDER BY 1 DESC`,
      [req.user.id]            // <- ajusta a como lo leen tus otros controladores
    );
    return res.status(200).json(rows);
  } catch (error) {
    console.error("Error al obtener movimientos:", error);
    return res.status(500).json({ ok: false, mensaje: "Error al obtener los movimientos" });
  }
};
```

**Pasos**

1. Aplicar la opción A.
2. Comprobar que el módulo carga: `node -e "require('./src/controllers/movimientosController')"` desde `Backend/` (no debe lanzar error).
3. Arrancar el servidor y ejecutar `npx jest rf02 rf03 rf04 rf05 rf06 rf07`.
4. Resultado esperado: las 6 suites cargan y pasan.

---

<a id="e-02"></a>
## E-02 · Período con `fecha_fin` igual a `fecha_inicio` (RF-26.5)

| | |
|---|---|
| **Severidad** | Media |
| **RF afectado** | RF-26 |
| **Dónde se detectó** | Análisis de `calcularFechaFin` al escribir las pruebas de «abrir período» |
| **Prueba que lo evidencia** | B-26-13 (`it.failing`) «DEFECTO · RF-26.5 abrir el 30-nov con corte 1…» |

**Qué pasó.** Si una persona abre un período el último día del mes con día de corte 1 (por ejemplo el 30-nov-2026), `calcularFechaFin` devuelve `fecha_fin = fecha_inicio`. La tabla `periodos_presupuesto` tiene `CHECK (fecha_fin > fecha_inicio)`, así que el `INSERT` falla con el código `23514` y la API responde un 500 genérico.

**Origen.** La rama de recálculo de `calcularFechaFin` vuelve a producir el mismo día cuando la fecha de inicio ya es el día anterior al corte; además, el mapeo de errores de PostgreSQL no traduce el código `23514`, por lo que el usuario ve un error de servidor en lugar de un mensaje útil.

**Solución aplicada.** Se dejó una prueba `it.failing`: **pasa mientras el defecto exista** y se pondrá en rojo cuando se corrija, para recordar quitar la marca.

### Corrección (guía)

**Archivos afectados**

| Archivo | Qué cambiar |
|---|---|
| `Backend/src/controllers/PresupuestosController.js` | `calcularFechaFin`: garantizar que la fecha de fin sea estrictamente posterior a la de inicio |
| `Backend/src/service/validaciones.js` | (Opcional) mapear el código PostgreSQL `23514` a un 400 con mensaje claro |
| `test/backend/rf26/presupuestos.test.js` | Cambiar `it.failing(` por `it(` en la prueba «DEFECTO · RF-26.5…» |

**Código propuesto** (adáptalo a la convención que ya usa tu función para el fin de período):

```js
// PresupuestosController.js
function calcularFechaFin(inicio, diaCorte) {
  const ultimoDia = (anio, mes) => new Date(anio, mes + 1, 0).getDate();
  const corteEn = (anio, mes) =>
    new Date(anio, mes, Math.min(diaCorte, ultimoDia(anio, mes)));

  let fin = corteEn(inicio.getFullYear(), inicio.getMonth());
  // Si el corte de este mes ya pasó o es el mismo día, usar el del mes siguiente
  if (fin <= inicio) {
    fin = corteEn(inicio.getFullYear(), inicio.getMonth() + 1);
  }
  return fin;   // siempre > inicio
}
```

```js
// validaciones.js  (mapeo de errores de PostgreSQL, opcional)
case "23514":
  return { status: 400, mensaje: "Las fechas del período no son válidas (la fecha de fin debe ser posterior a la de inicio)" };
```

**Pasos**

1. Corregir `calcularFechaFin`.
2. En `test/backend/rf26/presupuestos.test.js`, cambiar `it.failing("DEFECTO · RF-26.5 …"` por `it("RF-26.5 · abrir el 30-nov con corte 1 da fecha_fin posterior al inicio"`.
3. Ejecutar `npx jest rf26` desde `Backend/`.
4. Resultado esperado: 23 pruebas aprobadas. Si la prueba `it.failing` sigue marcada y pasa a rojo, es la señal de que el defecto quedó corregido y falta solo quitar la marca.

---

<a id="e-03"></a>
## E-03 · La web oculta el motivo cuando el backend rechaza la operación

| | |
|---|---|
| **Severidad** | Baja |
| **RF afectados** | RF-04 (abonar ahorro), RF-06 (crear fondo), RF-07 (abonar deuda), RF-26 (crear perfil, abrir período) |
| **Dónde se detectó** | Pruebas «OBSERVACIÓN» del frontend |
| **Pruebas que lo evidencian** | F-04-06, F-06-03, F-07-05 y F-26-07 |

**Qué pasó.** Cuando el backend responde con un error controlado (400/409), por ejemplo «La meta de ahorro ya fue alcanzada» o «Ya tienes un período abierto», la pantalla muestra «Error al conectar con el servidor». El motivo real no llega a la persona.

**Origen.** Las funciones de `api.js` (`abonarAhorro`, `abonarDeuda`, `crearFondoEmergencia`, `crearPerfil`, `abrirPeriodo`) lanzan una excepción cuando `res.ok` es falso **sin conservar el mensaje del backend**, y las páginas capturan cualquier excepción como si fuera un fallo de red.

**Solución aplicada.** Quedó fijado el comportamiento actual en pruebas «OBSERVACIÓN» (no es un fallo de seguridad ni pierde datos; las validaciones previas de la web evitan la mayoría de estos casos).

### Corrección (guía)

**Archivos afectados**

| Archivo | Qué cambiar |
|---|---|
| `Frontend/src/services/api.js` | Las 5 funciones: leer el cuerpo de la respuesta y lanzar un error que conserve el mensaje |
| `Frontend/src/pages/ModuloAhorros.jsx`, `ModuloDeudas.jsx`, página del fondo de emergencia y de presupuestos | En el `catch`, mostrar el mensaje del backend cuando exista |
| Pruebas F-04-06, F-06-03, F-07-05, F-26-07 | Actualizar la expectativa |

**Código propuesto**

```js
// Frontend/src/services/api.js
export class ApiError extends Error {
  constructor(mensaje, status) { super(mensaje); this.status = status; }
}

// Ejemplo con abonarAhorro (repetir el patrón en las otras cuatro funciones)
export const abonarAhorro = async (id, datos) => {
  const res = await fetch(`${API_URL}/movimientos/ahorros/${id}/abonar`, { /* ...igual que hoy... */ });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.mensaje || "No se pudo completar la operación", res.status);
  return data;
};
```

```jsx
// En cada página, dentro del catch
} catch (e) {
  setError(e instanceof ApiError ? e.message : "Error al conectar con el servidor");
}
```

Así, un 400/409 muestra el motivo del backend y un fallo de red sigue mostrando «Error al conectar con el servidor».

**Pruebas a actualizar** (frontend). En cada prueba «OBSERVACIÓN» cambiar la expectativa y el nombre:

```diff
-  it("OBSERVACIÓN · si el backend rechaza el abono (HTTP 400), la web muestra un mensaje genérico", async () => {
+  it("si el backend rechaza el abono (HTTP 400), la web muestra el motivo", async () => {
     ...
-    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
+    expect(await screen.findByText("La meta de ahorro ya fue alcanzada")).toBeInTheDocument();
```

(Para fondo, deuda y período, el texto esperado es el `mensaje` que devuelve la simulación de cada prueba.) La prueba de «sin conexión» de cada RF no cambia.

**Verificación.** `npx vitest run test/frontend/rf04 rf06 rf07 rf26` desde `Frontend/`.

---

<a id="e-04"></a>
## E-04 · PDF web: página en blanco, secciones sin leyenda e «ingresos por fuente» sin imprimir

| | |
|---|---|
| **Severidad** | Baja |
| **RF afectados** | RF-24 (RF-24.5) y RF-11 (RF-11.6, RF-11.7) |
| **Dónde se detectó** | Pruebas del generador `generarreportepdf.js` |
| **Prueba que lo evidencia** | F-24-02 «OBSERVACIÓN · al omitir el presupuesto igual se añade su página…» (las otras dos observaciones están en el archivo de descartadas) |

**Qué pasó.** (a) Si no se elige un período de presupuesto, la sección 8 se omite pero igual se agrega su página: el PDF queda con 9 páginas y una en blanco (solo el pie «Página 8»). (b) Las secciones 2–5 (ingresos, gastos, ahorros, deudas) sin datos quedan solo con título; solo «Imprevistos» dice «No se registraron imprevistos durante el período.». (c) El informe consulta «ingresos por fuente» pero `generarIngresos` solo dibuja la tabla «por categoría».

**Origen.** (a) `addPage()` se ejecuta antes de comprobar si hay presupuesto. (b) Falta una leyenda común para secciones vacías (RF-24.5 pide indicarlas como no disponibles). (c) La tabla por fuente nunca se implementó en el generador.

**Solución aplicada.** Comportamiento actual fijado en pruebas «OBSERVACIÓN».

### Corrección (guía)

**Archivo afectado:** `Frontend/src/utils/generarreportepdf.js`.

```js
// (a) Agregar la página solo si hay presupuesto
if (informe.presupuesto) {
  doc.addPage();
  generarPresupuesto(doc, informe.presupuesto);
}

// (b) Leyenda para secciones sin datos (usar en ingresos, gastos, ahorros y deudas)
const sinDatos = (doc, y) => {
  doc.setFontSize(10);
  doc.text("No hay información disponible para este período.", MARGEN, y);
};
// ...dentro de cada generarX:  if (!filas.length) return sinDatos(doc, y);

// (c) En generarIngresos, después de la tabla por categoría, agregar la tabla «por fuente»
//     con informe.ingresosPorFuente (mismo helper de tabla que usa «por categoría»).
```

**Pruebas a actualizar.** En `test/frontend/rf24/generarReportePDF.test.js`: en la prueba de la página en blanco cambiar `toBe(9)` por `toBe(8)` y quitar la aserción de «Página 8» repetida; renombrarla sin «OBSERVACIÓN». Si se implementa (b) o (c), se pueden recuperar y actualizar las pruebas equivalentes desde `_descartadas/pruebas_descartadas_frontend.jsx` (sección RF-24).

**Verificación.** `npx vitest run test/frontend/rf24` desde `Frontend/`.

---

<a id="e-05"></a>
## E-05 · Número de cuotas «obligatorio» en el RF pero opcional en el sistema (RF-07)

| | |
|---|---|
| **Severidad** | Baja · **requiere decisión** |
| **RF afectado** | RF-07 (RF-07.3) |
| **Dónde se detectó** | Revisión del requisito frente al comportamiento del backend y del formulario |
| **Prueba que lo evidencia** | Las pruebas de «pago único» (en descartadas); B-07-04 / F-07 rechazan solo valores inválidos |

**Qué pasó.** El RF dice que las cuotas son obligatorias y mayores que cero, pero backend y web aceptan dejarlas vacías: se guarda `null` y la deuda se trata como «Pago único».

**Origen.** Diferencia entre el requisito escrito y una decisión de diseño posterior (permitir pagos únicos) que no se reflejó en el documento.

**Solución aplicada.** Las pruebas fijan el comportamiento actual (vacío = pago único; 0, negativos, decimales y texto se rechazan).

### Corrección (guía) · elegir una opción

**Opción A · ajustar el RF (recomendada si el pago único es intencional).** Cambiar RF-07.3 a: «El número de cuotas, si se indica, debe ser un entero mayor que cero; si se omite, la deuda es de pago único». No hay que tocar código ni pruebas.

**Opción B · hacer la cuota obligatoria.**

| Archivo | Cambio |
|---|---|
| `Backend/src/controllers/movimientosController.js` (`crearMovimiento`, subtipo Deuda) | Rechazar `cuotas` vacío con 400 |
| `Frontend/src/components/Modalnuevomovimiento.jsx` | Validar el campo antes de enviar |

```js
if (subtipo === "Deuda" && (cuotas === undefined || cuotas === null || String(cuotas).trim() === "")) {
  return res.status(400).json({ ok: false, mensaje: "El número de cuotas es obligatorio" });
}
```

Con la opción B, recuperar de descartadas las pruebas de «pago único» y reemplazarlas por pruebas que esperen 400 y el mensaje anterior.

---

<a id="e-06"></a>
## E-06 · Reglas que solo existen en la web

| | |
|---|---|
| **Severidad** | Informativa · **requiere decisión** |
| **RF afectados** | RF-02 (fecha no futura), RF-03 (monto mínimo 50), RF-05 (causa obligatoria) |
| **Dónde se detectó** | Comparando las pruebas de frontend con las de backend |
| **Pruebas que lo evidencian** | B-03-03 («el mínimo de 50 NO se exige en el backend»), F-03-02, F-02-03, F-05-03 |

**Qué pasó.** Si alguien llama a la API directamente (Postman, otra app) puede registrar un gasto de 10, un imprevisto sin causa o un ingreso con fecha futura; solo el formulario web lo impide.

**Origen.** Las reglas se implementaron únicamente en `Frontend/src/utils/validaciones.js` y en los formularios. El RF-03.2 lo declara explícitamente como regla «(web)», por lo que no es un incumplimiento; las otras dos no figuran en los RF.

**Solución aplicada.** Las pruebas documentan la diferencia (la B-03-03 afirma que el backend acepta montos menores a 50).

### Corrección (guía) · solo si decides validar también en el servidor

| Archivo | Cambio |
|---|---|
| `Backend/src/service/validaciones.js` | Agregar las validaciones |
| `Backend/src/controllers/movimientosController.js` | Usarlas en `crearMovimiento` y en las rutas de edición |
| `test/backend/rf03/gastos.test.js` | Actualizar B-03-03 |

```js
// validaciones.js
const MONTO_MINIMO_GASTO = 50;
function validarMontoMinimoGasto(monto) {
  return Number(monto) >= MONTO_MINIMO_GASTO
    ? null
    : `El monto debe ser de al menos ${MONTO_MINIMO_GASTO}`;
}
```

```js
// crearMovimiento (subtipo Gasto)
const errMin = validarMontoMinimoGasto(monto);
if (errMin) return res.status(400).json({ ok: false, mensaje: errMin });
```

```diff
 // test/backend/rf03/gastos.test.js
-it("RF-03.2 · el mínimo de 50 NO se exige en el backend (solo en el formulario web)", ...
+it("RF-03.2 · un gasto menor a 50 → 400 sin abrir conexión", async () => {
+  const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido({ monto: 10 }));
+  expect(res.status).toBe(400);
+  expect(pool.connect).not.toHaveBeenCalled();
+});
```

Hacer lo mismo para «causa obligatoria» (imprevistos) y «fecha no futura» (ingresos) según lo que decidas.

---


## E-07 · RF-09 declara más pruebas de backend de las que tiene el archivo
<a id="e-07"></a>

| | |
|---|---|
| **RF** | RF-09 · Iniciar sesión |
| **Severidad** | Baja (documentación sin respaldo en código) |
| **Dónde se ve** | `RF09.md` §4.3 vs `test/backend/rf09/rf-09-login.test.js` |

**Qué pasó.** El documento original de Santiago declaraba 6 pruebas aprobadas (4 backend + 2 frontend). El archivo de backend solo contiene 2 (`CP-LOG-01` y `CP-LOG-02`); `CP-LOG-03` (ruta protegida sin token → 401 «Acceso denegado, token no proporcionado») y `CP-LOG-04` (token inválido → 401 «Token inválido o expirado») no tienen código en la entrega.

**Origen.** Probablemente están en otro archivo que no se entregó, o el documento se escribió antes de eliminarlas. No se puede saber con el material recibido.

**Solución aplicada.** En esta consolidación el anexo `RF09.md` cuenta **4 pruebas** (las que existen) y lista las otras 2 como «sin código en la entrega».

### Corrección (guía)

Agregar las dos pruebas al final del `describe` de `test/backend/rf09/rf-09-login.test.js`. Reemplace `RUTA_PROTEGIDA` por una ruta real que use `verifyToken` (por ejemplo la de contador de notificaciones del RF-13):

```js
it('Debería rechazar una ruta protegida sin token', async () => {
  const res = await request(app).get('RUTA_PROTEGIDA');
  expect(res.status).toBe(401);
  expect(res.body.message).toMatch(/token no proporcionado/i);
});

it('Debería rechazar una ruta protegida con token inválido', async () => {
  const res = await request(app).get('RUTA_PROTEGIDA').set('Authorization', 'Bearer token-falso');
  expect(res.status).toBe(401);
  expect(res.body.message).toMatch(/token inválido o expirado/i);
});
```

Verificación: `npx jest rf09`. Después, sumar 2 al conteo de `RF09.md` (de 4 a 6). Antes confirme el nombre del campo del mensaje (`message` o `error`) en el middleware.

---

## E-08 · RF-12 y RF-13: prueba faltante y nombres de archivo distintos a los reales
<a id="e-08"></a>

| | |
|---|---|
| **RF** | RF-12 · Alertas y presupuesto · RF-13 · Notificaciones |
| **Severidad** | Baja |
| **Dónde se ve** | Documentos originales de Santiago vs archivos entregados |

**Qué pasó.**
- RF-12 declaraba 3 pruebas (CP-PRE-01 a 03) y dejaba **pendiente la evidencia de CP-PRE-02** (renderizar las preferencias de notificación); el archivo de frontend solo contiene CP-PRE-03.
- Los documentos citaban `src/tests/rf-12-preferenciasFront.test.jsx` y `rf-13-notifiacionesFront.test.jsx` (con errata) y `test/backend/rf13/notificaciones.test.js`; los archivos reales son `rf-12-alertasFront.test.jsx`, `rf-13-notificacionesFront.test.jsx` y `rf-13-notificaciones.test.js`.

**Origen.** Los archivos se renombraron o se escribió el documento antes de fijar los nombres; CP-PRE-02 nunca se ejecutó o se perdió.

**Solución aplicada.** Los anexos `RF12.md` y `RF13.md` usan las rutas reales de la estructura unificada; CP-PRE-02 queda en la tabla «sin código en la entrega».

### Corrección (guía)

Agregar en `test/frontend/rf12/rf-12-alertasFront.test.jsx`, junto a la prueba existente (reutilice sus mocks de `api` y `ToastContext`; ajuste los textos a los del componente `Preferenciasnotificaciones.jsx`):

```jsx
it('debe renderizar los switches con las preferencias obtenidas de la API', async () => {
  render(<PreferenciasNotificacion />);
  const switches = await screen.findAllByRole('checkbox');
  expect(switches.length).toBeGreaterThan(0);
});
```

Verificación: `npx vitest run test/frontend/rf12`.

---

## E-09 · RF-25: las pruebas de la app móvil no venían en el material
<a id="e-09"></a>

| | |
|---|---|
| **RF** | RF-25 · Calendario financiero (móvil) |
| **Severidad** | Baja |

**Qué pasó.** El documento de Santiago declara 6 pruebas aprobadas (1 backend + 5 de la app móvil en Flutter: CP-CAL-02 a 06). En el material solo está la de backend; no hay archivos `.dart`.

**Origen.** Las pruebas de Flutter viven en el proyecto móvil, que no se entregó.

**Solución aplicada.** `RF25.md` consolida 1 prueba (backend) y lista las 5 móviles como «sin código en la entrega»; no se contabilizan en los totales.

### Corrección (guía)

Pedir a Santiago el archivo de prueba del calendario (el documento cita `test/.../calendario_screen_test.dart` con import relativo `../../lib/screens/calendario/calendario_screen.dart`) y guardarlo en `test/movil/rf25/`. Cuando exista, agregarlo a `RF25.md` §4 y actualizar los totales. Comando de referencia: `flutter test test/movil/rf25`.

---

## E-10 · Pruebas de David: no usan Jest ni Vitest y dependen de su ubicación
<a id="e-10"></a>

| | |
|---|---|
| **RF** | RF-10, RF-15, RF-16 y RF-19 |
| **Severidad** | Baja (afecta la ejecución unificada, no el resultado) |

**Qué pasó.** Las pruebas de David son scripts de Node (`.cjs`) y un archivo `node:test`. Se comprobó por lectura que:
- usan rutas relativas a `Backend/tests/` (`../src/routes/...`, `../../SQL/supabase.sql`) y a `Frontend/` (`./src/...`), por lo que **fallan si se ejecutan desde `test/`**;
- `rf10-rf15-integration.cjs` importa `./rf19-fixture.cjs`, por eso los cinco archivos de backend van en una sola carpeta;
- `rf16.test.js` termina en `.test.js`: `npx vitest run` lo recogería y fallaría, porque usa `node:test` y `await` de nivel superior;
- necesitan la dependencia de desarrollo `embedded-postgres`.

**Origen.** Se escribieron para ejecutarse con `node` directamente, fuera de las suites del proyecto.

**Solución aplicada.** Se conservaron sin cambios en `test/backend/rf10-rf15-rf19/` y `test/frontend/rf16/`, y se documentó cómo copiarlos y ejecutarlos (README, «Scripts de David»).

### Corrección (guía)

1. **Excluir `rf16` de Vitest** en `Frontend/vite.config.js` (dentro del bloque `test`):

```js
import { configDefaults } from 'vitest/config';
// ...
test: {
  exclude: [...configDefaults.exclude, '**/test/frontend/rf16/**'],
}
```

2. **Ejecución** según el README: copiar a `Backend/tests/` y `Frontend/tests/` y correr con `node`.
3. **Alternativa a largo plazo** (si se quiere unificar): convertirlos a Jest/Vitest cambiando `check(...)` por `it(...)` y las rutas por `../../../Backend/...`. Esto sí modifica su código, por eso no se hizo.

---

## E-11 · `SQL/supabase.sql`: coma faltante en una tabla
<a id="e-11"></a>

| | |
|---|---|
| **RF** | RF-10 · Gestionar dependientes y RF-15 · Gestionar categorías (cualquier prueba que cree el esquema) |
| **Severidad** | Media (el esquema no se crea tal cual desde cero) |
| **Dónde se ve** | `rf10-rf15-integration.cjs`, al construir el esquema |

**Qué pasó.** El script de David crea el esquema ejecutando los `CREATE TABLE` de `SQL/supabase.sql`, pero antes sustituye `fecha_eliminacion_programada TIMESTAMP NULL` por `fecha_eliminacion_programada TIMESTAMP NULL,` y lo comenta así: «solo la copia aislada: el error del SQL original ya está documentado». Es decir, en el SQL original a esa columna le falta la coma cuando va seguida de otra definición.

**Origen.** Error de sintaxis en el archivo SQL (columna agregada al final de la tabla sin completar la anterior). Se deduce del reemplazo del script; no se tuvo el SQL.

**Solución aplicada.** Solo en la copia temporal del script; el archivo del proyecto no se tocó.

### Corrección (guía)

En `SQL/supabase.sql`, en el `CREATE TABLE` que contiene la columna `fecha_eliminacion_programada` (probablemente `usuarios`), agregar la coma si la columna no es la última de la definición:

```sql
fecha_eliminacion_programada TIMESTAMP NULL,   -- ← coma
```

Verificación: ejecutar el SQL completo en una base vacía y correr `node tests/rf10-rf15-integration.cjs`; luego se puede borrar el `.replace(...)` del script.

---

<a id="parte-b"></a>
# Parte B · Errores esperados (controlados)

Son los errores que la suite final **provoca a propósito** simulando fallos humanos. En todos el comportamiento correcto es que el sistema **rechace la operación con un mensaje claro y no toque la base de datos** (o la revierta). Cada fila es una prueba aprobada de la suite final.

### RF-02 · Gestionar ingresos

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-02-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-02-03 | Backend | monto vacío | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-02-04 | Backend | monto no numérico | 400 sin abrir conexión a la BD | Carácter indebido (texto en campo numérico) |
| B-02-05 | Backend | fecha con formato incorrecto | 400 sin abrir conexión a la BD | Fecha o día mal digitado / incoherente |
| B-02-06 | Backend | devuelve el listado y filtra por el usuario del token | — | Sesión vencida / token manipulado |
| B-02-07 | Backend | ingreso inexistente o de otro usuario | 404 y no recalcula | Recurso ajeno, inexistente o sin crear |
| B-02-08 | Backend | monto ausente | 400 sin consultar la BD | Campo omitido o en blanco |
| B-02-09 | Backend | fecha inválida | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-02-11 | Backend | ingreso inexistente o de otro usuario | 404, ROLLBACK y sin DELETE | Recurso ajeno, inexistente o sin crear |
| B-02-12 | Backend | id de ruta inválido (abc) | 400 sin abrir conexión | Carácter indebido (texto en campo numérico) |
| F-02-01 | Frontend | el campo monto es obligatorio | 'El monto es obligatorio' y no envía | Campo omitido o en blanco |
| F-02-02 | Frontend | RF-02.1 monto negativo | error y no envía | Valor fuera de rango o regla de negocio |
| F-02-03 | Frontend | fecha futura | 'La fecha no puede ser futura' | Fecha o día mal digitado / incoherente |
| F-02-04 | Frontend | sin conexión | 'Error al conectar con el servidor' | Sin conexión |
| F-02-05 | Frontend | Cancelar no elimina nada | — | Usuario se arrepiente |

### RF-03 · Gestionar gastos

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-03-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-03-03 | Backend | RF-03.2 · el mínimo de 50 NO se exige en el backend (solo en el formulario web) | — | Valor fuera de rango o regla de negocio |
| B-03-04 | Backend | monto vacío | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-03-05 | Backend | monto no numérico | 400 sin abrir conexión a la BD | Carácter indebido (texto en campo numérico) |
| B-03-06 | Backend | RF-03.3 · categoría inexistente (FK 23503) | 400 con ROLLBACK | Recurso ajeno, inexistente o sin crear |
| B-03-07 | Backend | devuelve el listado del usuario ordenado por fecha descendente | — | Fecha o día mal digitado / incoherente |
| B-03-08 | Backend | gasto inexistente o de otro usuario | 404 y no evalúa el umbral | Recurso ajeno, inexistente o sin crear |
| B-03-09 | Backend | monto no numérico | 400 sin consultar la BD | Carácter indebido (texto en campo numérico) |
| B-03-10 | Backend | fecha inválida | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-03-12 | Backend | gasto inexistente o de otro usuario | 404, ROLLBACK y no borra nada | Recurso ajeno, inexistente o sin crear |
| B-03-13 | Backend | id de ruta inválido (abc) | 400 sin abrir conexión | Carácter indebido (texto en campo numérico) |
| F-03-01 | Frontend | RF-03.2 · monto vacío | 'El monto es obligatorio' y no envía nada | Campo omitido o en blanco |
| F-03-02 | Frontend | RF-03.2 monto 49 (menor al mínimo) | error y no envía | Valor fuera de rango o regla de negocio |
| F-03-03 | Frontend | una fecha futura | 'La fecha no puede ser futura' | Fecha o día mal digitado / incoherente |
| F-03-05 | Frontend | si falla la conexión, informa 'Error al conectar con el servidor' | — | Sin conexión |
| F-03-06 | Frontend | Cancelar en la confirmación no elimina nada | — | Usuario se arrepiente |

### RF-04 · Gestionar ahorros

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-04-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-04-03 | Backend | RF-04.1 monto objetivo vacío | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-04-04 | Backend | nombre de meta solo espacios | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-04-05 | Backend | fecha meta inválida | 400 sin abrir conexión a la BD | Fecha o día mal digitado / incoherente |
| B-04-07 | Backend | RF-04.1 · el nuevo monto objetivo no puede ser menor al acumulado | 400 | Valor fuera de rango o regla de negocio |
| B-04-08 | Backend | RF-04.5 fecha meta anterior a fecha de registro | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-04-10 | Backend | meta inexistente o de otro usuario | 404 y ROLLBACK | Recurso ajeno, inexistente o sin crear |
| B-04-12 | Backend | RF-04.3 · abono mayor al monto restante | 400 con el máximo permitido y ROLLBACK | Valor fuera de rango o regla de negocio |
| B-04-13 | Backend | RF-04.4 · meta ya alcanzada | 400 y no registra el abono | Acción repetida o fuera de turno |
| B-04-14 | Backend | meta inexistente o de otro usuario | 404 y ROLLBACK | Recurso ajeno, inexistente o sin crear |
| B-04-15 | Backend | RF-04.2 monto negativo | 400 sin abrir conexión | Valor fuera de rango o regla de negocio |
| B-04-16 | Backend | monto no numérico | 400 sin abrir conexión | Carácter indebido (texto en campo numérico) |
| F-04-01 | Frontend | RF-04.1 · monto objetivo vacío | 'El monto es obligatorio' | Campo omitido o en blanco |
| F-04-02 | Frontend | nombre de meta vacío | error y no envía | Campo omitido o en blanco |
| F-04-03 | Frontend | RF-04.5 fecha meta anterior a la de registro | error y no envía | Fecha o día mal digitado / incoherente |
| F-04-04 | Frontend | RF-04.2 negativo | error y no llama al servidor | Valor fuera de rango o regla de negocio |
| F-04-05 | Frontend | RF-04.3 mayor al cupo disponible | error y no llama al servidor | Valor fuera de rango o regla de negocio |
| F-04-06 | Frontend | OBSERVACIÓN · si el backend rechaza el abono (HTTP 400), la web muestra un mensaje genérico | — | Valor fuera de rango o regla de negocio |
| F-04-07 | Frontend | Cancelar no elimina nada | — | Usuario se arrepiente |

### RF-05 · Gestionar imprevistos

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-05-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-05-03 | Backend | monto vacío | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-05-04 | Backend | monto no numérico | 400 sin abrir conexión a la BD | Carácter indebido (texto en campo numérico) |
| B-05-05 | Backend | fecha con formato incorrecto | 400 sin abrir conexión a la BD | Fecha o día mal digitado / incoherente |
| B-05-08 | Backend | imprevisto inexistente o de otro usuario | 404 y no reevalúa | Recurso ajeno, inexistente o sin crear |
| B-05-09 | Backend | monto no numérico | 400 sin consultar la BD | Carácter indebido (texto en campo numérico) |
| B-05-10 | Backend | fecha inválida | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-05-12 | Backend | imprevisto inexistente o de otro usuario | 404, ROLLBACK y sin borrados | Recurso ajeno, inexistente o sin crear |
| F-05-01 | Frontend | el campo monto es obligatorio | 'El monto es obligatorio' y no envía | Campo omitido o en blanco |
| F-05-02 | Frontend | RF-05.1 monto negativo | error y no envía | Valor fuera de rango o regla de negocio |
| F-05-03 | Frontend | causa vacía | error y no envía | Campo omitido o en blanco |
| F-05-04 | Frontend | fecha futura | 'La fecha no puede ser futura' | Fecha o día mal digitado / incoherente |
| F-05-05 | Frontend | sin conexión | 'Error al conectar con el servidor' | Sin conexión |
| F-05-06 | Frontend | Cancelar no elimina nada | — | Usuario se arrepiente |

### RF-06 · Gestionar fondo de emergencia

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-06-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-06-03 | Backend | usuario sin fondo | 404 con mensaje claro | Recurso ajeno, inexistente o sin crear |
| B-06-04 | Backend | RF-06.2 meta negativa | 400 sin consultar la BD | Valor fuera de rango o regla de negocio |
| B-06-05 | Backend | meta no numérica | 400 sin consultar la BD | Carácter indebido (texto en campo numérico) |
| B-06-06 | Backend | RF-06.1 · el usuario ya tiene fondo (UNIQUE 23505) | 409 | Acción repetida o fuera de turno |
| B-06-07 | Backend | meta vacía | 400 sin consultar la BD | Campo omitido o en blanco |
| B-06-09 | Backend | RF-06.3 monto negativo | 400 sin abrir conexión | Valor fuera de rango o regla de negocio |
| B-06-10 | Backend | monto no numérico | 400 sin abrir conexión | Carácter indebido (texto en campo numérico) |
| B-06-11 | Backend | RF-06.4 · retiro mayor al saldo | 400, ROLLBACK y no registra nada | Valor fuera de rango o regla de negocio |
| B-06-12 | Backend | fondo sin saldo (0) | cualquier retiro se rechaza | Valor fuera de rango o regla de negocio |
| F-06-01 | Frontend | RF-06.2 · meta vacía | 'La meta es obligatorio' y no llama al servidor | Recurso ajeno, inexistente o sin crear |
| F-06-02 | Frontend | RF-06.2 · meta negativa | error y no llama al servidor | Recurso ajeno, inexistente o sin crear |
| F-06-03 | Frontend | OBSERVACIÓN · si el backend responde 409 (ya existe), la web muestra un mensaje genérico | crear fondo | Recurso ajeno, inexistente o sin crear |
| F-06-04 | Frontend | RF-06.3 · monto -100 | 'El monto debe ser mayor a 0' | Valor fuera de rango o regla de negocio |
| F-06-05 | Frontend | RF-06.4 · retiro mayor al saldo | 'El retiro no puede ser mayor al saldo disponible' sin llamar al servidor | Valor fuera de rango o regla de negocio |

### RF-07 · Gestionar deudas

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-07-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-07-03 | Backend | RF-07.1 fuente solo espacios | 400 sin abrir conexión a la BD | Campo omitido o en blanco |
| B-07-04 | Backend | RF-07.3 cuotas no numéricas | 400 sin abrir conexión a la BD | Carácter indebido (texto en campo numérico) |
| B-07-05 | Backend | fecha de inicio inválida | 400 sin abrir conexión a la BD | Fecha o día mal digitado / incoherente |
| B-07-08 | Backend | deuda inexistente o de otro usuario | 404 | Recurso ajeno, inexistente o sin crear |
| B-07-09 | Backend | RF-07.7 fecha de fin anterior a la de inicio | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-07-11 | Backend | deuda inexistente o de otro usuario | 404, ROLLBACK y sin borrados | Recurso ajeno, inexistente o sin crear |
| B-07-13 | Backend | RF-07.6 · deuda ya pagada | 409 y no registra el pago | Acción repetida o fuera de turno |
| B-07-14 | Backend | RF-07.4 · pagar más cuotas de las que quedan | 400 indicando las pendientes | Valor fuera de rango o regla de negocio |
| B-07-15 | Backend | RF-07.5 cuotas = 0 (menos de una cuota) | 400 sin abrir conexión | Valor fuera de rango o regla de negocio |
| B-07-16 | Backend | cuotas no numéricas | 400 sin abrir conexión | Carácter indebido (texto en campo numérico) |
| F-07-01 | Frontend | RF-07.2 · monto vacío | 'El monto es obligatorio' | Campo omitido o en blanco |
| F-07-02 | Frontend | RF-07.1 fuente vacía | error y no envía | Campo omitido o en blanco |
| F-07-03 | Frontend | RF-07.7 fecha de fin anterior a la de inicio | error y no envía | Fecha o día mal digitado / incoherente |
| F-07-04 | Frontend | RF-07.4 más cuotas de las pendientes (10 > 9) | error y no llama al servidor | Valor fuera de rango o regla de negocio |
| F-07-06 | Frontend | Cancelar no elimina nada | — | Usuario se arrepiente |

### RF-11 · Generar reportes financieros

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-11-01 | Backend | sesión vencida o token manipulado: todos los reportes responden 401 sin consultar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-11-02 | Backend | sin parámetros | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-11-03 | Backend | formato incorrecto (DD/MM/AAAA) | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-11-04 | Backend | inicio posterior al fin | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-11-06 | Backend | RF-11.6 · sin información registrada todas las secciones salen en 0 (no falla) | — | Campo omitido o en blanco |
| B-11-08 | Backend | los gastos sin categoría se agrupan como 'Sin categoría' (id 0) | — | Valor fuera de rango o regla de negocio |
| B-11-09 | Backend | usuario sin fondo | 404 (el informe completo lo tolera, ver RF-11.5) | Recurso ajeno, inexistente o sin crear |
| B-11-11 | Backend | compara lo planeado con lo ejecutado por módulo usando las fechas del período | — | Fecha o día mal digitado / incoherente |
| B-11-12 | Backend | período inexistente o de otro usuario | 404 | Recurso ajeno, inexistente o sin crear |
| B-11-13 | Backend | id_periodo inválido (abc) | 400 sin consultar la BD | Carácter indebido (texto en campo numérico) |
| B-11-14 | Backend | un rango mayor a 1830 días | 400 (protege la BD) y no consulta | Valor fuera de rango o regla de negocio |
| F-11-02 | Frontend | RF-11.2 · sin fechas | pide seleccionar inicio y fin y no consulta nada | Fecha o día mal digitado / incoherente |
| F-11-03 | Frontend | RF-11.2 · fecha de inicio posterior a la de fin | error y no consulta | Fecha o día mal digitado / incoherente |
| F-11-04 | Frontend | rango mayor a 5 años (1830 días) | error y no consulta | Valor fuera de rango o regla de negocio |

### RF-24 · Exportación nativa de reportes financieros (PDF)

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-24-04 | Backend | usuario sin fondo de emergencia: el reporte del rango responde 404 controlado (el PDF lo marca como no disponible) | — | Recurso ajeno, inexistente o sin crear |
| B-24-06 | Backend | sin sesión (token ausente) ningún dato se entrega | 401 | Sesión vencida / token manipulado |
| F-24-01 | Frontend | sin información | lanza 'No existe información para generar el informe.' y no crea documento | Campo omitido o en blanco |
| F-24-03 | Frontend | RF-24.6 · sin fondo de emergencia (secciones en null) genera el PDF igualmente | — | Recurso ajeno, inexistente o sin crear |

### RF-26 · Gestionar presupuestos y períodos presupuestales

| Prueba | Capa | Qué hizo la persona (entrada indebida) | Cómo responde el sistema | Tipo |
|---|---|---|---|---|
| B-26-01 | Backend | sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD | 401 en todas las rutas (sin token y con token inválido), sin consultar la BD | Sesión vencida / token manipulado |
| B-26-03 | Backend | día 32 | 400 sin consultar la BD | Fecha o día mal digitado / incoherente |
| B-26-04 | Backend | suma 99 | 400 con la suma actual en el mensaje | Valor fuera de rango o regla de negocio |
| B-26-05 | Backend | nombre solo espacios | 400 | Campo omitido o en blanco |
| B-26-08 | Backend | con un período abierto asociado | 409 y no actualiza | Acción repetida o fuera de turno |
| B-26-09 | Backend | perfil activo | 409 y no lo elimina | Acción repetida o fuera de turno |
| B-26-11 | Backend | con un período abierto | 409 y no cambia el perfil activo | Acción repetida o fuera de turno |
| B-26-13 | Backend | DEFECTO · RF-26.5 abrir el 30-nov con corte 1 debe dar fecha_fin posterior al inicio | `it.failing`: aprobada mientras exista el defecto E-02; al corregirlo se pondrá en rojo y se quita la marca | Fecha o día mal digitado / incoherente |
| B-26-14 | Backend | RF-26.6 · sin perfil activo | 400 y no inserta | Recurso ajeno, inexistente o sin crear |
| B-26-15 | Backend | ya existe un período abierto | 409 y no inserta | Acción repetida o fuera de turno |
| B-26-16 | Backend | ingreso estimado vacío | 400 sin consultar la BD | Campo omitido o en blanco |
| B-26-18 | Backend | sin período abierto | 404 y no actualiza | Recurso ajeno, inexistente o sin crear |
| B-26-19 | Backend | RF-26.8 · por defecto pagina 1 con 10 registros (offset 0) | — | Valor fuera de rango o regla de negocio |
| B-26-21 | Backend | sin período activo | 404 y no actualiza | Recurso ajeno, inexistente o sin crear |
| B-26-22 | Backend | ingreso negativo | 400 sin consultar la BD | Valor fuera de rango o regla de negocio |
| B-26-23 | Backend | recalcula el ingreso real sumando los ingresos dentro del rango del período abierto | — | Acción repetida o fuera de turno |
| F-26-02 | Frontend | RF-26.4 · el día de corte se limita a 1–31 mientras se escribe | — | Fecha o día mal digitado / incoherente |
| F-26-03 | Frontend | el nombre es obligatorio | 'El nombre del perfil es obligatorio' y no envía | Campo omitido o en blanco |
| F-26-04 | Frontend | con un período abierto pide confirmar 'cerrar período y cambiar' antes de activar | — | Acción repetida o fuera de turno |
| F-26-05 | Frontend | ingreso estimado vacío | error y no llama al servidor | Campo omitido o en blanco |
| F-26-06 | Frontend | ingreso estimado negativo | error y no llama al servidor | Valor fuera de rango o regla de negocio |
| F-26-07 | Frontend | OBSERVACIÓN · si el backend responde 409 (ya hay período abierto), la web muestra un mensaje genérico | — | Acción repetida o fuera de turno |

---


<a id="parte-c"></a>
# Parte C · Errores documentados por el equipo

Errores que **Santiago** registró al construir y ejecutar sus pruebas (RF-09, 12, 13, 25, 27, 28, 30 y 31). Son de entorno y de escritura de pruebas, no del sistema, y están resueltos. Manuel y David no entregaron un registro de errores propio. Se copian sin modificar de los documentos originales (17 errores).

| ID | RF | Fecha | Descripción | Causa raíz | Solución aplicada | Estado |
|---|---|---|---|---|---|---|
| ERR-LOG-01 | RF-09 | 2026-11-15 | Error de CORS al intentar iniciar sesión desde AWS. | El backend desplegado en Render no tenía permitida la IP elástica de AWS en su configuración de CORS. | Se agregó `http://52.45.67.160` al arreglo de orígenes permitidos en `app.js`. | Resuelto |
| ERR-LOG-02 | RF-09 | 2026-11-18 | El frontend realizaba solicitudes al backend de otro integrante (`pkj9`) en lugar de utilizar el propio (`gia9`). | La URL de la API estaba definida directamente en el código de React. | Se actualizó la URL en `api.js` y se recompiló el frontend para su despliegue en AWS. | Resuelto |
| ERR-LOG-03 | RF-09 | 2026-11-20 | Error `Cannot find module 'firebase-admin'` al ejecutar las pruebas de Jest. | El archivo `firebase.js` intentaba acceder a la variable `FIREBASE_SERVICE_ACCOUNT`, que no estaba disponible en el entorno de pruebas. | Se utilizó `jest.mock()` para simular el servicio de Firebase en el archivo de pruebas. | Resuelto |
| ERR-LOG-04 | RF-09 | 2026-11-25 | Error `Invalid Chai property: toBeInTheDocument` durante la ejecución de Vitest. | La librería `jest-dom` no estaba configurada correctamente en el entorno de Vitest. | Se importó correctamente `@testing-library/jest-dom/vitest`. | Resuelto |
| ERR-LOG-05 | RF-09 | 2026-11-28 | Error `Unexpected token '<'` al ejecutar las pruebas desde la terminal de VS Code. | La ejecución estaba utilizando una resolución incorrecta del comando de pruebas, en lugar de utilizar la configuración de Vitest para procesar el archivo JSX. | Se ejecutó el comando mediante `npm test` y se limpiaron las dependencias de `node_modules`. | Resuelto |
| ERR-PRE-01 | RF-12 | 2026-11-30 | Error al buscar elementos en el DOM debido a la existencia de múltiples formularios. | El componente renderizaba simultáneamente los formularios de Login y Registro, generando coincidencias múltiples en las consultas del DOM. | Se utilizaron los identificadores específicos de los campos de entrada para localizar los elementos correspondientes. | Resuelto |
| ERR-PRE-02 | RF-12 | 2026-11-30 | Error `Invalid Chai property: toBeInTheDocument`. | La librería `jest-dom` no estaba cargada correctamente en el entorno de Vitest. | Se agregó la importación `import '@testing-library/jest-dom/vitest'` para habilitar los matchers de Testing Library. | Resuelto |
| ERR-NOT-01 | RF-13 | 2026-11-30 | Error `document is not defined` durante la ejecución de Vitest. | El entorno de pruebas no tenía configurado un entorno que simulara las funcionalidades del navegador. | Se configuró `@vitest-environment jsdom` en la cabecera del archivo de pruebas. | Resuelto |
| ERR-NOT-02 | RF-13 | 2026-11-30 | Error `Invalid Chai property: toBeInTheDocument`. | La librería `jest-dom` no estaba cargada correctamente en el entorno de Vitest. | Se agregó la importación `import '@testing-library/jest-dom/vitest'` para habilitar los matchers de Testing Library. | Resuelto |
| ERR-DASH-01 | RF-27 | — | El componente no renderizaba correctamente los gráficos durante las pruebas. | Recharts requiere dimensiones del contenedor que el entorno `jsdom` no proporciona de manera predeterminada. | Se simuló el componente `ResponsiveContainer` o se limitaron las verificaciones a los textos de los totales financieros. | Resuelto |
| ERR-DASH-02 | RF-27 | — | Error de CORS al consultar el backend desde producción. | La IP de AWS no se encontraba autorizada en la configuración CORS del backend. | Se agregó la IP correspondiente al arreglo de orígenes permitidos en `app.js`. | Resuelto |
| ERR-HIS-01 | RF-28 | 2026-11-30 | Se encontraron múltiples elementos al buscar botones en el DOM. | El DOM renderizaba componentes ocultos que generaban coincidencias en las consultas. | Se utilizaron `querySelectorAll` y búsquedas más específicas para identificar los elementos correspondientes. | Resuelto |
| ERR-HIS-02 | RF-28 | 2026-11-30 | Error `document is not defined` durante la ejecución de Vitest. | El entorno de pruebas no estaba configurado para simular un navegador. | Se configuró el entorno `jsdom` mediante `@vitest-environment jsdom`. | Resuelto |
| ERR-CUE-01 | RF-30 | 2026-11-30 | No se podía simular correctamente el cambio de contraseña en el test. | La selección de campos de tipo `password` generaba dificultades cuando existían múltiples elementos. | Se utilizó `document.querySelectorAll('input[type="password"]')` para seleccionar los campos correspondientes por índice. | Resuelto |
| ERR-CUE-02 | RF-30 | 2026-11-30 | Error al realizar el mock del usuario. | El `AuthContext` no proporcionaba el usuario de prueba antes del renderizado del componente. | Se utilizó `useAuth.mockReturnValue({ user: usuario, login: mockLogin })` antes de renderizar el componente. | Resuelto |
| ERR-ADM-01 | RF-31 | 2026-11-30 | Error `fetch` no definido en los tests | Los componentes utilizan `fetch` directamente en lugar de `api.js` | Se utilizó `vi.stubGlobal('fetch', ...)` para simular las respuestas del servidor | Resuelto |
| ERR-ADM-02 | RF-31 | 2026-11-30 | Problemas con los permisos de rol en la simulación | El mock de `useAuth` no retornaba el método `hasRole` | Se actualizó el mock para incluir `hasRole: (rol) => roles.includes(rol)` | Resuelto |

**Lecciones que se repiten**

1. `Invalid Chai property: toBeInTheDocument` (RF-09, 12, 13): importar `@testing-library/jest-dom/vitest` en cada archivo.
2. `document is not defined` (RF-13, 28): declarar `// @vitest-environment jsdom` o configurar el entorno en `vite.config.js`.
3. Mockear siempre lo externo (Firebase, `pool.query`, `AuthContext`, `fetch`) antes de montar la app o el componente.
4. Errores de CORS al desplegar (RF-09, 27): agregar el origen de AWS a la lista permitida del backend; no se detectan con pruebas con mocks.

---

# Resumen de lecciones

1. Los errores más frecuentes de uso real (campos vacíos, texto en montos, fechas incoherentes) se detienen **en las dos capas**: el formulario web y el backend.
2. Las reglas que solo viven en el formulario (E-06) se pueden saltar al llamar la API directamente.
3. Cuando el backend rechaza, la web debe mostrar el motivo (E-03); hoy lo oculta.
4. Un solo defecto de carga (E-01) puede bloquear seis módulos: conviene ejecutar `npx jest` completo antes de cada entrega.
5. Al unir equipos, la documentación debe coincidir con el código entregado (E-07, E-08, E-09) y las pruebas deben poder ejecutarse con los mismos comandos (E-10).
