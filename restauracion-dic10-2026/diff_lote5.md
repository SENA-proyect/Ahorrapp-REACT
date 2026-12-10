# Lote 5 - Diff funcional..Juan


## Frontend/src/pages/ModuloAhorros.jsx

```diff
diff --git a/Frontend/src/pages/ModuloAhorros.jsx b/Frontend/src/pages/ModuloAhorros.jsx
index 115d524..e53392b 100644
--- a/Frontend/src/pages/ModuloAhorros.jsx
+++ b/Frontend/src/pages/ModuloAhorros.jsx
@@ -21,7 +21,6 @@ const inputCls = 'mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07
 const selectCls = inputCls 
 const labelCls = 'mt-3.5 block text-[0.72rem] font-bold uppercase tracking-[0.06em] text-zinc-400'
 
-// Barra de progreso hacia la meta
 const BarraProgreso = ({ acumulado, meta }) => {
   if (!meta || Number(meta) <= 0) return null
   const pct = Math.min(100, (Number(acumulado) / Number(meta)) * 100)
@@ -104,7 +103,6 @@ export default function ModuloAhorros() {
   const guardar = async () => {
     setErrorModal(null)
     
-    // Validaciones compartidas con el móvil y el backend (utils/validaciones)
     const errCampos = primerError(
       !modalEditar.meta?.trim() ? 'El nombre de la meta es obligatorio' : null,
       validarLongitud(modalEditar.meta, LIMITES.meta, 'El nombre de la meta'),
@@ -115,9 +113,8 @@ export default function ModuloAhorros() {
     )
     if (errCampos) return setErrorModal(errCampos)
     
-    // 2. Optimización: Guardamos el número en una constante para no repetir Number() e isNaN()
     const monto = Number(modalEditar.monto)
-    if (isNaN(monto) || monto <= 0) {
+    if (Number.isNaN(monto) || monto <= 0) {
       return setErrorModal('El monto debe ser mayor a 0')
     }
     
@@ -126,7 +123,6 @@ export default function ModuloAhorros() {
       return setErrorModal(`La meta no puede ser menor a lo ya acumulado (${fmt(montoAcumulado)})`)
     }
     
-    // El flujo de carga está perfecto aquí
     setGuardando(true)
     const token = localStorage.getItem('token')
     
@@ -148,13 +144,10 @@ export default function ModuloAhorros() {
         }),
       })
       
-      // 3. Recomendación UX: Manejar respuestas si el backend no devuelve un JSON válido
       let data = {}
       try {
         data = await res.json()
-      } catch {
-        // Por si el servidor responde un error 500 en texto plano u HTML
-      }
+      } catch {}
       
       if (res.ok) {
         mostrarToast('Ahorro actualizado correctamente')
@@ -171,22 +164,19 @@ export default function ModuloAhorros() {
     }
   }
 
-
   const hacerAbono = async () => {
     setErrorModal(null)
-    const monto = parseFloat(montoAbono)
+    const monto = Number.parseFloat(montoAbono)
     
-    // 1. Corrección: Validar explícitamente si es NaN o menor/igual a cero
-    if (isNaN(monto) || monto <= 0) {
+    if (Number.isNaN(monto) || monto <= 0) {
       return setErrorModal('El monto del abono debe ser mayor a 0')
     }
     
-    // El estado de carga se enciende JUSTO antes de operar y validar con la API
     setAbonando(true)
     
     const cupoDisponible = Number(modalAbonar.monto) - Number(modalAbonar.monto_acumulado)
     if (monto > cupoDisponible) {
-      setAbonando(false) // <-- Corrección: Apagar carga antes del return
+      setAbonando(false)
       return setErrorModal(`El abono no puede superar el cupo disponible (${fmt(cupoDisponible)})`)
     }
     
@@ -203,11 +193,10 @@ export default function ModuloAhorros() {
     } catch { 
       setErrorModal('Error al conectar con el servidor') 
     } finally { 
-      setAbonando(false) // Esto cubre el flujo del try/catch perfectamente
+      setAbonando(false)
     }
   }
 
-
   const eliminar = async () => {
     setEliminando(true)
     const token = localStorage.getItem('token')
@@ -237,7 +226,6 @@ export default function ModuloAhorros() {
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* Stat card */}
         <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-8 py-5 sm:py-6 rounded-2xl border border-white/10"
           style={{ background: 'radial-gradient(ellipse at left, rgba(245,158,11,0.35), rgba(249,115,22,0.04))' }}>
           <div>
@@ -252,7 +240,6 @@ export default function ModuloAhorros() {
           </button>
         </article>
 
-        {/* Tabla */}
         <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
 
@@ -282,7 +269,6 @@ export default function ModuloAhorros() {
               </div>
             ) : (
               <>
-                {/* Mobile cards */}
                 <div className="flex flex-col gap-3 md:hidden">
                   {activos.map(a => (
                     <article key={a.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
@@ -305,7 +291,6 @@ export default function ModuloAhorros() {
                   ))}
                 </div>
 
-                {/* Desktop table */}
                 <div className="hidden md:block overflow-x-auto">
                   <table className="w-full min-w-[900px] border-collapse text-left">
                     <thead>
@@ -346,7 +331,6 @@ export default function ModuloAhorros() {
           </div>
         </section>
 
-        {/* Metas alcanzadas (colapsable) */}
         {completados.length > 0 && (
           <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
             style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
@@ -360,7 +344,6 @@ export default function ModuloAhorros() {
             </button>
             {mostrarCompletados && (
               <div className="p-4 sm:p-5">
-                {/* Mobile cards */}
                 <div className="flex flex-col gap-3 md:hidden">
                   {completados.map(a => (
                     <article key={a.id} className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4">
@@ -381,7 +364,6 @@ export default function ModuloAhorros() {
                   ))}
                 </div>
 
-                {/* Desktop table */}
                 <div className="hidden md:block overflow-x-auto">
                   <table className="w-full min-w-[900px] border-collapse text-left">
                     <thead>
@@ -426,7 +408,6 @@ export default function ModuloAhorros() {
         <p>© <strong className="text-amber-400">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* Modal Abonar */}
       {modalAbonar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-amber-400/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
@@ -435,8 +416,8 @@ export default function ModuloAhorros() {
             <p className="text-xs text-zinc-500 mb-1">{modalAbonar.meta || 'Sin meta definida'}</p>
             <BarraProgreso acumulado={modalAbonar.monto_acumulado} meta={modalAbonar.monto} />
 
-            <label className={labelCls}>Monto del abono *</label>
-            <input className={inputCls} type="number" min="0.01" step="0.01" placeholder="0.00"
+            <label htmlFor="monto-abono" className={labelCls}>Monto del abono *</label>
+            <input id="monto-abono" className={inputCls} type="number" min="0.01" step="0.01" placeholder="0.00"
               value={montoAbono} onChange={e => setMontoAbono(e.target.value)} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
@@ -452,7 +433,6 @@ export default function ModuloAhorros() {
         </div>
       )}
 
-      {/* Modal Editar */}
       {modalEditar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[460px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -460,17 +440,18 @@ export default function ModuloAhorros() {
             <h4 className="text-lg font-extrabold text-amber-400 mb-1">✏️ Editar Ahorro</h4>
             <p className="text-xs text-zinc-500 mb-2">Modifica los campos que necesites y guarda.</p>
 
-            <label className={labelCls}>Monto (meta) *</label>
-            <input className={inputCls} type="number" name="monto" min="0" step="0.01" value={modalEditar.monto} onChange={handleChange} />
+            <label htmlFor="edit-monto" className={labelCls}>Monto (meta) *</label>
+            <input id="edit-monto" className={inputCls} type="number" name="monto" min="0" step="0.01" value={modalEditar.monto} onChange={handleChange} />
 
-            <label className={labelCls}>Monto acumulado</label>
-            <input className={inputCls} type="number" name="monto_acumulado" min="0" step="0.01" value={modalEditar.monto_acumulado} onChange={handleChange} />
+            <label htmlFor="edit-acumulado" className={labelCls}>Monto acumulado</label>
+            <input id="edit-acumulado" className={inputCls} type="number" name="monto_acumulado" min="0" step="0.01" value={modalEditar.monto_acumulado} onChange={handleChange} />
 
-            <label className={labelCls}>Meta u objetivo</label>
-            <input className={inputCls} type="text" name="meta" maxLength={LIMITES.meta} placeholder="Ej: Vacaciones, Fondo de emergencia..." value={modalEditar.meta} onChange={handleChange} />
+            <label htmlFor="edit-meta" className={labelCls}>Meta u objetivo</label>
+            <input id="edit-meta" className={inputCls} type="text" name="meta" maxLength={LIMITES.meta} placeholder="Ej: Vacaciones, Fondo de emergencia..." value={modalEditar.meta} onChange={handleChange} />
 
-            <label className={labelCls}>Categoría</label>
+            <label htmlFor="edit-categoria" className={labelCls}>Categoría</label>
             <select
+              id="edit-categoria"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_categoria"
@@ -485,14 +466,14 @@ export default function ModuloAhorros() {
               ))}
             </select>
             
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
+            <label htmlFor="edit-descripcion" className={labelCls}>Descripción</label>
+            <input id="edit-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
 
-            <label className={labelCls}>Fecha de registro</label>
-            <input className={inputCls} type="date" name="fecha_registro" value={modalEditar.fecha_registro} onChange={handleChange} />
+            <label htmlFor="edit-fecha-registro" className={labelCls}>Fecha de registro</label>
+            <input id="edit-fecha-registro" className={inputCls} type="date" name="fecha_registro" value={modalEditar.fecha_registro} onChange={handleChange} />
 
-            <label className={labelCls}>Fecha meta</label>
-            <input className={inputCls} type="date" name="fecha_meta" value={modalEditar.fecha_meta} onChange={handleChange} />
+            <label htmlFor="edit-fecha-meta" className={labelCls}>Fecha meta</label>
+            <input id="edit-fecha-meta" className={inputCls} type="date" name="fecha_meta" value={modalEditar.fecha_meta} onChange={handleChange} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
 
@@ -507,7 +488,6 @@ export default function ModuloAhorros() {
         </div>
       )}
 
-      {/* Modal Eliminar */}
       {confirmarId && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
```

