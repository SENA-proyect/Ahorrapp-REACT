# Lote 4 - Diff funcional..Juan


## Frontend/src/components/BolsaWidget.jsx

```diff
diff --git a/Frontend/src/components/BolsaWidget.jsx b/Frontend/src/components/BolsaWidget.jsx
index 3782e7e..6786f3c 100644
--- a/Frontend/src/components/BolsaWidget.jsx
+++ b/Frontend/src/components/BolsaWidget.jsx
@@ -112,17 +112,27 @@ export default function BolsaWidget() {
   // Auto actualización
   // ─────────────────────────────────────────────────────────
   useEffect(() => {
-    setCargando(true)
+    let cancelado = false
+
+    const run = async () => {
+      setCargando(true)
+      try {
+        await fetchAcciones(acciones)
+      } finally {
+        if (!cancelado) setCargando(false)
+      }
+    }
 
-    fetchAcciones(acciones).finally(() => {
-      setCargando(false)
-    })
+    void run()
 
     const intervalo = setInterval(() => {
-      fetchAcciones(acciones)
+      void run()
     }, 5 * 60 * 1000)
 
-    return () => clearInterval(intervalo)
+    return () => {
+      cancelado = true
+      clearInterval(intervalo)
+    }
   }, [acciones])
 
   // ─────────────────────────────────────────────────────────
@@ -269,7 +279,7 @@ export default function BolsaWidget() {
           value={busqueda}
           onChange={(e) => setBusqueda(e.target.value)}
           onKeyDown={(e) => {
-            if (e.key === 'Enter') agregarAccion()
+            if (e.key === 'Enter') { void agregarAccion() }
           }}
           placeholder="Agregar símbolo (AAPL, TSLA, NVDA...)"
           className="min-h-11 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/10"
@@ -277,7 +287,7 @@ export default function BolsaWidget() {
 
         <button
           type="button"
-          onClick={agregarAccion}
+          onClick={() => { void agregarAccion() }}
           disabled={!busqueda.trim()}
           className="min-h-11 rounded-xl bg-cyan-400 px-5 text-sm font-black text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
         >
```

## Frontend/src/components/Mismovimientos.jsx

```diff
diff --git a/Frontend/src/components/Mismovimientos.jsx b/Frontend/src/components/Mismovimientos.jsx
index fbd597c..d44ef35 100644
--- a/Frontend/src/components/Mismovimientos.jsx
+++ b/Frontend/src/components/Mismovimientos.jsx
@@ -16,10 +16,16 @@ export default function MisMovimientos() {
   const [cargando, setCargando] = useState(true)
 
   useEffect(() => {
-    getMovimientos()
-      .then(setMovimientos)
-      .finally(() => setCargando(false))
-  }, [])
+  let cancelado = false
+  getMovimientos()
+    .then((data) => { if (!cancelado) setMovimientos(data) })
+    .catch((err) => {
+      console.error('Error cargando movimientos:', err)
+    })
+    .finally(() => { if (!cancelado) setCargando(false) })
+
+  return () => { cancelado = true }
+}, [])
 
   return (
     <div>
```

## Frontend/src/components/Modalnuevomovimiento.jsx

