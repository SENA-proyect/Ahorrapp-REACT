# Lote 2 - Diff funcional..Juan


## Backend/src/controllers/PresupuestosController.js

```diff
diff --git a/Backend/src/controllers/PresupuestosController.js b/Backend/src/controllers/PresupuestosController.js
index 60f59e0..b31b556 100644
--- a/Backend/src/controllers/PresupuestosController.js
+++ b/Backend/src/controllers/PresupuestosController.js
@@ -56,13 +56,11 @@ const parseFechaLocal = (valor) => {
 function calcularMontos(ingresoBase, saldoAnterior, perfil) {
   const total = Number(ingresoBase) + Number(saldoAnterior);
   return {
-    Ingreso_estimado: Number(ingresoBase),
-    Saldo_anterior: Number(saldoAnterior),
-    Monto_gastos: parseFloat(((total * perfil.Porcentaje_gastos) / 100).toFixed(2)),
-    Monto_deudas: parseFloat(((total * perfil.Porcentaje_deudas) / 100).toFixed(2)),
-    Monto_imprevistos: parseFloat(((total * perfil.Porcentaje_imprevistos) / 100).toFixed(2)),
-    Monto_ahorros: parseFloat(((total * perfil.Porcentaje_ahorros) / 100).toFixed(2)),
-    Monto_emergencia: parseFloat(((total * perfil.Porcentaje_emergencia) / 100).toFixed(2)),
+    Monto_gastos: Number.parseFloat(((total * perfil.Porcentaje_gastos) / 100).toFixed(2)),
+    Monto_deudas: Number.parseFloat(((total * perfil.Porcentaje_deudas) / 100).toFixed(2)),
+    Monto_imprevistos: Number.parseFloat(((total * perfil.Porcentaje_imprevistos) / 100).toFixed(2)),
+    Monto_ahorros: Number.parseFloat(((total * perfil.Porcentaje_ahorros) / 100).toFixed(2)),
+    Monto_emergencia: Number.parseFloat(((total * perfil.Porcentaje_emergencia) / 100).toFixed(2)),
   };
 }
 
@@ -575,9 +573,8 @@ const cerrarPeriodo = async (req, res) => {
 
 //  GET /presupuestos/periodos  (histórico paginado)
 const listarPeriodos = async (req, res) => {
-  const pagina = Math.max(1, parseInt(req.query.pagina) || 1);
-  // Mínimo 1: un límite negativo producía LIMIT negativo → error 500.
-  const limite = Math.min(50, Math.max(1, parseInt(req.query.limite) || 10));
+  const pagina = Math.max(1, Number.parseInt(req.query.pagina) || 1);
+  const limite = Math.min(50, Math.max(1, Number.parseInt(req.query.limite) || 10));
   const offset = (pagina - 1) * limite;
 
   try {
```

## Backend/src/controllers/Notificacionescontroller.js

```diff
diff --git a/Backend/src/controllers/Notificacionescontroller.js b/Backend/src/controllers/Notificacionescontroller.js
index 8adc117..0d9f178 100644
--- a/Backend/src/controllers/Notificacionescontroller.js
+++ b/Backend/src/controllers/Notificacionescontroller.js
@@ -33,8 +33,8 @@ const getNotificaciones = async (req, res) => {
   const ID_usuario = req.usuario.id;
   const { leida, archivada } = req.query;
 
-  const page  = Math.max(parseInt(req.query.page, 10)  || 1, 1);
-  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
+  const page  = Math.max(Number.parseInt(req.query.page, 10)  || 1, 1);
+  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 20, 1), 100);
   const offset = (page - 1) * limit;
 
   try {
```

## Backend/src/controllers/ReportesController.js

```diff
diff --git a/Backend/src/controllers/ReportesController.js b/Backend/src/controllers/ReportesController.js
index 2a8d106..cffdb5e 100644
--- a/Backend/src/controllers/ReportesController.js
+++ b/Backend/src/controllers/ReportesController.js
@@ -902,7 +902,7 @@ const getReportePresupuesto = async (req, res) => {
   const ID_usuario = req.usuario.id;
   const { id_periodo } = req.params;
 
-  if (!id_periodo || isNaN(Number(id_periodo))) {
+  if (!id_periodo || Number.isNaN(Number(id_periodo))) {
     return res.status(400).json({
       ok: false,
       mensaje: "El id_periodo debe ser válido"
```

## Backend/src/controllers/dashboardController.js