## Frontend/src/pages/ModuloDeudas.jsx

```diff
diff --git a/Frontend/src/pages/ModuloDeudas.jsx b/Frontend/src/pages/ModuloDeudas.jsx
index eeeffb9..2e801aa 100644
--- a/Frontend/src/pages/ModuloDeudas.jsx
+++ b/Frontend/src/pages/ModuloDeudas.jsx
@@ -10,7 +10,6 @@ import { validarMonto, validarLongitud, validarCuotas, primerError, LIMITES } fr
 // const API = 'http://localhost:3000/api/movimientos'
 const API = 'https://ahorrapp-react.onrender.com/api/movimientos'
 
-
 const fmt = (n) => `$${Math.round(Number(n)).toLocaleString('es-CO', { maximumFractionDigits: 0 })}`
 const fmtFecha = (f) => {
   if (!f) return '—'
@@ -139,11 +138,9 @@ export default function ModuloDeudas() {
     const ct = modalEditar.cuotas_total ? Number(modalEditar.cuotas_total) : null
     if (ct !== null && cp > ct) return setErrorModal('Las cuotas pagadas no pueden superar el total')
 
-    // Si hay cuotas_total definido, el estado se deriva de las cuotas (fuente de verdad),
-    // ignorando lo que diga el select manual de Estado.
     const estadoFinal = ct !== null
       ? (cp >= ct ? 'pagada' : 'pendiente')
-      : (cp >= 1 ? 'pagada' : modalEditar.estado) // pago único: 1 cuota pagada = pagada
+      : (cp >= 1 ? 'pagada' : modalEditar.estado)
 
     setGuardando(true)
     const token = localStorage.getItem('token')
@@ -174,11 +171,12 @@ export default function ModuloDeudas() {
 
   const hacerAbono = async () => {
     setErrorModal(null)
-    const cuotas = parseInt(cuotasAbono)
+    const cuotas = Number.parseInt(cuotasAbono, 10)
     if (!cuotas || cuotas < 1) return setErrorModal('El número de cuotas debe ser al menos 1')
-    // Pago único (sin cuotas_total) equivale a 1 cuota. Mismo mensaje que el móvil y el backend.
+    
     const pendientesAbono = (modalAbonar.cuotas_total ?? 1) - (modalAbonar.cuotas_pagadas ?? 0)
     if (cuotas > pendientesAbono) return setErrorModal(`Quedan ${pendientesAbono} cuota(s) por pagar.`)
+    
     setAbonando(true)
     try {
       const data = await abonarDeuda(modalAbonar.id, cuotas)
@@ -277,7 +275,6 @@ export default function ModuloDeudas() {
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* Stat card */}
         <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-8 py-5 sm:py-6 rounded-2xl border border-white/10"
           style={{ background: 'radial-gradient(ellipse at left, rgba(168,85,247,0.35), rgba(147,51,234,0.04))' }}>
           <div className="flex flex-col gap-2">
@@ -301,7 +298,6 @@ export default function ModuloDeudas() {
           </button>
         </article>
 
-        {/* Deudas pendientes */}
         <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
           <div className="flex items-center justify-between px-5 sm:px-7 py-4 sm:py-5 border-b border-white/[0.08]">
@@ -332,7 +328,6 @@ export default function ModuloDeudas() {
           </div>
         </section>
 
-        {/* Deudas pagadas (colapsable) */}
         {pagadas.length > 0 && (
           <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
             style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
@@ -363,7 +358,6 @@ export default function ModuloDeudas() {
         <p>© <strong className="text-amber-400">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* Modal Abonar */}
       {modalAbonar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[420px] rounded-[20px] p-7 border border-purple-400/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
@@ -374,8 +368,8 @@ export default function ModuloDeudas() {
               ? <div className="mb-4"><BarraCuotas monto={modalAbonar.monto} cuotas_pagadas={modalAbonar.cuotas_pagadas} cuotas_total={modalAbonar.cuotas_total} /></div>
               : <p className="text-xs text-zinc-500 mb-4">Pago único — {fmt(modalAbonar.monto)}</p>
             }
-            <label className={labelCls}>Número de cuotas a pagar *</label>
-            <input className={inputCls} type="number" min="1" step="1" placeholder="1"
+            <label htmlFor="cuotas-abono" className={labelCls}>Número de cuotas a pagar *</label>
+            <input id="cuotas-abono" className={inputCls} type="number" min="1" step="1" placeholder="1"
               value={cuotasAbono} onChange={e => setCuotasAbono(e.target.value)} />
             {modalAbonar.cuotas_total && Number(cuotasAbono) > 0 && (
               <p className="mt-2 text-xs text-zinc-400">Monto a registrar: <span className="text-purple-400 font-bold">{fmt(costoPorCuota(modalAbonar.monto, modalAbonar.cuotas_total) * Number(cuotasAbono))}</span></p>
@@ -392,7 +386,6 @@ export default function ModuloDeudas() {
         </div>
       )}
 
-      {/* Modal Editar */}
       {modalEditar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[480px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -400,14 +393,15 @@ export default function ModuloDeudas() {
             <h4 className="text-lg font-extrabold text-amber-400 mb-1">✏️ Editar Deuda</h4>
             <p className="text-xs text-zinc-500 mb-2">Modifica los campos que necesites y guarda.</p>
 
-            <label className={labelCls}>Fuente *</label>
-            <input className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Banco, Tarjeta..." value={modalEditar.fuente} onChange={handleChange} />
+            <label htmlFor="edit-fuente" className={labelCls}>Fuente *</label>
+            <input id="edit-fuente" className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Banco, Tarjeta..." value={modalEditar.fuente} onChange={handleChange} />
 
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
+            <label htmlFor="edit-monto" className={labelCls}>Monto *</label>
+            <input id="edit-monto" className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
 
-            <label className={labelCls}>Categoría</label>
+            <label htmlFor="edit-categoria" className={labelCls}>Categoría</label>
             <select
+              id="edit-categoria"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_categoria"
@@ -422,32 +416,20 @@ export default function ModuloDeudas() {
               ))}
             </select>
 
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
-
-            {/* <label className={labelCls}>Estado</label>
-            <select
-              className={selectCls}
-              style={{ colorScheme: 'dark' }}
-              name="estado"
-              value={modalEditar.estado}
-              onChange={handleChange}
-            >
-              <option value="pendiente" style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>Pendiente</option>
-              <option value="pagada" style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>Pagada</option>
-            </select> */}
+            <label htmlFor="edit-descripcion" className={labelCls}>Descripción</label>
+            <input id="edit-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
 
-            <label className={labelCls}>Cuotas pagadas</label>
-            <input className={inputCls} type="number" name="cuotas_pagadas" min="0" step="1" value={modalEditar.cuotas_pagadas} onChange={handleChange} />
+            <label htmlFor="edit-cuotas-pagadas" className={labelCls}>Cuotas pagadas</label>
+            <input id="edit-cuotas-pagadas" className={inputCls} type="number" name="cuotas_pagadas" min="0" step="1" value={modalEditar.cuotas_pagadas} onChange={handleChange} />
 
-            <label className={labelCls}>Total de cuotas</label>
-            <input className={inputCls} type="number" name="cuotas_total" min="1" step="1" placeholder="Vacío si es pago único" value={modalEditar.cuotas_total} onChange={handleChange} />
+            <label htmlFor="edit-cuotas-total" className={labelCls}>Total de cuotas</label>
+            <input id="edit-cuotas-total" className={inputCls} type="number" name="cuotas_total" min="1" step="1" placeholder="Vacío si es pago único" value={modalEditar.cuotas_total} onChange={handleChange} />
 
-            <label className={labelCls}>Fecha de inicio</label>
-            <input className={inputCls} type="date" name="fecha_inicio" value={modalEditar.fecha_inicio} onChange={handleChange} />
+            <label htmlFor="edit-fecha-inicio" className={labelCls}>Fecha de inicio</label>
+            <input id="edit-fecha-inicio" className={inputCls} type="date" name="fecha_inicio" value={modalEditar.fecha_inicio} onChange={handleChange} />
 
-            <label className={labelCls}>Fecha de fin</label>
-            <input className={inputCls} type="date" name="fecha_fin" value={modalEditar.fecha_fin} onChange={handleChange} />
+            <label htmlFor="edit-fecha-fin" className={labelCls}>Fecha de fin</label>
+            <input id="edit-fecha-fin" className={inputCls} type="date" name="fecha_fin" value={modalEditar.fecha_fin} onChange={handleChange} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
             <div className="mt-6 flex justify-end gap-2.5">
@@ -461,7 +443,6 @@ export default function ModuloDeudas() {
         </div>
       )}
 
-      {/* Modal Eliminar */}
       {confirmarId && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
```

## Frontend/src/pages/ModuloImprevistos.jsx