```diff
diff --git a/Frontend/src/components/Modalnuevomovimiento.jsx b/Frontend/src/components/Modalnuevomovimiento.jsx
index a52b9ee..eaf4f50 100644
--- a/Frontend/src/components/Modalnuevomovimiento.jsx
+++ b/Frontend/src/components/Modalnuevomovimiento.jsx
@@ -10,7 +10,6 @@ import {
 // const API = 'http://localhost:3000/api/movimientos'
 const API = 'https://ahorrapp-react.onrender.com/api/movimientos'
 
-// ── Configuración por subtipo ─────────────────────────────────
 const CONFIG = {
   Ingreso:    { tipo_flujo: 'Entrada', label: 'Ingreso',    emoji: '💰', color: 'emerald' },
   Ahorro:     { tipo_flujo: 'Entrada', label: 'Ahorro',     emoji: '🎯', color: 'amber'   },
@@ -30,7 +29,6 @@ const COLORES = {
 const labelCls = 'mt-3.5 block text-[0.72rem] font-bold uppercase tracking-[0.06em] text-zinc-400'
 const mkInput  = (ring) => `mt-1.5 w-full rounded-xl border border-white/15 bg-zinc-800 px-3.5 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 ${ring}`
 
-// ── Campos por subtipo ────────────────────────────────────────
 const INICIAL = {
   Ingreso:    { monto: '', fuente: '', descripcion: '', fecha_registro: '', id_categoria: '' },
   Ahorro:     { monto: '', meta: '', descripcion: '', fecha_registro: '', fecha_meta: '', id_categoria: '' },
@@ -39,7 +37,6 @@ const INICIAL = {
   Imprevisto: { monto: '', causa: '', fecha_registro: '', id_categoria: '', id_dependientes: '' },
 }
 
-// ── Construye el payload según subtipo ────────────────────────
 const buildDatos = (subtipo, form) => {
   const base = { monto: Number(form.monto) }
   switch (subtipo) {
@@ -58,9 +55,6 @@ const buildDatos = (subtipo, form) => {
   }
 }
 
-// ── Validaciones por subtipo ──────────────────────────────────
-// Mismas reglas que el backend (service/validaciones.js) y el móvil
-// (core/utils/validaciones.dart). Solo el gasto exige monto mínimo de 50 (RF-03).
 const validar = (subtipo, form) => {
   const comunes = primerError(
     validarMonto(form.monto, subtipo === 'Gasto' ? { minimo: MONTO_MINIMO_GASTO } : {}),
@@ -101,11 +95,11 @@ const validar = (subtipo, form) => {
   }
 }
 
-// ── Subcomponentes reutilizables (antes duplicados 5x y 2x) ───
-const CampoCategoria = ({ inputCls, categorias, value, onChange }) => (
+const CampoCategoria = ({ id, inputCls, categorias, value, onChange }) => (
   <>
-    <label className={labelCls}>Categoría</label>
+    <label htmlFor={id} className={labelCls}>Categoría</label>
     <select
+      id={id}
       className={inputCls}
       style={{ colorScheme: 'dark' }}
       name="id_categoria"
@@ -120,10 +114,11 @@ const CampoCategoria = ({ inputCls, categorias, value, onChange }) => (
   </>
 )
 
-const CampoDependiente = ({ inputCls, dependientes, value, onChange, placeholder }) => (
+const CampoDependiente = ({ id, inputCls, dependientes, value, onChange, placeholder }) => (
   <>
-    <label className={labelCls}>Dependiente</label>
+    <label htmlFor={id} className={labelCls}>Dependiente</label>
     <select
+      id={id}
       className={inputCls}
       style={{ colorScheme: 'dark' }}
       name="id_dependientes"
@@ -158,7 +153,6 @@ export default function ModalNuevoMovimiento({ subtipo, onCerrar, onGuardado })
     }
   }, [subtipo])
 
-  // Cerrar con Escape
   useEffect(() => {
     const handler = (e) => { if (e.key === 'Escape') onCerrar() }
     window.addEventListener('keydown', handler)
@@ -197,111 +191,116 @@ export default function ModalNuevoMovimiento({ subtipo, onCerrar, onGuardado })
   }
 
   return (
-    <div className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-md"
-      onClick={(e) => e.target === e.currentTarget && onCerrar()}>
-
-      <div className="w-full sm:max-w-[460px] rounded-t-[24px] sm:rounded-[20px] border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[92vh] flex flex-col"
-        style={{ background: 'rgba(15,23,42,0.97)' }}>
-
-        {/* Header */}
+    <div
+      role="presentation"
+      className="fixed inset-0 z-[1000] flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-md"
+      onClick={(e) => e.target === e.currentTarget && onCerrar()}
+    >
+      <div
+        role="dialog"
+        aria-modal="true"
+        aria-labelledby="modal-title"
+        className="w-full sm:max-w-[460px] rounded-t-[24px] sm:rounded-[20px] border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[92vh] flex flex-col"
+        style={{ background: 'rgba(15,23,42,0.97)' }}
+      >
         <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/[0.08] shrink-0">
           <div>
-            <h4 className={`text-lg font-extrabold ${color.title}`}>
+            <h4 id="modal-title" className={`text-lg font-extrabold ${color.title}`}>
               {cfg.emoji} Registrar {cfg.label}
             </h4>
             <p className="text-xs text-zinc-500 mt-0.5">
               {cfg.tipo_flujo === 'Entrada' ? 'Movimiento de entrada' : 'Movimiento de salida'} — todos los campos marcados con * son obligatorios
             </p>
           </div>
-          <button onClick={onCerrar}
+          <button
+            type="button"
+            onClick={onCerrar}
+            aria-label="Cerrar"
             className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.08] transition-colors text-lg leading-none">
             ✕
           </button>
         </div>
 
-        {/* Cuerpo scrollable */}
         <div className="overflow-y-auto px-6 py-4 flex-1">
 
-          {/* Monto — siempre primero y destacado */}
-          <label className="block text-[0.72rem] font-bold uppercase tracking-[0.06em] text-zinc-400">
+          <label htmlFor="monto-input" className="block text-[0.72rem] font-bold uppercase tracking-[0.06em] text-zinc-400">
             Monto *
           </label>
           <div className="relative mt-1.5">
             <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-zinc-400">$</span>
             <input
+              id="monto-input"
               className={`${inputCls} pl-7 text-base font-bold`}
               type="number" name="monto" min={subtipo === 'Gasto' ? MONTO_MINIMO_GASTO : 0.01} step="0.01"
-              placeholder="0" autoFocus
+              placeholder="0"
               value={form.monto} onChange={handleChange}
             />
           </div>
 
-          {/* ── Campos por subtipo ── */}
-
           {subtipo === 'Ingreso' && <>
-            <label className={labelCls}>Fuente</label>
-            <input className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Salario, Freelance..." value={form.fuente} onChange={handleChange} />
-            <CampoCategoria inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
+            <label htmlFor="ingreso-fuente" className={labelCls}>Fuente</label>
+            <input id="ingreso-fuente" className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Salario, Freelance..." value={form.fuente} onChange={handleChange} />
+            <CampoCategoria id="ingreso-categoria" inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
+            <label htmlFor="ingreso-descripcion" className={labelCls}>Descripción</label>
+            <input id="ingreso-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
+            <label htmlFor="ingreso-fecha" className={labelCls}>Fecha</label>
+            <input id="ingreso-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
           </>}
 
           {subtipo === 'Ahorro' && <>
-            <label className={labelCls}>Meta u objetivo *</label>
-            <input className={inputCls} type="text" name="meta" maxLength={LIMITES.meta} placeholder="Ej: Vacaciones, Fondo de emergencia..." value={form.meta} onChange={handleChange} />
-            <CampoCategoria inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
+            <label htmlFor="ahorro-meta" className={labelCls}>Meta u objetivo *</label>
+            <input id="ahorro-meta" className={inputCls} type="text" name="meta" maxLength={LIMITES.meta} placeholder="Ej: Vacaciones, Fondo de emergencia..." value={form.meta} onChange={handleChange} />
+            <CampoCategoria id="ahorro-categoria" inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
+            <label htmlFor="ahorro-descripcion" className={labelCls}>Descripción</label>
+            <input id="ahorro-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
             <div className="grid grid-cols-2 gap-3">
               <div>
-                <label className={labelCls}>Fecha de registro</label>
-                <input className={inputCls} type="date" name="fecha_registro" value={form.fecha_registro} onChange={handleChange} />
+                <label htmlFor="ahorro-fecha-reg" className={labelCls}>Fecha de registro</label>
+                <input id="ahorro-fecha-reg" className={inputCls} type="date" name="fecha_registro" value={form.fecha_registro} onChange={handleChange} />
               </div>
               <div>
-                <label className={labelCls}>Fecha meta</label>
-                <input className={inputCls} type="date" name="fecha_meta" min={hoyISO()} value={form.fecha_meta} onChange={handleChange} />
+                <label htmlFor="ahorro-fecha-meta" className={labelCls}>Fecha meta</label>
+                <input id="ahorro-fecha-meta" className={inputCls} type="date" name="fecha_meta" min={hoyISO()} value={form.fecha_meta} onChange={handleChange} />
               </div>
             </div>
           </>}
 
           {subtipo === 'Gasto' && <>
-            <CampoCategoria inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
-            <CampoDependiente inputCls={inputCls} dependientes={dependientes} value={form.id_dependientes} onChange={handleChange} placeholder="Ninguno (gasto propio)" />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
+            <CampoCategoria id="gasto-categoria" inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
+            <CampoDependiente id="gasto-dependiente" inputCls={inputCls} dependientes={dependientes} value={form.id_dependientes} onChange={handleChange} placeholder="Ninguno (gasto propio)" />
+            <label htmlFor="gasto-descripcion" className={labelCls}>Descripción</label>
+            <input id="gasto-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
+            <label htmlFor="gasto-fecha" className={labelCls}>Fecha</label>
+            <input id="gasto-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
           </>}
 
           {subtipo === 'Deuda' && <>
-            <label className={labelCls}>Fuente *</label>
-            <input className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Banco, Tarjeta de crédito..." value={form.fuente} onChange={handleChange} />
-            <CampoCategoria inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
-            <label className={labelCls}>Número de cuotas</label>
-            <input className={inputCls} type="number" name="cuotas_total" min="1" step="1" placeholder="Vacío si es pago único" value={form.cuotas_total} onChange={handleChange} />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
+            <label htmlFor="deuda-fuente" className={labelCls}>Fuente *</label>
+            <input id="deuda-fuente" className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Banco, Tarjeta de crédito..." value={form.fuente} onChange={handleChange} />
+            <CampoCategoria id="deuda-categoria" inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
+            <label htmlFor="deuda-cuotas" className={labelCls}>Número de cuotas</label>
+            <input id="deuda-cuotas" className={inputCls} type="number" name="cuotas_total" min="1" step="1" placeholder="Vacío si es pago único" value={form.cuotas_total} onChange={handleChange} />
+            <label htmlFor="deuda-descripcion" className={labelCls}>Descripción</label>
+            <input id="deuda-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
             <div className="grid grid-cols-2 gap-3">
               <div>
-                <label className={labelCls}>Fecha inicio</label>
-                <input className={inputCls} type="date" name="fecha_inicio" value={form.fecha_inicio} onChange={handleChange} />
+                <label htmlFor="deuda-fecha-inicio" className={labelCls}>Fecha inicio</label>
+                <input id="deuda-fecha-inicio" className={inputCls} type="date" name="fecha_inicio" value={form.fecha_inicio} onChange={handleChange} />
               </div>
               <div>
-                <label className={labelCls}>Fecha fin</label>
-                <input className={inputCls} type="date" name="fecha_fin" value={form.fecha_fin} onChange={handleChange} />
+                <label htmlFor="deuda-fecha-fin" className={labelCls}>Fecha fin</label>
+                <input id="deuda-fecha-fin" className={inputCls} type="date" name="fecha_fin" value={form.fecha_fin} onChange={handleChange} />
               </div>
             </div>
           </>}
 
           {subtipo === 'Imprevisto' && <>
-            <label className={labelCls}>Causa *</label>
-            <input className={inputCls} type="text" name="causa" maxLength={LIMITES.causa} placeholder="Ej: Reparación, Emergencia médica..." value={form.causa} onChange={handleChange} />
-            <CampoCategoria inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
-            <CampoDependiente inputCls={inputCls} dependientes={dependientes} value={form.id_dependientes} onChange={handleChange} placeholder="Ninguno (imprevisto propio)" />
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
+            <label htmlFor="imprevisto-causa" className={labelCls}>Causa *</label>
+            <input id="imprevisto-causa" className={inputCls} type="text" name="causa" maxLength={LIMITES.causa} placeholder="Ej: Reparación, Emergencia médica..." value={form.causa} onChange={handleChange} />
+            <CampoCategoria id="imprevisto-categoria" inputCls={inputCls} categorias={categorias} value={form.id_categoria} onChange={handleChange} />
+            <CampoDependiente id="imprevisto-dependiente" inputCls={inputCls} dependientes={dependientes} value={form.id_dependientes} onChange={handleChange} placeholder="Ninguno (imprevisto propio)" />
+            <label htmlFor="imprevisto-fecha" className={labelCls}>Fecha</label>
+            <input id="imprevisto-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={form.fecha_registro} onChange={handleChange} />
           </>}
 
           {error && (
@@ -311,13 +310,17 @@ export default function ModalNuevoMovimiento({ subtipo, onCerrar, onGuardado })
           )}
         </div>
 
-        {/* Footer fijo */}
         <div className="px-6 py-4 border-t border-white/[0.08] shrink-0 flex justify-end gap-2.5">
-          <button onClick={onCerrar}
+          <button
+            type="button"
+            onClick={onCerrar}
             className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">
             Cancelar
           </button>
-          <button onClick={handleSubmit} disabled={cargando}
+          <button
+            type="button"
+            onClick={handleSubmit}
+            disabled={cargando}
             className={`px-5 py-2.5 rounded-[10px] text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-opacity ${color.btnText ?? 'text-white'}`}
             style={{ background: cargando ? 'rgba(100,100,100,0.3)' : color.btn }}>
             {cargando ? 'Guardando...' : `Registrar ${cfg.label}`}
```