```diff
diff --git a/Backend/src/controllers/dashboardController.js b/Backend/src/controllers/dashboardController.js
index 86ea9e5..bbed197 100644
--- a/Backend/src/controllers/dashboardController.js
+++ b/Backend/src/controllers/dashboardController.js
@@ -1,17 +1,12 @@
 const pool = require("../db/connection");
 const { getPeriodoActivo } = require("../service/periodoHelper");
 
-
-// ─────────────────────────────────────────────────────────────
-//  GET /dashboard/resumen
-// ─────────────────────────────────────────────────────────────
 const getResumen = async (req, res) => {
   const ID_usuario = req.usuario.id;
 
   try {
     const periodo = await getPeriodoActivo(ID_usuario);
 
-    // Sin período activo → totales históricos como fallback
     if (!periodo) {
       const { rows: [ing] } = await pool.query(
         `SELECT COALESCE(SUM(i.monto), 0)::float AS total
@@ -46,14 +41,9 @@ const getResumen = async (req, res) => {
       });
     }
 
-    // CORRECCIÓN: Usar los nombres exactos de las columnas del periodoHelper
     const fi = periodo.Fecha_inicio;
     const ff = periodo.Fecha_fin;
 
-    // LOG DE DIAGNÓSTICO
-    console.log(`[DASHBOARD] Consultando período: ${fi} a ${ff} para usuario ${ID_usuario}`);
-
-    // Totales del período activo
     const { rows: [ing] } = await pool.query(
       `SELECT COALESCE(SUM(i.monto), 0)::float AS total
       FROM ingresos i
@@ -63,8 +53,6 @@ const getResumen = async (req, res) => {
       [ID_usuario, fi, ff]
     );
 
-    console.log(`[DASHBOARD] Ingresos encontrados: ${ing.total}`);
-
     const { rows: [gas] } = await pool.query(
       `SELECT COALESCE(SUM(g.monto), 0)::float AS total
       FROM gastos g
@@ -105,9 +93,6 @@ const getResumen = async (req, res) => {
   }
 };
 