```diff
diff --git a/Frontend/src/pages/ModuloImprevistos.jsx b/Frontend/src/pages/ModuloImprevistos.jsx
index c2f90af..9ee59ff 100644
--- a/Frontend/src/pages/ModuloImprevistos.jsx
+++ b/Frontend/src/pages/ModuloImprevistos.jsx
@@ -56,16 +56,16 @@ export default function ModuloImprevistos() {
 
   const total = useMemo(() => imprevistos.reduce((a, i) => a + Number(i.monto || 0), 0), [imprevistos])
 
-const abrirEditar = (i) => {
-  setErrorModal(null)
-  setModalEditar({
-    id: i.id, monto: String(i.monto),
-    causa: i.causa || '',
-    fecha_registro: i.fecha ? i.fecha.slice(0, 10) : '',
-    id_categoria: i.id_categoria || '',
-    id_dependientes: i.id_dependientes || '',
-  })
-}
+  const abrirEditar = (i) => {
+    setErrorModal(null)
+    setModalEditar({
+      id: i.id, monto: String(i.monto),
+      causa: i.causa || '',
+      fecha_registro: i.fecha ? i.fecha.slice(0, 10) : '',
+      id_categoria: i.id_categoria || '',
+      id_dependientes: i.id_dependientes || '',
+    })
+  }
 
   const handleChange = (e) => setModalEditar(p => ({ ...p, [e.target.name]: e.target.value }))
 
@@ -139,7 +139,6 @@ const abrirEditar = (i) => {
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* Stat card */}
         <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-8 py-5 sm:py-6 rounded-2xl border border-white/10"
           style={{ background: 'radial-gradient(ellipse at left, rgba(251,146,60,0.35), rgba(249,115,22,0.04))' }}>
           <div>
@@ -154,7 +153,6 @@ const abrirEditar = (i) => {
           </button>
         </article>
 
-        {/* Tabla */}
         <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
 
@@ -178,7 +176,6 @@ const abrirEditar = (i) => {
               </div>
             ) : (
               <>
-                {/* Mobile cards */}
                 <div className="flex flex-col gap-3 md:hidden">
                   {imprevistos.map(i => (
                     <article key={i.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
@@ -201,7 +198,6 @@ const abrirEditar = (i) => {
                   ))}
                 </div>
 
-                {/* Desktop table */}
                 <div className="hidden md:block overflow-x-auto">
                   <table className="w-full min-w-[800px] border-collapse text-left">
                     <thead>
@@ -240,7 +236,6 @@ const abrirEditar = (i) => {
         <p>© <strong className="text-amber-400">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* Modal Editar */}
       {modalEditar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[460px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -248,14 +243,15 @@ const abrirEditar = (i) => {
             <h4 className="text-lg font-extrabold text-orange-400 mb-1">✏️ Editar Imprevisto</h4>
             <p className="text-xs text-zinc-500 mb-2">Modifica los campos que necesites y guarda.</p>
 
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
+            <label htmlFor="edit-monto" className={labelCls}>Monto *</label>
+            <input id="edit-monto" className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
 
-            <label className={labelCls}>Causa</label>
-            <input className={inputCls} type="text" name="causa" maxLength={LIMITES.causa} placeholder="Ej: Reparación, Emergencia médica..." value={modalEditar.causa} onChange={handleChange} />
+            <label htmlFor="edit-causa" className={labelCls}>Causa</label>
+            <input id="edit-causa" className={inputCls} type="text" name="causa" maxLength={LIMITES.causa} placeholder="Ej: Reparación, Emergencia médica..." value={modalEditar.causa} onChange={handleChange} />
 
-            <label className={labelCls}>Categoría</label>
+            <label htmlFor="edit-categoria" className={labelCls}>Categoría</label>
             <select
+              id="edit-categoria"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_categoria"
@@ -270,8 +266,9 @@ const abrirEditar = (i) => {
               ))}
             </select>
 
-            <label className={labelCls}>Dependiente</label>
+            <label htmlFor="edit-dependiente" className={labelCls}>Dependiente</label>
             <select
+              id="edit-dependiente"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_dependientes"
@@ -286,9 +283,8 @@ const abrirEditar = (i) => {
               ))}
             </select> 
           
-
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
+            <label htmlFor="edit-fecha" className={labelCls}>Fecha</label>
+            <input id="edit-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
 
@@ -303,7 +299,6 @@ const abrirEditar = (i) => {
         </div>
       )}
 
-      {/* Modal Eliminar */}
       {confirmarId && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
```

## Frontend/src/pages/Modulofondoemergencia.jsx

```diff
diff --git a/Frontend/src/pages/Modulofondoemergencia.jsx b/Frontend/src/pages/Modulofondoemergencia.jsx
index ca72eae..30ba1a8 100644
--- a/Frontend/src/pages/Modulofondoemergencia.jsx
+++ b/Frontend/src/pages/Modulofondoemergencia.jsx
@@ -24,13 +24,12 @@ const labelCls = 'mt-3.5 block text-[0.72rem] font-bold uppercase tracking-[0.06
 export default function ModuloFondoEmergencia() {
   const { mostrarToast } = useToast()
 
-  const [fondo, setFondo] = useState(null)       // null = todavía no se sabe / no existe
+  const [fondo, setFondo] = useState(null)
   const [movimientos, setMovimientos] = useState([])
   const [cargando, setCargando] = useState(true)
   const [guardando, setGuardando] = useState(false)
   const [errorModal, setErrorModal] = useState(null)
 
-  // Modales
   const [modalCrear, setModalCrear] = useState(false)
   const [modalMeta, setModalMeta] = useState(false)
   const [modalAporte, setModalAporte] = useState(false)
@@ -57,13 +56,15 @@ export default function ModuloFondoEmergencia() {
     }
   }
 
-  useEffect(() => { cargar() }, [])
+  useEffect(() => {
+    void cargar()
+  }, [])
 
   const abrirModal = (setter) => { setErrorModal(null); setMontoInput(''); setDescInput(''); setter(true) }
   const cerrarModales = () => { setModalCrear(false); setModalMeta(false); setModalAporte(false); setModalRetiro(false); setErrorModal(null) }
 
-  // ── Crear fondo ──
   const handleCrear = async () => {
+    if (guardando) return
     const meta = Number(metaInput)
     const errMeta = validarMonto(metaInput, { nombre: 'La meta', permitirCero: true })
     if (errMeta) return setErrorModal(errMeta)
@@ -73,14 +74,14 @@ export default function ModuloFondoEmergencia() {
       if (data.ok) {
         mostrarToast('Fondo de emergencia creado')
         setModalCrear(false)
-        cargar()
+        await cargar()
       } else setErrorModal(data.mensaje || 'Error al crear el fondo')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Editar meta ──
   const handleEditarMeta = async () => {
+    if (guardando) return
     const meta = Number(metaInput)
     const errMeta = validarMonto(metaInput, { nombre: 'La meta', permitirCero: true })
     if (errMeta) return setErrorModal(errMeta)
@@ -90,14 +91,14 @@ export default function ModuloFondoEmergencia() {
       if (data.ok) {
         mostrarToast('Meta actualizada')
         setModalMeta(false)
-        cargar()
+        await cargar()
       } else setErrorModal(data.mensaje || 'Error al actualizar la meta')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Aportar ──
   const handleAporte = async () => {
+    if (guardando) return
     const monto = Number(montoInput)
     const errAporte = primerError(
       validarMonto(montoInput),
@@ -110,14 +111,14 @@ export default function ModuloFondoEmergencia() {
       if (data.ok) {
         mostrarToast('Aporte registrado')
         setModalAporte(false)
-        cargar()
+        await cargar()
       } else setErrorModal(data.mensaje || 'Error al registrar el aporte')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Retirar ──
   const handleRetiro = async () => {
+    if (guardando) return
     const monto = Number(montoInput)
     const errRetiro = primerError(
       validarMonto(montoInput),
@@ -131,7 +132,7 @@ export default function ModuloFondoEmergencia() {
       if (data.ok) {
         mostrarToast('Retiro registrado')
         setModalRetiro(false)
-        cargar()
+        await cargar()
       } else setErrorModal(data.mensaje || 'Error al registrar el retiro')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
@@ -154,7 +155,6 @@ export default function ModuloFondoEmergencia() {
           <p className="text-sm text-zinc-400">Cargando...</p>
 
         ) : !fondo ? (
-          // ── Sin fondo configurado todavía ──
           <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
             <p className="text-4xl mb-3">🛡️</p>
             <h2 className="text-lg font-extrabold text-zinc-100">Todavía no tienes un fondo de emergencia</h2>
@@ -172,7 +172,6 @@ export default function ModuloFondoEmergencia() {
 
         ) : (
           <>
-            {/* ── Resumen ── */}
             <section className="rounded-2xl border border-white/10 p-6"
               style={{ background: 'radial-gradient(ellipse at left, rgba(251,191,36,0.25), rgba(251,191,36,0.03))' }}>
               <div className="flex flex-wrap items-start justify-between gap-4">
@@ -214,7 +213,6 @@ export default function ModuloFondoEmergencia() {
               </div>
             </section>
 
-            {/* ── Historial de movimientos ── */}
             <section>
               <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-500">
                 Movimientos ({movimientos.length})
@@ -252,13 +250,12 @@ export default function ModuloFondoEmergencia() {
         )}
       </main>
 
-      {/* ── Modal: Crear fondo ── */}
       {modalCrear && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-amber-400">🛡️ Crear Fondo de Emergencia</h4>
-            <label className={labelCls}>Meta de ahorro *</label>
-            <input className={inputCls} type="number" min="0" step="0.01" placeholder="Ej: 3000000"
+            <label htmlFor="meta-crear" className={labelCls}>Meta de ahorro *</label>
+            <input id="meta-crear" className={inputCls} type="number" min="0" step="0.01" placeholder="Ej: 3000000"
               value={metaInput} onChange={(e) => setMetaInput(e.target.value)} disabled={guardando} />
             {errorModal && <p className="mt-3 text-xs font-semibold text-red-400">{errorModal}</p>}
             <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
@@ -275,13 +272,12 @@ export default function ModuloFondoEmergencia() {
         </div>
       )}
 
-      {/* ── Modal: Editar meta ── */}
       {modalMeta && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-amber-400">✏️ Editar meta</h4>
-            <label className={labelCls}>Nueva meta *</label>
-            <input className={inputCls} type="number" min="0" step="0.01"
+            <label htmlFor="meta-editar" className={labelCls}>Nueva meta *</label>
+            <input id="meta-editar" className={inputCls} type="number" min="0" step="0.01"
               value={metaInput} onChange={(e) => setMetaInput(e.target.value)} disabled={guardando} />
             {errorModal && <p className="mt-3 text-xs font-semibold text-red-400">{errorModal}</p>}
             <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
@@ -298,16 +294,15 @@ export default function ModuloFondoEmergencia() {
         </div>
       )}
 
-      {/* ── Modal: Aportar ── */}
       {modalAporte && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-emerald-400">+ Registrar aporte</h4>
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" min="0.01" step="0.01" placeholder="Ej: 100000"
+            <label htmlFor="monto-aporte" className={labelCls}>Monto *</label>
+            <input id="monto-aporte" className={inputCls} type="number" min="0.01" step="0.01" placeholder="Ej: 100000"
               value={montoInput} onChange={(e) => setMontoInput(e.target.value)} disabled={guardando} />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" maxLength={LIMITES.descripcion} placeholder="Opcional"
+            <label htmlFor="desc-aporte" className={labelCls}>Descripción</label>
+            <input id="desc-aporte" className={inputCls} type="text" maxLength={LIMITES.descripcion} placeholder="Opcional"
               value={descInput} onChange={(e) => setDescInput(e.target.value)} disabled={guardando} />
             {errorModal && <p className="mt-3 text-xs font-semibold text-red-400">{errorModal}</p>}
             <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
@@ -324,17 +319,16 @@ export default function ModuloFondoEmergencia() {
         </div>
       )}
 
-      {/* ── Modal: Retirar ── */}
       {modalRetiro && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-red-400">− Registrar retiro</h4>
             <p className="mt-1 text-xs text-zinc-500">Saldo disponible: {fmt(saldo)}</p>
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" min="0.01" step="0.01" max={saldo} placeholder="Ej: 50000"
+            <label htmlFor="monto-retiro" className={labelCls}>Monto *</label>
+            <input id="monto-retiro" className={inputCls} type="number" min="0.01" step="0.01" max={saldo} placeholder="Ej: 50000"
               value={montoInput} onChange={(e) => setMontoInput(e.target.value)} disabled={guardando} />
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" maxLength={LIMITES.descripcion} placeholder="Opcional"
+            <label htmlFor="desc-retiro" className={labelCls}>Descripción</label>
+            <input id="desc-retiro" className={inputCls} type="text" maxLength={LIMITES.descripcion} placeholder="Opcional"
               value={descInput} onChange={(e) => setDescInput(e.target.value)} disabled={guardando} />
             {errorModal && <p className="mt-3 text-xs font-semibold text-red-400">{errorModal}</p>}
             <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
```