## Frontend/src/components/Preferenciasnotificaciones.jsx

```diff
diff --git a/Frontend/src/components/Preferenciasnotificaciones.jsx b/Frontend/src/components/Preferenciasnotificaciones.jsx
index 10d19b8..776bd51 100644
--- a/Frontend/src/components/Preferenciasnotificaciones.jsx
+++ b/Frontend/src/components/Preferenciasnotificaciones.jsx
@@ -29,7 +29,7 @@ export default function PreferenciasNotificacion() {
   const [error, setError] = useState(null)
 
   useEffect(() => {
-    cargar()
+    void cargar()
   }, [])
 
   const cargar = async () => {
```

## Frontend/src/components/modals/InfoActividad.jsx

```diff
diff --git a/Frontend/src/components/modals/InfoActividad.jsx b/Frontend/src/components/modals/InfoActividad.jsx
index 54f87cd..0da9877 100644
--- a/Frontend/src/components/modals/InfoActividad.jsx
+++ b/Frontend/src/components/modals/InfoActividad.jsx
@@ -1,9 +1,17 @@
 export default function InfoActividad({ onClose }) {
   return (
-    <div className="modal-overlay" onClick={onClose}>
-      <div className="modal" onClick={(e) => e.stopPropagation()}>
-
-        <h2 className="h2Modal">Registro de Actividad</h2>
+    <div
+      role="presentation"
+      className="modal-overlay"
+      onClick={(e) => e.target === e.currentTarget && onClose()}
+    >
+      <div
+        role="dialog"
+        aria-modal="true"
+        aria-labelledby="info-actividad-title"
+        className="modal"
+      >
+        <h2 id="info-actividad-title" className="h2Modal">Registro de Actividad</h2>
         <p>Visualiza y audita todas las acciones realizadas en el sistema</p>
         <hr />
 
@@ -18,9 +26,8 @@ export default function InfoActividad({ onClose }) {
         </ul>
         <br />
 
-        <button className="btn-modal" onClick={onClose}>OK</button>
-
+        <button type="button" className="btn-modal" onClick={onClose}>OK</button>
       </div>
     </div>
   )
-}
+}
\ No newline at end of file
```