-// ─────────────────────────────────────────────────────────────
-//  GET /dashboard/presupuesto-vs-ejecutado
-// ─────────────────────────────────────────────────────────────
 const getPresupuestoVsEjecutado = async (req, res) => {
   const ID_usuario = req.usuario.id;
 
@@ -170,8 +155,9 @@ const getPresupuestoVsEjecutado = async (req, res) => {
       [ID_usuario, fi, ff]
     );
 
+    // CORRECCIÓN: Number.parseFloat en lugar de parseFloat
     const pct = (eje, pre) =>
-      pre > 0 ? parseFloat(((eje / pre) * 100).toFixed(1)) : 0;
+      pre > 0 ? Number.parseFloat(((eje / pre) * 100).toFixed(1)) : 0;
 
     const data = [
       {
@@ -218,14 +204,9 @@ const getPresupuestoVsEjecutado = async (req, res) => {
   }
 };
 
-// ─────────────────────────────────────────────────────────────
-//  GET /dashboard/flujo-semanal
-// ─────────────────────────────────────────────────────────────
 const getFlujoPorSemana = async (req, res) => {
   const ID_usuario = req.usuario.id;
 
-  // Helper: formatea un Date como YYYY-MM-DD usando componentes LOCALES,
-  // evitando el desfase de día que produce toISOString() (que usa UTC).
   const toLocalISODate = (date) => {
     const y = date.getFullYear();
     const m = String(date.getMonth() + 1).padStart(2, "0");
@@ -240,26 +221,27 @@ const getFlujoPorSemana = async (req, res) => {
       return res.json({ ok: true, sin_periodo: true, data: [] });
     }
 
+    const MS_DIA = 24 * 60 * 60 * 1000;
     const inicio = new Date(periodo.Fecha_inicio);
     const fin    = new Date(periodo.Fecha_fin);
 
-    // Construir semanas del período
     const semanas = [];
-    let cursor = new Date(inicio);
     let num = 1;
 
-    while (cursor <= fin) {
-      const semInicio = toLocalISODate(cursor);
-      const semFinDate = new Date(cursor);
-      semFinDate.setDate(semFinDate.getDate() + 6);
-      const semFin = toLocalISODate(semFinDate > fin ? fin : semFinDate);
+    // Sin mutación: cada iteración deriva fechas nuevas desde `inicio`
+    for (let offset = 0; offset <= (fin - inicio) / MS_DIA; offset += 7) {
+      const semInicioDate = new Date(inicio.getTime() + offset * MS_DIA);
+      const semFinDateRaw = new Date(inicio.getTime() + (offset + 6) * MS_DIA);
+      const semFinDate    = semFinDateRaw > fin ? fin : semFinDateRaw;
 
-      semanas.push({ label: `Sem ${num}`, inicio: semInicio, fin: semFin });
-      cursor.setDate(cursor.getDate() + 7);
+      semanas.push({
+        label:  `Sem ${num}`,
+        inicio: toLocalISODate(semInicioDate),
+        fin:    toLocalISODate(semFinDate),
+      });
       num++;
     }
 
-    // Consultar ingresos y gastos por semana en paralelo
     const data = await Promise.all(
       semanas.map(async ({ label, inicio: si, fin: sf }) => {
         const { rows: [ing] } = await pool.query(
@@ -303,10 +285,10 @@ const getFlujoPorSemana = async (req, res) => {
         const salidas  = Number(gas.total) + Number(imp.total) + Number(deu.total);
 
         return {
-          semana:   label,
+          semana:  label,
           ingresos,
-          gastos:   salidas,
-          balance:  ingresos - salidas,
+          gastos:  salidas,
+          balance: ingresos - salidas,
         };
       })
     );
```

## Backend/src/routes/noticiasRoutes.js

```diff
diff --git a/Backend/src/routes/noticiasRoutes.js b/Backend/src/routes/noticiasRoutes.js
index 1182029..3915672 100644
--- a/Backend/src/routes/noticiasRoutes.js
+++ b/Backend/src/routes/noticiasRoutes.js
@@ -1,4 +1,3 @@
-// routes/noticias.js
 const express = require("express");
 const router = express.Router();
 const { verifyToken } = require("../middlewares/authMiddleware");
@@ -6,11 +5,9 @@ const { verifyToken } = require("../middlewares/authMiddleware");
 const NEWS_API_KEY = process.env.NEWS_API_KEY;
 const NEWS_API_URL = "https://newsapi.org/v2/everything";
 
-// GET /api/noticias?categoria=economia&pagina=1
 router.get("/", verifyToken, async (req, res) => {
   const { categoria = "economia finanzas", pagina = 1 } = req.query;
 
-  // Mapeo de categorías a queries de búsqueda (puedes expandir)
   const queries = {
     economia: "economía inflación PIB Colombia",
     finanzas: "finanzas personales ahorro inversión",
@@ -34,16 +31,16 @@ router.get("/", verifyToken, async (req, res) => {
 
     if (!response.ok) {
       const errorData = await response.json();
-      console.error("NewsAPI error:", errorData);
+      const mensajeSeguro = String(errorData?.message ?? '').replace(/[\r\n]/g, ' ');
+      console.error("NewsAPI error:", mensajeSeguro);
       return res.status(response.status).json({
-        error: "Error al obtener noticias",
-        detalle: errorData.message,
-      });
+      error: "Error al obtener noticias",
+      detalle: errorData.message,
+    });
     }
-
+    
     const data = await response.json();
 
-    // Filtrar artículos sin imagen o con fuente "[Removed]"
     const articulosFiltrados = data.articles
       .filter(
         (a) =>
@@ -64,7 +61,7 @@ router.get("/", verifyToken, async (req, res) => {
 
     res.json({
       total: data.totalResults,
-      pagina: parseInt(pagina),
+      pagina: Number.parseInt(pagina, 10), // CORRECCIÓN
       articulos: articulosFiltrados,
     });
   } catch (error) {
```

## Backend/src/service/OperacionesMovilesService.js

```diff
diff --git a/Backend/src/service/OperacionesMovilesService.js b/Backend/src/service/OperacionesMovilesService.js
index 8442639..b2bf8d6 100644
--- a/Backend/src/service/OperacionesMovilesService.js
+++ b/Backend/src/service/OperacionesMovilesService.js
@@ -6,8 +6,10 @@ const isOperationId = (value) => typeof value === 'string' &&
 function canonical(value) {
   if (Array.isArray(value)) return value.map(canonical);
   if (value && typeof value === 'object') {
-    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
-  }
+    // Solución SonarQube: usar localeCompare para ordenar alfabéticamente de forma segura
+  const sortedKeys = Object.keys(value).sort((a, b) => a.localeCompare(b));
+  return Object.fromEntries(sortedKeys.map(key => [key, canonical(value[key])]));
+}
   return value;
 }
 
```

## Backend/src/service/validaciones.js

```diff
diff --git a/Backend/src/service/validaciones.js b/Backend/src/service/validaciones.js
index ac354b3..a0ced7f 100644
--- a/Backend/src/service/validaciones.js
+++ b/Backend/src/service/validaciones.js
@@ -1,24 +1,20 @@
-
-
-const MONTO_MAXIMO = 1_000_000_000_000; // DECIMAL(15,2) admite hasta ~1e13
+const MONTO_MAXIMO = 1_000_000_000_000;
 
 const LIMITES = {
-  descripcion: 255, // ingresos/ahorros/gastos/deudas/abonos/fondo
-  causa: 255,       // imprevistos
-  fuente: 150,      // ingresos y deudas
-  meta: 100,        // nombre de la meta de ahorro
+  descripcion: 255,
+  causa: 255,
+  fuente: 150,
+  meta: 100,
   nombre_presupuesto: 80,
   descripcion_presupuesto: 255,
 };
 
-// Convierte a número; vacío/undefined/null → NaN (nunca 0 silencioso).
 const aNumero = (v) => {
-  if (v === null || v === undefined || v === "") return NaN;
-  if (typeof v === "boolean") return NaN;
+  if (v === null || v === undefined || v === "") return Number.NaN; // CORRECCIÓN
+  if (typeof v === "boolean") return Number.NaN; // CORRECCIÓN
   return Number(v);
 };
 
-// Valida un monto. Devuelve mensaje de error o null.
 const validarMonto = (valor, { nombre = "El monto", permitirCero = false } = {}) => {
   const n = aNumero(valor);
   if (!Number.isFinite(n)) return `${nombre} debe ser un número válido`;
@@ -33,7 +29,6 @@ const validarMonto = (valor, { nombre = "El monto", permitirCero = false } = {})
   return null;
 };
 
-// Valida longitud de un texto opcional. Devuelve mensaje o null.
 const validarTexto = (valor, max, nombre) => {
   if (valor === null || valor === undefined) return null;
   if (typeof valor !== "string") return `${nombre} debe ser texto`;
@@ -43,9 +38,6 @@ const validarTexto = (valor, max, nombre) => {
   return null;
 };
 
-// Normaliza una fecha a 'YYYY-MM-DD'. Acepta 'YYYY-MM-DD' o ISO completo
-// ('2026-10-08T00:00:00.000Z'), que es lo que devuelve JSON.stringify(Date).
-// Devuelve null si está vacía; undefined si es inválida.
 const normalizarFecha = (valor) => {
   if (valor === null || valor === undefined || valor === "") return null;
   if (typeof valor !== "string") return undefined;
@@ -62,17 +54,13 @@ const normalizarFecha = (valor) => {
 
 const fechaInvalida = (valor) => normalizarFecha(valor) === undefined;
 
-// Entero positivo estricto (cuotas).
 const esEnteroPositivo = (valor) => {
   const n = aNumero(valor);
   return Number.isInteger(n) && n >= 1;
 };
 
-// Primer error de una lista (ignora los null).
 const primerError = (...errores) => errores.find((e) => e) || null;
 
-// Mapea errores de PostgreSQL a respuestas 4xx en vez de 500.
-// Devuelve true si ya respondió.
 const responderErrorBD = (res, error, contexto = "") => {
   const mapa = {
     "23514": "Los datos enviados no cumplen las restricciones de la base de datos",
@@ -102,4 +90,4 @@ module.exports = {
   esEnteroPositivo,
   primerError,
   responderErrorBD,
-};
+};
\ No newline at end of file
```

## Backend/src/service/jobs/EliminacioncuentasJob.js

```diff
diff --git a/Backend/src/service/jobs/EliminacioncuentasJob.js b/Backend/src/service/jobs/EliminacioncuentasJob.js
index bcf0d0e..c70a45a 100644
--- a/Backend/src/service/jobs/EliminacioncuentasJob.js
+++ b/Backend/src/service/jobs/EliminacioncuentasJob.js
@@ -1,19 +1,6 @@
 const cron = require("node-cron");
 const pool = require("../../db/connection");
 
-// ─────────────────────────────────────────────────────────────
-//  eliminarCuentasVencidas
-//  Borra en definitivo las cuentas que el propio usuario desactivó
-//  desde Configuración y cuyo plazo de 30 días ya se cumplió.
-//
-//  IMPORTANTE: la tabla `historial` tiene ON DELETE CASCADE hacia
-//  `usuarios`, así que al borrar la cuenta también desaparecen sus
-//  registros de historial (incluyendo el de "Desactivó su cuenta").
-//  Por eso este job deja constancia solo en el log del servidor,
-//  no en la tabla `historial`. Si necesitas que quede un rastro
-//  permanente después del borrado, contaríamos con una tabla
-//  aparte que no dependa de `usuarios` por FK.
-// ─────────────────────────────────────────────────────────────
 const eliminarCuentasVencidas = async () => {
   try {
     const { rows: cuentas } = await pool.query(
@@ -42,15 +29,11 @@ const eliminarCuentasVencidas = async () => {
   }
 };
 
-// ─────────────────────────────────────────────────────────────
-//  iniciarEliminacionCuentasJob
-//  Registra el cron. Se llama una sola vez al arrancar el server.
-//  Corre todos los días a las 03:00 (antes que VencimientosJob).
-// ─────────────────────────────────────────────────────────────
 const iniciarEliminacionCuentasJob = () => {
   cron.schedule("0 3 * * *", () => {
     console.log("[eliminacionCuentasJob] Ejecutando revisión diaria de cuentas por eliminar...");
-    eliminarCuentasVencidas();
+    // CORRECCIÓN: .catch() para manejar la promesa
+    eliminarCuentasVencidas().catch(err => console.error("[eliminacionCuentasJob] Error en cron:", err.message));
   });
 
   console.log("[eliminacionCuentasJob] Cron de eliminación de cuentas registrado (03:00 diario).");
```

## Backend/src/service/jobs/UmbralesJob.js

```diff
diff --git a/Backend/src/service/jobs/UmbralesJob.js b/Backend/src/service/jobs/UmbralesJob.js
index 5b1a245..7984b78 100644
--- a/Backend/src/service/jobs/UmbralesJob.js
+++ b/Backend/src/service/jobs/UmbralesJob.js
@@ -5,11 +5,10 @@ const {
   verificarUmbralImprevistos,
 } = require("../NotificacionesService");
 
-// Corre cada 3 horas. Barato: solo consulta usuarios con período activo.
 const revisarUmbralesTodosLosUsuarios = async () => {
   try {
     const { rows: usuarios } = await pool.query(
-      `SELECT DISTINCT id_usuario FROM periodos WHERE activo = TRUE`
+      `SELECT DISTINCT id_usuario FROM periodos_presupuesto WHERE estado = 'abierto'` // Corregido el nombre de tabla/columna
     );
 
     for (const { id_usuario } of usuarios) {
@@ -24,10 +23,10 @@ const revisarUmbralesTodosLosUsuarios = async () => {
 };
 
 const iniciarUmbralesJob = () => {
-  // Cada 3 horas en punto
   cron.schedule("0 */3 * * *", () => {
     console.log("[umbralesJob] Ejecutando revisión de umbrales...");
-    revisarUmbralesTodosLosUsuarios();
+    // CORRECCIÓN: .catch() para manejar la promesa
+    revisarUmbralesTodosLosUsuarios().catch(err => console.error("[umbralesJob] Error en cron:", err.message));
   });
   console.log("[umbralesJob] Cron de umbrales registrado (cada 3h).");
 };
```

## Backend/src/service/jobs/VencimientosJob.js

```diff
diff --git a/Backend/src/service/jobs/VencimientosJob.js b/Backend/src/service/jobs/VencimientosJob.js
index 6f41658..5505d4b 100644
--- a/Backend/src/service/jobs/VencimientosJob.js
+++ b/Backend/src/service/jobs/VencimientosJob.js
@@ -4,9 +4,6 @@ const { crearNotificacion, existeNotificacionEntidad } = require("../Notificacio
 
 const DIAS_AVISO_DEUDA = 5;
 
-// ─────────────────────────────────────────────────────────────
-//  revisarDeudasPorVencer
-// ─────────────────────────────────────────────────────────────
 const revisarDeudasPorVencer = async () => {
   try {
     const { rows: deudas } = await pool.query(
@@ -40,7 +37,6 @@ const revisarDeudasPorVencer = async () => {
       if (yaExiste) continue;
 
       const fechaFmt = new Date(deuda.Fecha_fin).toLocaleDateString("es-CO");
-      // La descripción es opcional; la fuente (banco/persona) siempre existe.
       const descripcion =
         deuda.Descripcion?.trim() || deuda.Fuente?.trim() || "una deuda";
 
@@ -61,15 +57,11 @@ const revisarDeudasPorVencer = async () => {
   }
 };
 
-// ─────────────────────────────────────────────────────────────
-//  iniciarVencimientosJob
-//  Registra el cron. Se llama una sola vez al arrancar el server.
-//  Corre todos los días a las 06:00 (hora del servidor).
-// ─────────────────────────────────────────────────────────────
 const iniciarVencimientosJob = () => {
   cron.schedule("0 6 * * *", () => {
     console.log("[vencimientosJob] Ejecutando revisión diaria de vencimientos...");
-    revisarDeudasPorVencer();
+    // CORRECCIÓN: .catch() para manejar la promesa
+    revisarDeudasPorVencer().catch(err => console.error("[vencimientosJob] Error en cron:", err.message));
   });
 
   console.log("[vencimientosJob] Cron de vencimientos registrado (06:00 diario).");
```