## Frontend/src/pages/ModulosCategorias.jsx

```diff
diff --git a/Frontend/src/pages/ModulosCategorias.jsx b/Frontend/src/pages/ModulosCategorias.jsx
index 8b4a1d9..d93f785 100644
--- a/Frontend/src/pages/ModulosCategorias.jsx
+++ b/Frontend/src/pages/ModulosCategorias.jsx
@@ -2,8 +2,6 @@ import { useState, useEffect } from 'react'
 import HeaderModulos from '../components/HeaderModulos'
 import { useToast } from '../context/ToastContext'
 import { useNotificaciones } from '../context/NotificacionesContext'
-// activar SOLO si se utilizan mas adelante
-// import { useNavigate, useLocation } from 'react-router-dom'
 
 import {
   getCategorias,
@@ -20,7 +18,6 @@ import {
 } from '../services/api'
 
 
-// Límites de validación para los campos del formulario de categorías.
 const NOMBRE_MAX_LENGTH = 50
 const NOMBRE_MIN_LENGTH = 2
 const DESCRIPCION_MAX_LENGTH = 200
@@ -33,10 +30,6 @@ try {
 }
 
 export default function ModuloCategorias() {
-
-  // activas SOLO si se usan mas adelante
-  // const navigate = useNavigate()
-  // const location = useLocation()
   const { mostrarToast } = useToast()
   const { revisarAhora } = useNotificaciones()
 
@@ -46,55 +39,43 @@ export default function ModuloCategorias() {
   const [categoriaEdit, setCategoriaEdit] = useState(null)
   const [formNombre, setFormNombre] = useState('')
   const [formDesc, setFormDesc] = useState('')
-  // evita doble envío del formulario (doble clic / doble submit)
   const [guardando, setGuardando] = useState(false)
-// agregado pero no revizado, verificar funcionalidad
   const [menuOpen, setMenuOpen] = useState(false)
 
-  // desactivado con el fin de realizar pruebas
-  // useEffect(() => {
-  //   getCategorias()
-  //     .then(data => {
-  //       if (Array.isArray(data)) setCategorias(data)
-  //     })
-  //     .catch(() => {})
-  // }, [])
-
-  // remplaza la funcion anteriormente comentada, en caso de error realizar pruebas
   useEffect(() => {
-  Promise.all([
-    getGastosPorCategoria(),
-    getIngresosPorCategoria(),
-    getAhorrosPorCategoria(),
-    getImprevistosPorCategoria(),
-    getDeudasPorCategoria(),
-  ])
-    .then(([gastos, ingresos, ahorros, imprevistos, deudas]) => {
-      if (!Array.isArray(gastos)) return
-
-      const combinadas = gastos.map(cat => {
-        const ing = ingresos.find(c => c.id === cat.id)
-        const aho = ahorros.find(c => c.id === cat.id)
-        const imp = imprevistos.find(c => c.id === cat.id)
-        const deu = deudas.find(c => c.id === cat.id)
-
-        return {
-          ...cat,
-          total_movimientos:
-            Number(cat.total_gastos || 0) +
-            Number(ing?.total_ingresos || 0) +
-            Number(aho?.total_ahorros || 0) +
-            Number(imp?.total_imprevistos || 0) +
-            Number(deu?.total_deudas || 0),
-        }
+    Promise.all([
+      getGastosPorCategoria(),
+      getIngresosPorCategoria(),
+      getAhorrosPorCategoria(),
+      getImprevistosPorCategoria(),
+      getDeudasPorCategoria(),
+    ])
+      .then(([gastos, ingresos, ahorros, imprevistos, deudas]) => {
+        if (!Array.isArray(gastos)) return
+
+        const combinadas = gastos.map(cat => {
+          const ing = ingresos.find(c => c.id === cat.id)
+          const aho = ahorros.find(c => c.id === cat.id)
+          const imp = imprevistos.find(c => c.id === cat.id)
+          const deu = deudas.find(c => c.id === cat.id)
+
+          return {
+            ...cat,
+            total_movimientos:
+              Number(cat.total_gastos || 0) +
+              Number(ing?.total_ingresos || 0) +
+              Number(aho?.total_ahorros || 0) +
+              Number(imp?.total_imprevistos || 0) +
+              Number(deu?.total_deudas || 0),
+          }
+        })
+
+        setCategorias(combinadas)
       })
-
-      setCategorias(combinadas)
-    })
-    .catch(error => {
-      console.error('Error al cargar categorías combinadas:', error)
-    })
-}, [])
+      .catch(error => {
+        console.error('Error al cargar categorías combinadas:', error)
+      })
+  }, [])
 
   const activas = categorias.filter(c => c.activa == 1 || c.activa === true)
   const inactivas = categorias.filter(c => c.activa == 0 || c.activa === false)
@@ -118,7 +99,7 @@ export default function ModuloCategorias() {
       c => c.nombre.trim().toLowerCase() === nombre.toLowerCase()
     )
     if (yaExiste) return alert('Ya existe una categoría con ese nombre (si esta deshabilitada considera habilitarla)')    
-    if (guardando) return // evita doble envío si ya hay una petición en curso
+    if (guardando) return
 
     setGuardando(true)
     try {
@@ -174,7 +155,7 @@ export default function ModuloCategorias() {
       c => c.id !== categoriaEdit.id && c.nombre.trim().toLowerCase() === nombre.toLowerCase()
     )
     if (yaExiste) return alert('Ya existe una categoría con ese nombre (activa o deshabilitada)')
-    if (guardando) return // evita doble envío si ya hay una petición en curso
+    if (guardando) return
 
     setGuardando(true)
     try {
@@ -279,7 +260,6 @@ export default function ModuloCategorias() {
 
   return (
     <div className="min-h-screen w-full overflow-x-hidden text-white [background:radial-gradient(ellipse_at_30%_20%,#1e3a5f_10%,#0f172a_60%,#1a0f2e_100%)]">
-      {/* HEADER */}
       <HeaderModulos section="Categorías" />
 
       <hr className="my-1 h-px border-0 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
@@ -332,7 +312,6 @@ export default function ModuloCategorias() {
                             {cat.descripcion || 'Sin descripción'}
                           </p>
 
-                          {/* funcion nueva agregada, realizar pruebasy solo es valida si anteriormente se definio el useEffect "total_movimientos" */}
                           <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs">
                             <p className="text-zinc-500">Total movimientos</p>
                             <p className="font-bold text-amber-300">
@@ -371,7 +350,6 @@ export default function ModuloCategorias() {
                   ))}
                 </div>
 
-                {/* TABLA DESKTOP */}
                 <div className="hidden overflow-x-auto md:block">
                   <table className="w-full min-w-[760px] border-collapse text-left">
                     <thead>
@@ -437,20 +415,20 @@ export default function ModuloCategorias() {
                     <article key={cat.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                       <p className="text-sm font-bold text-zinc-500 line-through">{cat.nombre}</p>
                       <p className="mt-1 text-sm text-zinc-600">{cat.descripcion || 'Sin descripción'}</p>
-                      <td className="px-4 py-3 text-right">
-                      <button
-                        onClick={() => handleHabilitar(cat.id)}
-                        className="rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-400"
-                      >
-                        Habilitar
-                      </button>
-                      <button
-                        onClick={() => handleEliminar(cat.id)}
-                        className="ml-2 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-1.5 text-xs font-bold text-red-400"
-                      >
-                        Eliminar
-                      </button>
-                    </td>
+                      <div className="mt-4 flex gap-2">
+                        <button
+                          onClick={() => handleHabilitar(cat.id)}
+                          className="flex-1 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-400"
+                        >
+                          Habilitar
+                        </button>
+                        <button
+                          onClick={() => handleEliminar(cat.id)}
+                          className="flex-1 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-1.5 text-xs font-bold text-red-400"
+                        >
+                          Eliminar
+                        </button>
+                      </div>
                     </article>
                   ))}
                 </div>
@@ -496,8 +474,9 @@ export default function ModuloCategorias() {
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-amber-400">🧩 Nueva Categoría</h4>
 
-            <label className={labelClass}>Nombre *</label>
+            <label htmlFor="nueva-cat-nombre" className={labelClass}>Nombre *</label>
             <input
+              id="nueva-cat-nombre"
               className={inputClass}
               type="text"
               placeholder="Ej: Ropa, Mascotas..."
@@ -509,8 +488,9 @@ export default function ModuloCategorias() {
               disabled={guardando}
             />
 
-            <label className={labelClass}>Descripción</label>
+            <label htmlFor="nueva-cat-desc" className={labelClass}>Descripción</label>
             <input
+              id="nueva-cat-desc"
               className={inputClass}
               type="text"
               placeholder="Descripción opcional"
@@ -545,8 +525,9 @@ export default function ModuloCategorias() {
           <div className="w-full max-w-[420px] rounded-2xl border border-white/10 bg-slate-950/95 p-6 shadow-2xl sm:p-7">
             <h4 className="text-lg font-extrabold text-amber-400">✏️ Editar Categoría</h4>
 
-            <label className={labelClass}>Nombre *</label>
+            <label htmlFor="edit-cat-nombre" className={labelClass}>Nombre *</label>
             <input
+              id="edit-cat-nombre"
               className={inputClass}
               type="text"
               value={categoriaEdit.nombre}
@@ -557,8 +538,9 @@ export default function ModuloCategorias() {
               disabled={guardando}
             />
 
-            <label className={labelClass}>Descripción</label>
+            <label htmlFor="edit-cat-desc" className={labelClass}>Descripción</label>
             <input
+              id="edit-cat-desc"
               className={inputClass}
               type="text"
               value={categoriaEdit.descripcion || ''}
```