## Frontend/src/components/modals/InfoDashboard.jsx

```diff
diff --git a/Frontend/src/components/modals/InfoDashboard.jsx b/Frontend/src/components/modals/InfoDashboard.jsx
index f4113e7..d1e4358 100644
--- a/Frontend/src/components/modals/InfoDashboard.jsx
+++ b/Frontend/src/components/modals/InfoDashboard.jsx
@@ -1,9 +1,17 @@
 export default function InfoDashboard({ onClose }) {
   return (
-    <div className="modal-overlay" onClick={onClose}>
-      <div className="modal" onClick={(e) => e.stopPropagation()}>
-
-        <h2 className="h2Modal">Dashboard Financiero Inteligente</h2>
+    <div
+      role="presentation"
+      className="modal-overlay"
+      onClick={(e) => e.target === e.currentTarget && onClose()}
+    >
+      <div
+        role="dialog"
+        aria-modal="true"
+        aria-labelledby="info-dashboard-title"
+        className="modal"
+      >
+        <h2 id="info-dashboard-title" className="h2Modal">Dashboard Financiero Inteligente</h2>
         <p>Tu centro de control financiero con análisis avanzado y reportes detallados.</p>
         <hr />
 
@@ -19,9 +27,8 @@ export default function InfoDashboard({ onClose }) {
         </ul>
         <br />
 
-        <button className="btn-modal" onClick={onClose} id="closeModal">OK</button>
-
+        <button type="button" className="btn-modal" onClick={onClose} id="closeModal">OK</button>
       </div>
     </div>
   )
-}
+}
\ No newline at end of file
```