## Frontend/src/pages/ModulosDependientes.jsx

```diff
diff --git a/Frontend/src/pages/ModulosDependientes.jsx b/Frontend/src/pages/ModulosDependientes.jsx
index a43808d..a603c5c 100644
--- a/Frontend/src/pages/ModulosDependientes.jsx
+++ b/Frontend/src/pages/ModulosDependientes.jsx
@@ -17,12 +17,9 @@ try {
 const PESO_LABELS = { 1: 'Muy bajo', 2: 'Bajo', 3: 'Medio', 4: 'Alto', 5: 'Muy alto' }
 const RELACIONES  = ['Hijo', 'Hija', 'Hermano', 'Hermana', 'Padre', 'Madre', 'Abuelo', 'Abuela', 'Otro']
 
-// Reglas de validación del formulario de dependientes.
-// Deben coincidir (o ser más estrictas) con las validaciones del backend.
 const NOMBRE_MAX_LENGTH = 80
 const OCUPACION_MAX_LENGTH = 80
 const PESO_VALORES_VALIDOS = [1, 2, 3, 4, 5]
-// Fecha máxima permitida: hoy (un dependiente no puede haber nacido en el futuro)
 const HOY_ISO = (() => {
   const d = new Date()
   return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
@@ -48,7 +45,6 @@ const Dependientes = () => {
   const [mostrarInfo, setMostrarInfo] = useState(false)
   const [editandoId,   setEditandoId]   = useState(null)
   const [formDatos,    setFormDatos]    = useState(FORM_VACIO)
-  // evita doble envío del formulario (doble clic / doble submit)
   const [guardando, setGuardando] = useState(false)
 
   useEffect(() => {
@@ -65,7 +61,7 @@ const Dependientes = () => {
 
     const nombre = formDatos.Nombre.trim()
     const ocupacion = formDatos.Ocupacion.trim()
-    const peso = parseInt(formDatos.Peso_economico)
+    const peso = Number.parseInt(formDatos.Peso_economico, 10)
 
     if (!nombre) return alert('El nombre es obligatorio')
     if (nombre.length > NOMBRE_MAX_LENGTH) {
@@ -82,7 +78,7 @@ const Dependientes = () => {
     if (!PESO_VALORES_VALIDOS.includes(peso)) {
       return alert('El peso económico no es válido')
     }
-    if (guardando) return // evita doble envío si ya hay una petición en curso
+    if (guardando) return
 
     const payload = { ...formDatos, Nombre: nombre, Ocupacion: ocupacion, Peso_economico: peso, Fecha_nacimiento: formDatos.Fecha_nacimiento || null }
 
@@ -139,7 +135,6 @@ const Dependientes = () => {
     <div className="min-h-screen w-full flex flex-col text-white overflow-x-hidden"
       style={{ background: 'radial-gradient(ellipse at 30% 20%, #1e3a5f 10%, #0f172a 60%, #1a0f2e 100%)' }}>
 
-      {/* HEADER */}
       <HeaderModulos section="dependientes" />
 
       <button
@@ -156,17 +151,13 @@ const Dependientes = () => {
       <hr className="my-1 border-none h-px"
         style={{ background: 'linear-gradient(to right, transparent, #fbbf24, transparent)' }} />
 
-      {/* MAIN */}
       <main className="flex-1 flex flex-col w-full max-w-[1400px] mx-auto px-8 py-8 gap-6">
 
-        {/* Bienvenida */}
         <div>
           <p className="text-[#a1a1aa] text-sm">Bienvenido de vuelta</p>
-
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* Stat + botón */}
         <article className="flex items-center justify-between px-8 py-6 rounded-2xl border border-white/10"
           style={{ background: 'radial-gradient(ellipse at left, rgba(99,102,241,0.35), rgba(79,70,229,0.04))' }}>
           <div>
@@ -183,7 +174,6 @@ const Dependientes = () => {
           </button>
         </article>
 
-        {/* Cards */}
         <section className="w-full rounded-2xl border border-white/10 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
 
@@ -242,12 +232,10 @@ const Dependientes = () => {
         </section>
       </main>
 
-      {/* FOOTER */}
       <footer className="w-full py-6 text-center text-zinc-700 text-[0.7rem] font-mono">
         <p>© <strong className="text-[#fbbf24]">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* MODAL */}
       {mostrarModal && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[480px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -257,28 +245,25 @@ const Dependientes = () => {
 
             <form onSubmit={handleSubmit} className="flex flex-col gap-1">
 
-              <label className={labelCls}>Nombre *</label>
-              <input className={inputCls} type="text" name="Nombre" value={formDatos.Nombre} onChange={handleChange} required maxLength={NOMBRE_MAX_LENGTH} disabled={guardando} placeholder="Nombre del dependiente" />
-
+              <label htmlFor="dep-nombre" className={labelCls}>Nombre *</label>
+              <input id="dep-nombre" className={inputCls} type="text" name="Nombre" value={formDatos.Nombre} onChange={handleChange} required maxLength={NOMBRE_MAX_LENGTH} disabled={guardando} placeholder="Nombre del dependiente" />
 
-              <label className={labelCls}>Relación *</label>
-              <select className={`${selectCls} [&>option]:bg-zinc-800`} style={{ colorScheme: 'dark' }} name="Relacion" value={formDatos.Relacion} onChange={handleChange} required disabled={guardando}>
+              <label htmlFor="dep-relacion" className={labelCls}>Relación *</label>
+              <select id="dep-relacion" className={`${selectCls} [&>option]:bg-zinc-800`} style={{ colorScheme: 'dark' }} name="Relacion" value={formDatos.Relacion} onChange={handleChange} required disabled={guardando}>
                 <option value="" className="text-zinc-500">Selecciona una relación</option>
                 {RELACIONES.map(r => (
                   <option key={r} value={r}>{r}</option>
                 ))}
               </select>
               
+              <label htmlFor="dep-ocupacion" className={labelCls}>Ocupación</label>
+              <input id="dep-ocupacion" className={inputCls} type="text" name="Ocupacion" value={formDatos.Ocupacion} onChange={handleChange} maxLength={OCUPACION_MAX_LENGTH} disabled={guardando} placeholder="Ocupación del dependiente" />
 
-              <label className={labelCls}>Ocupación</label>
-              <input className={inputCls} type="text" name="Ocupacion" value={formDatos.Ocupacion} onChange={handleChange} maxLength={OCUPACION_MAX_LENGTH} disabled={guardando} placeholder="Ocupación del dependiente" />
-
-              <label className={labelCls}>Fecha de Nacimiento *</label>
-              <input className={inputCls} type="date" name="Fecha_nacimiento" value={formDatos.Fecha_nacimiento} onChange={handleChange} required max={HOY_ISO} disabled={guardando} />
+              <label htmlFor="dep-fecha" className={labelCls}>Fecha de Nacimiento *</label>
+              <input id="dep-fecha" className={inputCls} type="date" name="Fecha_nacimiento" value={formDatos.Fecha_nacimiento} onChange={handleChange} required max={HOY_ISO} disabled={guardando} />
 
-              <label className={labelCls}>Peso Económico</label>
-              {/* <select className= name="Relacion" value={formDatos.Relacion} onChange={handleChange} required disabled={guardando}> */}
-              <select className={`${selectCls} [&>option]:bg-zinc-800`} style={{ colorScheme: 'dark' }} name="Peso_economico" value={formDatos.Peso_economico} onChange={handleChange} required disabled={guardando}>
+              <label htmlFor="dep-peso" className={labelCls}>Peso Económico</label>
+              <select id="dep-peso" className={`${selectCls} [&>option]:bg-zinc-800`} style={{ colorScheme: 'dark' }} name="Peso_economico" value={formDatos.Peso_economico} onChange={handleChange} required disabled={guardando}>
                 {PESO_VALORES_VALIDOS.map(p => (
                   <option key={p} value={p}>{p} - {PESO_LABELS[p]}</option>
                 ))}
```

## Frontend/src/pages/ModulosGastos.jsx

```diff
diff --git a/Frontend/src/pages/ModulosGastos.jsx b/Frontend/src/pages/ModulosGastos.jsx
index 5201f88..782dc56 100644
--- a/Frontend/src/pages/ModulosGastos.jsx
+++ b/Frontend/src/pages/ModulosGastos.jsx
@@ -138,7 +138,6 @@ export default function ModulosGastos() {
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* Stat card */}
         <article className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-8 py-5 sm:py-6 rounded-2xl border border-white/10"
           style={{ background: 'radial-gradient(ellipse at left, rgba(239,68,68,0.35), rgba(220,38,38,0.04))' }}>
           <div>
@@ -153,7 +152,6 @@ export default function ModulosGastos() {
           </button>
         </article>
 
-        {/* Tabla */}
         <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
 
@@ -177,7 +175,6 @@ export default function ModulosGastos() {
               </div>
             ) : (
               <>
-                {/* Mobile cards */}
                 <div className="flex flex-col gap-3 md:hidden">
                   {gastos.map(g => (
                     <article key={g.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
@@ -200,7 +197,6 @@ export default function ModulosGastos() {
                   ))}
                 </div>
 
-                {/* Desktop table */}
                 <div className="hidden md:block overflow-x-auto">
                   <table className="w-full min-w-[850px] border-collapse text-left">
                     <thead>
@@ -239,7 +235,6 @@ export default function ModulosGastos() {
         <p>© <strong className="text-amber-400">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* Modal Editar */}
       {modalEditar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[460px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -247,14 +242,15 @@ export default function ModulosGastos() {
             <h4 className="text-lg font-extrabold text-red-400 mb-1">✏️ Editar Gasto</h4>
             <p className="text-xs text-zinc-500 mb-2">Modifica los campos que necesites y guarda.</p>
 
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" name="monto" min="50" step="0.01" value={modalEditar.monto} onChange={handleChange} />
+            <label htmlFor="edit-gasto-monto" className={labelCls}>Monto *</label>
+            <input id="edit-gasto-monto" className={inputCls} type="number" name="monto" min="50" step="0.01" value={modalEditar.monto} onChange={handleChange} />
 
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
+            <label htmlFor="edit-gasto-desc" className={labelCls}>Descripción</label>
+            <input id="edit-gasto-desc" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
 
-            <label className={labelCls}>Categoría</label>
+            <label htmlFor="edit-gasto-categoria" className={labelCls}>Categoría</label>
             <select
+              id="edit-gasto-categoria"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_categoria"
@@ -269,8 +265,9 @@ export default function ModulosGastos() {
               ))}
             </select>
 
-            <label className={labelCls}>Dependiente</label>
+            <label htmlFor="edit-gasto-dep" className={labelCls}>Dependiente</label>
             <select
+              id="edit-gasto-dep"
               className={selectCls}
               style={{ colorScheme: 'dark' }}
               name="id_dependientes"
@@ -285,8 +282,8 @@ export default function ModulosGastos() {
               ))}
             </select> 
 
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
+            <label htmlFor="edit-gasto-fecha" className={labelCls}>Fecha</label>
+            <input id="edit-gasto-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
 
@@ -301,7 +298,6 @@ export default function ModulosGastos() {
         </div>
       )}
 
-      {/* Modal Eliminar */}
       {confirmarId && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
```

## Frontend/src/pages/ModulosIngresos.jsx

```diff
diff --git a/Frontend/src/pages/ModulosIngresos.jsx b/Frontend/src/pages/ModulosIngresos.jsx
index b1644be..21deea8 100644
--- a/Frontend/src/pages/ModulosIngresos.jsx
+++ b/Frontend/src/pages/ModulosIngresos.jsx
@@ -237,33 +237,34 @@ export default function ModuloIngresos() {
             <h4 className="text-lg font-extrabold text-emerald-400 mb-1">✏️ Editar Ingreso</h4>
             <p className="text-xs text-zinc-500 mb-2">Modifica los campos que necesites y guarda.</p>
 
-            <label className={labelCls}>Monto *</label>
-            <input className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
-
-            <label className={labelCls}>Fuente</label>
-            <input className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Salario, Freelance..." value={modalEditar.fuente} onChange={handleChange} />
-
-            <label className={labelCls}>Categoría</label>
-            <select
-              className={selectCls}
-              style={{ colorScheme: 'dark' }}
-              name="id_categoria"
-              value={modalEditar.id_categoria}
-              onChange={handleChange}
-            >
-              <option value="" style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>Sin categoría</option>
-              {categorias.filter(c => c.activa == 1).map(c => (
-                <option key={c.id} value={c.id} style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>
-                  {c.nombre}
-                </option>
-              ))}
-            </select>
-
-            <label className={labelCls}>Descripción</label>
-            <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
-
-            <label className={labelCls}>Fecha</label>
-            <input className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
+            <label htmlFor="edit-monto" className={labelCls}>Monto *</label>
+            <input id="edit-monto" className={inputCls} type="number" name="monto" min="0.01" step="0.01" value={modalEditar.monto} onChange={handleChange} />
+
+            <label htmlFor="edit-fuente" className={labelCls}>Fuente</label>
+            <input id="edit-fuente" className={inputCls} type="text" name="fuente" maxLength={LIMITES.fuente} placeholder="Ej: Salario, Freelance..." value={modalEditar.fuente} onChange={handleChange} />
+
+            <label htmlFor="edit-categoria" className={labelCls}>Categoría</label>
+              <select
+                  id="edit-categoria"
+                  className={selectCls}
+                  style={{ colorScheme: 'dark' }}
+                  name="id_categoria"
+                  value={modalEditar.id_categoria}
+                  onChange={handleChange}
+              >
+            <option value="" style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>Sin categoría</option>
+                {categorias.filter(c => c.activa == 1).map(c => (
+            <option key={c.id} value={c.id} style={{ backgroundColor: '#1f2937', color: '#f4f4f5' }}>
+            {c.nombre}
+            </option>
+                    ))}
+              </select>
+
+            <label htmlFor="edit-descripcion" className={labelCls}>Descripción</label>
+            <input id="edit-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcion} placeholder="Descripción opcional" value={modalEditar.descripcion} onChange={handleChange} />
+
+            <label htmlFor="edit-fecha" className={labelCls}>Fecha</label>
+            <input id="edit-fecha" className={inputCls} type="date" name="fecha_registro" max={hoyISO()} value={modalEditar.fecha_registro} onChange={handleChange} />
 
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
 
```

## Frontend/src/pages/ModulosPresupuestos.jsx