## Frontend/src/components/modals/InfoDependientes.jsx

```diff
diff --git a/Frontend/src/components/modals/InfoDependientes.jsx b/Frontend/src/components/modals/InfoDependientes.jsx
index 61dbc79..1b26e6f 100644
--- a/Frontend/src/components/modals/InfoDependientes.jsx
+++ b/Frontend/src/components/modals/InfoDependientes.jsx
@@ -1,9 +1,17 @@
 export default function InfoDependientes({ onClose }) {
   return (
-    <div className="modal-overlay" onClick={onClose}>
-      <div className="modal" onClick={(e) => e.stopPropagation()}>
-
-        <h2 className="h2Modal">Clasificación de Personas a Cargo</h2>
+    <div
+      role="presentation"
+      className="modal-overlay"
+      onClick={(e) => e.target === e.currentTarget && onClose()}
+    >
+      <div
+        role="dialog"
+        aria-modal="true"
+        aria-labelledby="info-dependientes-title"
+        className="modal"
+      >
+        <h2 id="info-dependientes-title" className="h2Modal">Clasificación de Personas a Cargo</h2>
         <p>Organiza y gestiona la información de tus dependientes</p>
         <hr />
 
@@ -18,9 +26,8 @@ export default function InfoDependientes({ onClose }) {
         </ul>
         <br />
 
-        <button className="btn-modal" onClick={onClose}>Entendido!</button>
-
+        <button type="button" className="btn-modal" onClick={onClose}>Entendido!</button>
       </div>
     </div>
   )
-}
+}
\ No newline at end of file
```

## Frontend/src/pages/PanelMovimientos.jsx

```diff
diff --git a/Frontend/src/pages/PanelMovimientos.jsx b/Frontend/src/pages/PanelMovimientos.jsx
index 3690bed..2742988 100644
--- a/Frontend/src/pages/PanelMovimientos.jsx
+++ b/Frontend/src/pages/PanelMovimientos.jsx
@@ -78,10 +78,16 @@ export default function PanelMovimientos() {
   const [cargando, setCargando] = useState(true);
 
   useEffect(() => {
-    getMovimientos()
-      .then(setMovimientos)
-      .finally(() => setCargando(false));
-  }, []);
+  let cancelado = false
+  getMovimientos()
+    .then((data) => { if (!cancelado) setMovimientos(data) })
+    .catch((err) => {
+      console.error('Error cargando movimientos:', err)
+    })
+    .finally(() => { if (!cancelado) setCargando(false) })
+
+  return () => { cancelado = true }
+  }, [])
 
   return (
     <div className="min-h-screen bg-[#080c18]">
```