```diff
diff --git a/Frontend/src/pages/ModulosPresupuestos.jsx b/Frontend/src/pages/ModulosPresupuestos.jsx
index e38955a..23c9fb5 100644
--- a/Frontend/src/pages/ModulosPresupuestos.jsx
+++ b/Frontend/src/pages/ModulosPresupuestos.jsx
@@ -18,7 +18,6 @@ const fmtFecha = (f) => {
 const inputCls  = 'mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-amber-400/60 focus:ring-2 focus:ring-amber-400/20'
 const labelCls  = 'mt-3.5 block text-[0.72rem] font-bold uppercase tracking-[0.06em] text-zinc-400'
 
-// Barra visual de ejecución por categoría
 const BarraEjecucion = ({ label, presupuestado, ejecutado, color }) => {
   if (!presupuestado) return null
   const pct = Math.min(100, (ejecutado / presupuestado) * 100)
@@ -39,7 +38,6 @@ const BarraEjecucion = ({ label, presupuestado, ejecutado, color }) => {
   )
 }
 
-// Validación del perfil: mismas reglas que el backend y el móvil.
 const CLAVES_PCT = ['gastos', 'deudas', 'imprevistos', 'ahorros', 'emergencia']
 const validarPerfilForm = (form) => {
   const dia = Number(form.dia_corte)
@@ -54,17 +52,14 @@ const validarPerfilForm = (form) => {
   )
 }
 
-// Formulario de perfil (crear / editar)
 const DEFAULTS = { nombre: '', descripcion: '', dia_corte: '28', gastos: '40', deudas: '20', imprevistos: '15', ahorros: '10', emergencia: '15' }
 
 function FormPerfil({ inicial, onGuardar, onCancelar, cargando, error }) {
   const [form, setForm] = useState(inicial || DEFAULTS)
 
   const suma = ['gastos', 'deudas', 'imprevistos', 'ahorros', 'emergencia']
-    .reduce((a, k) => a + (parseFloat(form[k]) || 0), 0)
+    .reduce((a, k) => a + (Number.parseFloat(form[k]) || 0), 0)
 
-  // const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
-  // Dentro de FormPerfil — bloquea el día de corte a 1–28 mientras escribís
   const handleChange = (e) => {
     const { name, value } = e.target
     if (name === 'dia_corte') {
@@ -77,14 +72,14 @@ function FormPerfil({ inicial, onGuardar, onCancelar, cargando, error }) {
 
   return (
     <div className="flex flex-col gap-1">
-      <label className={labelCls}>Nombre del perfil *</label>
-      <input className={inputCls} type="text" name="nombre" maxLength={LIMITES.nombrePresupuesto} placeholder="Ej: Perfil austero, Normal..." value={form.nombre} onChange={handleChange} />
+      <label htmlFor="perfil-nombre" className={labelCls}>Nombre del perfil *</label>
+      <input id="perfil-nombre" className={inputCls} type="text" name="nombre" maxLength={LIMITES.nombrePresupuesto} placeholder="Ej: Perfil austero, Normal..." value={form.nombre} onChange={handleChange} />
 
-      <label className={labelCls}>Descripción</label>
-      <input className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcionPresupuesto} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
+      <label htmlFor="perfil-descripcion" className={labelCls}>Descripción</label>
+      <input id="perfil-descripcion" className={inputCls} type="text" name="descripcion" maxLength={LIMITES.descripcionPresupuesto} placeholder="Descripción opcional" value={form.descripcion} onChange={handleChange} />
 
-      <label className={labelCls}>Día de corte (1–31)</label>
-      <input className={inputCls} type="number" name="dia_corte" min="1" max="31" value={form.dia_corte} onChange={handleChange} />
+      <label htmlFor="perfil-dia-corte" className={labelCls}>Día de corte (1–31)</label>
+      <input id="perfil-dia-corte" className={inputCls} type="number" name="dia_corte" min="1" max="31" value={form.dia_corte} onChange={handleChange} />
 
       <p className={`${labelCls} mb-2`}>Distribución del presupuesto (%)</p>
 
@@ -96,10 +91,10 @@ function FormPerfil({ inicial, onGuardar, onCancelar, cargando, error }) {
         { key: 'emergencia',  label: 'Emergencia',  color: 'text-blue-400'   },
       ].map(({ key, label, color }) => (
         <div key={key} className="flex items-center gap-3 mt-2">
-          <span className={`text-xs font-bold w-24 shrink-0 ${color}`}>{label}</span>
+          <label htmlFor={`perfil-pct-${key}`} className={`text-xs font-bold w-24 shrink-0 ${color}`}>{label}</label>
           <input
             className="flex-1 accent-amber-400 cursor-pointer"
-            type="range" name={key} min="0" max="100" step="1"
+            type="range" name={key} min="0" max="100" step="1" id={`perfil-pct-${key}`}
             value={form[key]} onChange={handleChange}
           />
           <input
@@ -111,7 +106,6 @@ function FormPerfil({ inicial, onGuardar, onCancelar, cargando, error }) {
         </div>
       ))}
 
-      {/* Indicador de suma */}
       <div className={`mt-3 flex items-center justify-between rounded-xl px-4 py-2.5 border ${Math.abs(suma - 100) < 0.01 ? 'border-emerald-400/30 bg-emerald-400/10' : 'border-red-400/30 bg-red-400/10'}`}>
         <span className="text-xs font-bold text-zinc-400">Total asignado</span>
         <span className={`text-sm font-black ${Math.abs(suma - 100) < 0.01 ? 'text-emerald-400' : 'text-red-400'}`}>
@@ -146,13 +140,12 @@ export default function ModuloPresupuestos() {
   const [modalAjustar,  setModalAjustar]  = useState(false)
   const [confirmarId,   setConfirmarId]   = useState(null)
   const [confirmarCierre, setConfirmarCierre] = useState(false)
-  const [confirmarCambio, setConfirmarCambio] = useState(null) // id del perfil a activar, pendiente de cerrar período actual
+  const [confirmarCambio, setConfirmarCambio] = useState(null)
   const [cambiandoPerfil, setCambiandoPerfil] = useState(false)
   const [ingresoInput,  setIngresoInput]  = useState('')
   const [guardando,     setGuardando]     = useState(false)
   const [eliminando,    setEliminando]    = useState(false)
   const [errorModal,    setErrorModal]    = useState(null)
-  
 
   const cargar = async () => {
     setCargando(true)
@@ -160,23 +153,18 @@ export default function ModuloPresupuestos() {
       const [p, per] = await Promise.allSettled([getPerfilesPrespuesto(), getPeriodoActivo()])
       if (p.status === 'fulfilled') setPerfiles(p.value?.data ?? [])
       if (per.status === 'fulfilled') setPeriodo(per.value?.data ?? null)
-    } catch {}
+    } catch (err) {
+      console.error(err)
+    }
     finally { setCargando(false) }
   }
 
-  useEffect(() => { cargar() }, [])
+  useEffect(() => {
+    cargar().catch(err => console.error("Error al cargar:", err))
+  }, [])
 
   const perfilActivo = useMemo(() => perfiles.find(p => p.Activo), [perfiles])
 
-  // ── Activar perfil ──
-  // const handleActivar = async (id) => {
-  //   try {
-  //     await activarPerfil(id)
-  //     cargar()
-  //   } catch (e) { alert(e.message) }
-  // }
-
- // ── Activar perfil ──
   const handleActivar = async (id) => {
     if (periodo) { setConfirmarCambio(id); return }
     try {
@@ -187,7 +175,6 @@ export default function ModuloPresupuestos() {
     } catch (e) { alert(e.message) }
   }
 
-  // ── Cerrar período actual + activar otro perfil, en un solo paso ──
   const handleCambiarPerfil = async () => {
     if (!confirmarCambio) return
     setCambiandoPerfil(true)
@@ -206,18 +193,16 @@ export default function ModuloPresupuestos() {
     }
   }
 
-  // ── Eliminar perfil ──
   const handleEliminar = async () => {
     setEliminando(true)
     try {
       await eliminarPerfil(confirmarId)
       setConfirmarId(null)
-      cargar()
+      await cargar()
     } catch (e) { alert(e.message) }
     finally { setEliminando(false) }
   }
 
-  // ── Crear perfil ──
   const handleCrear = async (form) => {
     setErrorModal(null)
     const errForm = validarPerfilForm(form)
@@ -233,13 +218,12 @@ export default function ModuloPresupuestos() {
         Porcentaje_ahorros: Number(form.ahorros),
         Porcentaje_emergencia: Number(form.emergencia),
       })
-      if (data.ok) { setModalCrear(false); cargar() }
+      if (data.ok) { setModalCrear(false); await cargar() }
       else setErrorModal(data.mensaje || 'Error al crear')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Editar perfil ──
   const handleEditar = async (form) => {
     setErrorModal(null)
     const errForm = validarPerfilForm(form)
@@ -255,49 +239,48 @@ export default function ModuloPresupuestos() {
         Porcentaje_ahorros: Number(form.ahorros),
         Porcentaje_emergencia: Number(form.emergencia),
       })
-      if (data.ok) { setModalEditar(null); cargar() }
+      if (data.ok) { setModalEditar(null); await cargar() }
       else setErrorModal(data.mensaje || 'Error al editar')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Abrir período ──
   const handleAbrirPeriodo = async () => {
     setErrorModal(null)
     const errIngreso = validarMonto(ingresoInput, { nombre: 'El ingreso estimado', permitirCero: true })
     if (errIngreso) return setErrorModal(errIngreso)
-    const ingreso = parseFloat(ingresoInput)
+    const ingreso = Number.parseFloat(ingresoInput)
     setGuardando(true)
     try {
       const data = await abrirPeriodo(ingreso)
-      if (data.ok) { setModalAbrirPer(false); setIngresoInput(''); cargar() }
+      if (data.ok) { setModalAbrirPer(false); setIngresoInput(''); await cargar() }
       else setErrorModal(data.mensaje || 'Error al abrir período')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Ajustar ingreso ──
   const handleAjustarIngreso = async () => {
     setErrorModal(null)
     const errIngreso = validarMonto(ingresoInput, { nombre: 'El ingreso estimado', permitirCero: true })
     if (errIngreso) return setErrorModal(errIngreso)
-    const ingreso = parseFloat(ingresoInput)
+    const ingreso = Number.parseFloat(ingresoInput)
     setGuardando(true)
     try {
       const data = await ajustarIngresoPeriodo(ingreso)
-      if (data.ok) { setModalAjustar(false); setIngresoInput(''); cargar() }
+      if (data.ok) { setModalAjustar(false); setIngresoInput(''); await cargar() }
       else setErrorModal(data.mensaje || 'Error al ajustar')
     } catch { setErrorModal('Error al conectar con el servidor') }
     finally { setGuardando(false) }
   }
 
-  // ── Cerrar período ──
   const handleCerrarPeriodo = async () => {
     setGuardando(true)
     try {
       const data = await cerrarPeriodo()
-      if (data.ok) { setConfirmarCierre(false); cargar() }
-    } catch {}
+      if (data.ok) { setConfirmarCierre(false); await cargar() }
+    } catch (err) {
+      console.error(err)
+    }
     finally { setGuardando(false) }
   }
 
@@ -323,7 +306,6 @@ export default function ModuloPresupuestos() {
           <h2 className="text-xl sm:text-2xl font-extrabold text-white">{usuario?.nombre || 'Usuario'} <span>👋</span></h2>
         </div>
 
-        {/* ── Período activo ── */}
         {periodo ? (
           <section className="rounded-2xl border border-amber-400/30 p-5 sm:p-7 flex flex-col gap-4"
             style={{ background: 'radial-gradient(ellipse at top left, rgba(245,158,11,0.18), rgba(15,23,42,0.6))' }}>
@@ -348,7 +330,6 @@ export default function ModuloPresupuestos() {
               </div>
             </div>
 
-            {/* Montos por categoría */}
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
               {[
                 { key: 'Monto_gastos',      label: 'Gastos',      color: '#f87171' },
@@ -368,7 +349,6 @@ export default function ModuloPresupuestos() {
               </div>
             </div>
 
-            {/* Ingreso estimado vs real */}
             <div className="grid grid-cols-2 gap-3">
               <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                 <p className="text-[0.72rem] font-bold uppercase tracking-wider text-zinc-400 mb-1">Ingreso estimado</p>
@@ -397,7 +377,6 @@ export default function ModuloPresupuestos() {
           </section>
         )}
 
-        {/* ── Lista de perfiles ── */}
         <section className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
           style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(16px)' }}>
 
@@ -443,7 +422,7 @@ export default function ModuloPresupuestos() {
                       </div>
                       <div className="flex gap-2 flex-wrap shrink-0">
                         {!p.Activo && (
-                          <button onClick={() => handleActivar(p.ID_presupuesto)}
+                          <button onClick={() => handleActivar(p.ID_presupuesto).catch(err => alert(err.message))}
                             className="px-3.5 py-1.5 rounded-lg text-xs font-bold border border-emerald-400/50 bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20 transition-colors">
                             Activar
                           </button>
@@ -481,7 +460,6 @@ export default function ModuloPresupuestos() {
         <p>© <strong className="text-amber-400">2026 Ahorrapp</strong>. Todos los derechos reservados.</p>
       </footer>
 
-      {/* Modal Crear */}
       {modalCrear && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[500px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -493,7 +471,6 @@ export default function ModuloPresupuestos() {
         </div>
       )}
 
-      {/* Modal Editar */}
       {modalEditar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[500px] rounded-[20px] p-7 border border-white/[0.12] shadow-[0_24px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto"
@@ -505,7 +482,6 @@ export default function ModuloPresupuestos() {
         </div>
       )}
 
-      {/* Modal Abrir período */}
       {modalAbrirPer && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-amber-400/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
@@ -513,8 +489,8 @@ export default function ModuloPresupuestos() {
             <h4 className="text-lg font-extrabold text-amber-400 mb-1">📅 Abrir nuevo período</h4>
             <p className="text-xs text-zinc-500 mb-1">Perfil activo: <span className="text-zinc-300 font-semibold">{perfilActivo?.Nombre}</span></p>
             <p className="text-xs text-zinc-500 mb-1">El ingreso estimado se usará para distribuir el presupuesto. Puedes ajustarlo después.</p>
-            <label className={labelCls}>Ingreso estimado *</label>
-            <input className={inputCls} type="number" min="0" step="1000" placeholder="Ej: 3000000"
+            <label htmlFor="ingreso-input" className={labelCls}>Ingreso estimado *</label>
+            <input id="ingreso-input" className={inputCls} type="number" min="0" step="1000" placeholder="Ej: 3000000"
               value={ingresoInput} onChange={e => setIngresoInput(e.target.value)} />
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
             <div className="mt-6 flex justify-end gap-2.5">
@@ -528,39 +504,37 @@ export default function ModuloPresupuestos() {
         </div>
       )}
 
-      {/* Modal Ajustar ingreso */}
       {modalAjustar && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-amber-400/20 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
             style={{ background: 'rgba(15,23,42,0.97)' }}>
-            <h4 className="text-lg font-extrabold text-amber-400 mb-1">🔧 Ajustar ingreso estimado</h4>
-            <p className="text-xs text-zinc-500 mb-1">Esto recalculará los montos de cada categoría automáticamente.</p>
-            <label className={labelCls}>Nuevo ingreso estimado *</label>
-            <input className={inputCls} type="number" min="0" step="1000" placeholder="Ej: 3500000"
+            <h4 className="text-lg font-extrabold text-amber-400 mb-1">⚙️ Ajustar ingreso estimado</h4>
+            <p className="text-xs text-zinc-500 mb-3">Los montos asignados a cada módulo se recalcularán automáticamente.</p>
+            <label htmlFor="ajuste-input" className={labelCls}>Nuevo ingreso estimado *</label>
+            <input id="ajuste-input" className={inputCls} type="number" min="0" step="1000" placeholder="Ej: 3000000"
               value={ingresoInput} onChange={e => setIngresoInput(e.target.value)} />
             {errorModal && <p className="mt-3 p-[10px_14px] rounded-[10px] bg-red-400/[0.12] border border-red-400/35 text-red-400 text-[0.8rem] font-semibold">{errorModal}</p>}
             <div className="mt-6 flex justify-end gap-2.5">
               <button onClick={() => setModalAjustar(false)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">Cancelar</button>
               <button onClick={handleAjustarIngreso} disabled={guardando} className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-[#0f172a] disabled:opacity-50 disabled:cursor-not-allowed"
                 style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
-                {guardando ? 'Ajustando...' : 'Confirmar ajuste'}
+                {guardando ? 'Ajustando...' : 'Ajustar ingreso'}
               </button>
             </div>
           </div>
         </div>
       )}
 
-      {/* Modal Cerrar período */}
       {confirmarCierre && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
           <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
             style={{ background: 'rgba(15,23,42,0.97)' }}>
-            <h4 className="text-lg font-extrabold text-red-400 mb-2">🔒 ¿Cerrar el período?</h4>
-            <p className="text-sm text-zinc-400">El sistema calculará el ingreso real y el saldo sobrante se acumulará al siguiente período.</p>
+            <h4 className="text-lg font-extrabold text-red-400 mb-2">🔒 ¿Cerrar período?</h4>
+            <p className="text-sm text-zinc-400 mb-4">El período actual se cerrará y no podrás registrar más movimientos en él. Esta acción es irreversible.</p>
             <div className="mt-6 flex justify-end gap-2.5">
               <button onClick={() => setConfirmarCierre(false)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">Cancelar</button>
               <button onClick={handleCerrarPeriodo} disabled={guardando} className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
-                style={{ background: guardando ? 'rgba(248,113,113,0.4)' : 'linear-gradient(135deg, #f87171, #ef4444)' }}>
+                style={{ background: 'linear-gradient(135deg, #f87171, #ef4444)' }}>
                 {guardando ? 'Cerrando...' : 'Cerrar período'}
               </button>
             </div>
@@ -568,17 +542,16 @@ export default function ModuloPresupuestos() {
         </div>
       )}
 
-      {/* Modal Eliminar perfil */}
       {confirmarId && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
-          <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
+          <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
             style={{ background: 'rgba(15,23,42,0.97)' }}>
             <h4 className="text-lg font-extrabold text-red-400 mb-2">🗑️ ¿Eliminar perfil?</h4>
-            <p className="text-sm text-zinc-400">Esta acción no se puede deshacer. Solo se puede eliminar si no tiene períodos asociados.</p>
+            <p className="text-sm text-zinc-400">Esta acción no se puede deshacer.</p>
             <div className="mt-6 flex justify-end gap-2.5">
               <button onClick={() => setConfirmarId(null)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">Cancelar</button>
               <button onClick={handleEliminar} disabled={eliminando} className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed"
-                style={{ background: eliminando ? 'rgba(248,113,113,0.4)' : 'linear-gradient(135deg, #f87171, #ef4444)' }}>
+                style={{ background: 'linear-gradient(135deg, #f87171, #ef4444)' }}>
                 {eliminando ? 'Eliminando...' : 'Eliminar'}
               </button>
             </div>
@@ -586,32 +559,22 @@ export default function ModuloPresupuestos() {
         </div>
       )}
 
-      {/* Modal Cambiar de perfil (cierra período actual + activa otro) */}
       {confirmarCambio && (
         <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
-          <div className="w-full max-w-[420px] rounded-[20px] p-7 border border-amber-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
+          <div className="w-full max-w-[400px] rounded-[20px] p-7 border border-amber-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
             style={{ background: 'rgba(15,23,42,0.97)' }}>
-            <h4 className="text-lg font-extrabold text-amber-400 mb-2">🔁 ¿Cambiar de perfil?</h4>
-            <p className="text-sm text-zinc-400">
-              Tienes un período activo en <strong className="text-zinc-200">{perfilActivo?.Nombre}</strong>.
-              Para activar este otro perfil, primero hay que <strong className="text-zinc-200">cerrar el período actual</strong>
-              {' '}. Después podrás abrir uno nuevo con el perfil elegido.
-            </p>
+            <h4 className="text-lg font-extrabold text-amber-400 mb-2">⚠️ Cambiar de perfil</h4>
+            <p className="text-sm text-zinc-400 mb-4">Tienes un período abierto. Para activar este perfil, el período actual se cerrará automáticamente. ¿Deseas continuar?</p>
             <div className="mt-6 flex justify-end gap-2.5">
-              <button onClick={() => setConfirmarCambio(null)} disabled={cambiandoPerfil}
-                className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">
-                Cancelar
-              </button>
-              <button onClick={handleCambiarPerfil} disabled={cambiandoPerfil}
-                className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-[#0f172a] disabled:opacity-50 disabled:cursor-not-allowed"
+              <button onClick={() => setConfirmarCambio(null)} className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">Cancelar</button>
+              <button onClick={handleCambiarPerfil} disabled={cambiandoPerfil} className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-[#0f172a] disabled:opacity-50 disabled:cursor-not-allowed"
                 style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
-                {cambiandoPerfil ? 'Cambiando...' : 'Cerrar período y cambiar'}
+                {cambiandoPerfil ? 'Procesando...' : 'Cerrar y activar'}
               </button>
             </div>
           </div>
         </div>
       )}
-
     </div>
   )
 }
\ No newline at end of file
```
