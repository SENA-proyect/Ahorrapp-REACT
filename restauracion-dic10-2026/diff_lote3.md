# Lote 3 - Diff funcional..Juan


## Frontend/src/pages/PanelAdmin.jsx

```diff
diff --git a/Frontend/src/pages/PanelAdmin.jsx b/Frontend/src/pages/PanelAdmin.jsx
index 9afe209..e24f8f4 100644
--- a/Frontend/src/pages/PanelAdmin.jsx
+++ b/Frontend/src/pages/PanelAdmin.jsx
@@ -20,7 +20,7 @@ export default function PanelAdmin() {
       }
     };
 
-    cargarUsuarios();
+    cargarUsuarios().catch(err => console.error(err));
   }, []);
 
   useEffect(() => {
@@ -33,7 +33,7 @@ export default function PanelAdmin() {
       }
     };
 
-    cargarDependientes();
+    cargarDependientes().catch(err => console.error(err));
   }, []);
 
   useEffect(() => {
@@ -48,7 +48,7 @@ export default function PanelAdmin() {
       }
     };
 
-    cargarActividad();
+    cargarActividad().catch(err => console.error(err));
   }, []);
 
   const linksNav = [
@@ -79,7 +79,6 @@ export default function PanelAdmin() {
   return (
     <div className="min-h-screen bg-[#080c18] flex">
 
-      {/* Sidebar */}
       <aside className="w-64 bg-[#0d1526] border-r border-[#1c2942] fixed top-0 left-0 h-screen flex flex-col p-5 z-10">
 
         <div className="mb-8">
@@ -112,7 +111,6 @@ export default function PanelAdmin() {
         </div>
       </aside>
 
-      {/* Contenido principal */}
       <main className="flex-1 ml-64 p-8 flex flex-col gap-6">
 
         <header className="flex items-center justify-between">
@@ -128,7 +126,6 @@ export default function PanelAdmin() {
           </div>
         </header>
 
-        {/* Tarjetas de estadisticas */}
         <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
 
           <div className="bg-[#0d1526] border border-[#1c2942] rounded-xl p-5 flex flex-col gap-3">
@@ -161,10 +158,8 @@ export default function PanelAdmin() {
             <p className="text-xs text-[#9aa6c4]">Total registrados</p>
           </div>
 
-
         </section>
 
-        {/* Actividad reciente */}
         <section className="bg-[#0d1526] border border-[#1c2942] rounded-xl p-5 flex-1">
           <h2 className="text-base font-semibold text-[#f4f1e8] mb-4">Actividad reciente</h2>
 
@@ -197,4 +192,4 @@ export default function PanelAdmin() {
       </main>
     </div>
   );
-}
+}
\ No newline at end of file
```

## Frontend/src/pages/PanelUsuarios.jsx

```diff
diff --git a/Frontend/src/pages/PanelUsuarios.jsx b/Frontend/src/pages/PanelUsuarios.jsx
index 68bb43d..459b1f8 100644
--- a/Frontend/src/pages/PanelUsuarios.jsx
+++ b/Frontend/src/pages/PanelUsuarios.jsx
@@ -33,8 +33,8 @@ export default function PanelUsuarios() {
   const [cargandoModal, setCargandoModal] = useState(false);
 
   useEffect(() => {
-    getUsuarios();
-  }, []);
+    void getUsuarios()
+  }, [])
 
   const getUsuarios = async () => {
     try {
@@ -197,7 +197,7 @@ export default function PanelUsuarios() {
       {/* HEADER */}
       <header className="flex items-center gap-4 p-6 border-b border-[#1c2942]">
         <Link to="/PanelAdmin">
-          <button className="flex items-center gap-2 bg-[#0d1526] border border-[#1c2942] text-[#9aa6c4] hover:text-[#e0b855] hover:border-[#e0b855]/40 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200">
+          <button type="button" className="flex items-center gap-2 bg-[#0d1526] border border-[#1c2942] text-[#9aa6c4] hover:text-[#e0b855] hover:border-[#e0b855]/40 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
               <line x1="19" y1="12" x2="5" y2="12" />
               <polyline points="12 19 5 12 12 5" />
@@ -220,113 +220,120 @@ export default function PanelUsuarios() {
 
       {/* MAIN */}
       <main className="p-6">
-  {usuarios.length === 0 ? (
-    <p className="text-[#9aa6c4] text-sm">
-      No hay usuarios registrados.
-    </p>
-  ) : (
-    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
-      {usuarios.map((usuario) => (
-        <div
-          key={usuario.ID_usuario}
-          className="bg-[#0d1526] border border-[#1c2942] rounded-xl p-5 flex flex-col gap-4"
-        >
-          {/* Encabezado */}
-          <div className="flex items-center gap-3">
-            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium bg-[#85b7eb]/10 text-[#85b7eb]">
-              {getIniciales(usuario.Nombre, usuario.Apellido)}
-            </div>
-
-            <div>
-              <p className="text-sm font-medium text-[#f4f1e8]">
-                {usuario.Nombre} {usuario.Apellido || ""}
-              </p>
-              <p className="text-xs text-[#7d8aa8]">
-                ID {usuario.ID_usuario} · {usuario.Cargo || 'sin rol'}
-              </p>
-            </div>
-          </div>
+        {usuarios.length === 0 ? (
+          <p className="text-[#9aa6c4] text-sm">
+            No hay usuarios registrados.
+          </p>
+        ) : (
+          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
+            {usuarios.map((usuario) => (
+              <div
+                key={usuario.ID_usuario}
+                className="bg-[#0d1526] border border-[#1c2942] rounded-xl p-5 flex flex-col gap-4"
+              >
+                {/* Encabezado */}
+                <div className="flex items-center gap-3">
+                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium bg-[#85b7eb]/10 text-[#85b7eb]">
+                    {getIniciales(usuario.Nombre, usuario.Apellido)}
+                  </div>
+
+                  <div>
+                    <p className="text-sm font-medium text-[#f4f1e8]">
+                      {usuario.Nombre} {usuario.Apellido || ""}
+                    </p>
+                    <p className="text-xs text-[#7d8aa8]">
+                      ID {usuario.ID_usuario} · {usuario.Cargo || 'sin rol'}
+                    </p>
+                  </div>
+                </div>
 
-          {/* Email */}
-          <div className="border-t border-[#1c2942] pt-3 flex items-center gap-2">
-            <svg
-              className="w-4 h-4 text-[#7d8aa8]"
-              fill="none"
-              stroke="currentColor"
-              strokeWidth="2"
-              strokeLinecap="round"
-              strokeLinejoin="round"
-              viewBox="0 0 24 24"
-            >
-              <rect x="2" y="4" width="20" height="16" rx="2" />
-              <path d="m22 6-10 7L2 6" />
-            </svg>
+                {/* Email */}
+                <div className="border-t border-[#1c2942] pt-3 flex items-center gap-2">
+                  <svg
+                    className="w-4 h-4 text-[#7d8aa8]"
+                    fill="none"
+                    stroke="currentColor"
+                    strokeWidth="2"
+                    strokeLinecap="round"
+                    strokeLinejoin="round"
+                    viewBox="0 0 24 24"
+                  >
+                    <rect x="2" y="4" width="20" height="16" rx="2" />
+                    <path d="m22 6-10 7L2 6" />
+                  </svg>
 
-            <span className="text-sm text-[#9aa6c4] truncate">
-              {usuario.Email}
-            </span>
-          </div>
+                  <span className="text-sm text-[#9aa6c4] truncate">
+                    {usuario.Email}
+                  </span>
+                </div>
 
-          {/* Acciones */}
-          <div className="flex gap-2">
-            <button
-              onClick={() => handleEditar(usuario)}
-              className="flex-1 flex items-center justify-center gap-2 border border-[#1c2942] text-[#9aa6c4] hover:text-[#e0b855] hover:border-[#e0b855]/40 rounded-lg py-2 text-sm font-medium transition-colors duration-200"
-            >
-              <svg
-                className="w-4 h-4"
-                fill="none"
-                stroke="currentColor"
-                strokeWidth="2"
-                strokeLinecap="round"
-                strokeLinejoin="round"
-                viewBox="0 0 24 24"
-              >
-                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
-                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
-              </svg>
-              Editar
-            </button>
-
-            <button
-              onClick={() => handleBorrar(usuario.ID_usuario)}
-              className="flex-1 flex items-center justify-center gap-2 border border-red-900/40 text-red-300 hover:bg-red-900/20 rounded-lg py-2 text-sm font-medium transition-colors duration-200"
-            >
-              <svg
-                className="w-4 h-4"
-                fill="none"
-                stroke="currentColor"
-                strokeWidth="2"
-                strokeLinecap="round"
-                strokeLinejoin="round"
-                viewBox="0 0 24 24"
-              >
-                <polyline points="3 6 5 6 21 6" />
-                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
-              </svg>
-              Borrar
-            </button>
+                {/* Acciones */}
+                <div className="flex gap-2">
+                  <button
+                    type="button"
+                    onClick={() => handleEditar(usuario)}
+                    className="flex-1 flex items-center justify-center gap-2 border border-[#1c2942] text-[#9aa6c4] hover:text-[#e0b855] hover:border-[#e0b855]/40 rounded-lg py-2 text-sm font-medium transition-colors duration-200"
+                  >
+                    <svg
+                      className="w-4 h-4"
+                      fill="none"
+                      stroke="currentColor"
+                      strokeWidth="2"
+                      strokeLinecap="round"
+                      strokeLinejoin="round"
+                      viewBox="0 0 24 24"
+                    >
+                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
+                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
+                    </svg>
+                    Editar
+                  </button>
+
+                  <button
+                    type="button"
+                    onClick={() => handleBorrar(usuario.ID_usuario)}
+                    className="flex-1 flex items-center justify-center gap-2 border border-red-900/40 text-red-300 hover:bg-red-900/20 rounded-lg py-2 text-sm font-medium transition-colors duration-200"
+                  >
+                    <svg
+                      className="w-4 h-4"
+                      fill="none"
+                      stroke="currentColor"
+                      strokeWidth="2"
+                      strokeLinecap="round"
+                      strokeLinejoin="round"
+                      viewBox="0 0 24 24"
+                    >
+                      <polyline points="3 6 5 6 21 6" />
+                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
+                    </svg>
+                    Borrar
+                  </button>
+                </div>
+              </div>
+            ))}
           </div>
-        </div>
-      ))}
-    </div>
-  )}
-</main>
+        )}
+      </main>
 
       {/* MODAL */}
       {modalAbierto && (
         <div
+          role="presentation"
           className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4"
-          onClick={() => setModalAbierto(false)}
+          onClick={(e) => e.target === e.currentTarget && setModalAbierto(false)}
         >
           <div
+            role="dialog"
+            aria-modal="true"
+            aria-labelledby="panel-usuarios-modal-title"
             className="bg-[#0d1526] border border-[#1c2942] rounded-xl p-6 w-full max-w-md"
-            onClick={(e) => e.stopPropagation()}
           >
             <div className="flex justify-between items-center mb-4">
-              <h2 className="text-lg font-semibold text-[#f4f1e8]">Editar usuario</h2>
+              <h2 id="panel-usuarios-modal-title" className="text-lg font-semibold text-[#f4f1e8]">Editar usuario</h2>
               <button
+                type="button"
                 onClick={() => setModalAbierto(false)}
+                aria-label="Cerrar"
                 className="text-[#7d8aa8] hover:text-[#f4f1e8] text-2xl leading-none transition-colors duration-200"
               >
                 ×
@@ -341,8 +348,9 @@ export default function PanelUsuarios() {
 
             <form onSubmit={handleGuardarCambios} className="flex flex-col gap-4">
               <div>
-                <label className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Nombre</label>
+                <label htmlFor="usr-nombre" className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Nombre</label>
                 <input
+                  id="usr-nombre"
                   type="text"
                   value={nombre}
                   onChange={(e) => setNombre(limpiarTextoNombre(e.target.value))}
@@ -351,8 +359,9 @@ export default function PanelUsuarios() {
               </div>
 
               <div>
-                <label className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Apellido</label>
+                <label htmlFor="usr-apellido" className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Apellido</label>
                 <input
+                  id="usr-apellido"
                   type="text"
                   value={apellido}
                   onChange={(e) => setApellido(limpiarTextoNombre(e.target.value))}
@@ -361,8 +370,9 @@ export default function PanelUsuarios() {
               </div>
 
               <div>
-                <label className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Email</label>
+                <label htmlFor="usr-email" className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Email</label>
                 <input
+                  id="usr-email"
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
@@ -372,8 +382,9 @@ export default function PanelUsuarios() {
 
               {esSuperusuario && (
                 <div>
-                  <label className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Rol</label>
+                  <label htmlFor="usr-rol" className="block mb-1.5 text-sm font-medium text-[#9aa6c4]">Rol</label>
                   <select
+                    id="usr-rol"
                     value={rolId}
                     onChange={(e) => setRolId(Number(e.target.value))}
                     className="w-full px-3 py-2 border border-[#1c2942] bg-[#080c18] rounded-lg text-sm text-[#f4f1e8] focus:outline-none focus:border-[#e0b855]/50"
```

## Frontend/src/pages/PanelDependientes.jsx

```diff
diff --git a/Frontend/src/pages/PanelDependientes.jsx b/Frontend/src/pages/PanelDependientes.jsx
index 5467a2a..c33ada2 100644
--- a/Frontend/src/pages/PanelDependientes.jsx
+++ b/Frontend/src/pages/PanelDependientes.jsx
@@ -8,7 +8,7 @@ export default function PanelDependientes() {
   const [error, setError] = useState(null);
 
   useEffect(() => {
-    getDependientes();
+  void getDependientes();
   }, []);
 
   const getDependientes = async () => {
```

## Frontend/src/pages/PanelHistorial.jsx

```diff
diff --git a/Frontend/src/pages/PanelHistorial.jsx b/Frontend/src/pages/PanelHistorial.jsx
index 1ee6fc6..d41a8fc 100644
--- a/Frontend/src/pages/PanelHistorial.jsx
+++ b/Frontend/src/pages/PanelHistorial.jsx
@@ -9,7 +9,7 @@ export default function PanelHistorial() {
   const [mostrarInfo, setMostrarInfo] = useState(false)
 
   useEffect(() => {
-    getHistorial()
+    void getHistorial()
       .then((data) => setHistorial(data ?? []))
       .catch((err) => {
         console.error('Error cargando historial:', err)
```

## Frontend/src/components/Micuenta.jsx

```diff
diff --git a/Frontend/src/components/Micuenta.jsx b/Frontend/src/components/Micuenta.jsx
index 9732cba..c0e8ef3 100644
--- a/Frontend/src/components/Micuenta.jsx
+++ b/Frontend/src/components/Micuenta.jsx
@@ -11,7 +11,6 @@ export default function MiCuenta() {
   const { user, login, logout } = useAuth()
   const navigate = useNavigate()
 
-  // ── Editar perfil ──────────────────────────────────────────
   const [nombre, setNombre] = useState(user?.nombre || '')
   const [apellido, setApellido] = useState(user?.apellido || '')
   const [email, setEmail] = useState(user?.email || '')
@@ -49,7 +48,6 @@ export default function MiCuenta() {
     }
   }
 
-  // ── Cambiar contraseña ─────────────────────────────────────
   const [passwordActual, setPasswordActual] = useState('')
   const [passwordNueva, setPasswordNueva] = useState('')
   const [passwordConfirmar, setPasswordConfirmar] = useState('')
@@ -89,7 +87,6 @@ export default function MiCuenta() {
     }
   }
 
-  // ── Desactivar cuenta ──────────────────────────────────────
   const [desactivando, setDesactivando] = useState(false)
   const [errorDesactivar, setErrorDesactivar] = useState('')
 
@@ -114,7 +111,6 @@ export default function MiCuenta() {
 
   return (
     <div className="flex flex-col gap-8">
-      {/* Editar datos personales */}
       <div>
         <h3 className="text-lg font-bold text-white mb-1">Mis datos</h3>
         <p className="text-sm text-zinc-400 mb-4">Actualiza tu información personal.</p>
@@ -132,8 +128,9 @@ export default function MiCuenta() {
 
         <form onSubmit={handleGuardarPerfil} className="flex flex-col gap-3 max-w-md">
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Nombre</label>
+            <label htmlFor="mi-nombre" className="block mb-1 text-xs font-semibold text-zinc-400">Nombre</label>
             <input
+              id="mi-nombre"
               type="text"
               value={nombre}
               onChange={(e) => setNombre(limpiarTextoNombre(e.target.value))}
@@ -141,8 +138,9 @@ export default function MiCuenta() {
             />
           </div>
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Apellido</label>
+            <label htmlFor="mi-apellido" className="block mb-1 text-xs font-semibold text-zinc-400">Apellido</label>
             <input
+              id="mi-apellido"
               type="text"
               value={apellido}
               onChange={(e) => setApellido(limpiarTextoNombre(e.target.value))}
@@ -150,8 +148,9 @@ export default function MiCuenta() {
             />
           </div>
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Correo electrónico</label>
+            <label htmlFor="mi-email" className="block mb-1 text-xs font-semibold text-zinc-400">Correo electrónico</label>
             <input
+              id="mi-email"
               type="email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
@@ -170,7 +169,6 @@ export default function MiCuenta() {
 
       <hr className="border-white/10" />
 
-      {/* Cambiar contraseña */}
       <div>
         <h3 className="text-lg font-bold text-white mb-1">Cambiar contraseña</h3>
         <p className="text-sm text-zinc-400 mb-4">Debes confirmar tu contraseña actual.</p>
@@ -188,8 +186,9 @@ export default function MiCuenta() {
 
         <form onSubmit={handleCambiarPassword} className="flex flex-col gap-3 max-w-md">
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Contraseña actual</label>
+            <label htmlFor="pass-actual" className="block mb-1 text-xs font-semibold text-zinc-400">Contraseña actual</label>
             <input
+              id="pass-actual"
               type="password"
               value={passwordActual}
               onChange={(e) => setPasswordActual(e.target.value)}
@@ -197,8 +196,9 @@ export default function MiCuenta() {
             />
           </div>
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Nueva contraseña</label>
+            <label htmlFor="pass-nueva" className="block mb-1 text-xs font-semibold text-zinc-400">Nueva contraseña</label>
             <input
+              id="pass-nueva"
               type="password"
               value={passwordNueva}
               onChange={(e) => setPasswordNueva(e.target.value)}
@@ -206,8 +206,9 @@ export default function MiCuenta() {
             />
           </div>
           <div>
-            <label className="block mb-1 text-xs font-semibold text-zinc-400">Confirmar nueva contraseña</label>
+            <label htmlFor="pass-confirmar" className="block mb-1 text-xs font-semibold text-zinc-400">Confirmar nueva contraseña</label>
             <input
+              id="pass-confirmar"
               type="password"
               value={passwordConfirmar}
               onChange={(e) => setPasswordConfirmar(e.target.value)}
@@ -226,7 +227,6 @@ export default function MiCuenta() {
 
       <hr className="border-white/10" />
 
-      {/* Desactivar cuenta */}
       <div>
         <h3 className="text-lg font-bold text-red-300 mb-1">Desactivar mi cuenta</h3>
         <p className="text-sm text-zinc-400 mb-4 max-w-md">
```

## Frontend/src/pages/OlvidarContrasena.jsx

```diff
diff --git a/Frontend/src/pages/OlvidarContrasena.jsx b/Frontend/src/pages/OlvidarContrasena.jsx
index 0acb8bd..22ea3d5 100644
--- a/Frontend/src/pages/OlvidarContrasena.jsx
+++ b/Frontend/src/pages/OlvidarContrasena.jsx
@@ -1,114 +1,101 @@
-import { useState } from "react";
-import { useNavigate } from "react-router-dom";
-import { forgotPassword } from "../services/api";
+import { useState } from 'react'
+import { useNavigate } from 'react-router-dom'
+import { forgotPassword } from '../services/api'
 
-export default function OlvidarContra() {
-  const [email, setEmail] = useState("");
-  const [loading, setLoading] = useState(false);
-  const [error, setError] = useState("");
-  const navigate = useNavigate();
+const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/
 
-  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
+export default function OlvidarContrasena() {
+  const navigate = useNavigate()
+  const [email, setEmail] = useState('')
+  const [cargando, setCargando] = useState(false)
+  const [exito, setExito] = useState('')
+  const [error, setError] = useState('')
 
-  const handleSubmit = async () => {
-    if (!isValid || loading) return;
+  const handleSubmit = async (e) => {
+    e.preventDefault()
+    setError('')
+    setExito('')
 
-    setLoading(true);
-    setError("");
+    if (!email.trim()) {
+      setError('Ingresa tu correo electrónico')
+      return
+    }
+
+    if (!EMAIL_REGEX.test(email.trim())) {
+      setError('Ingresa un correo electrónico válido')
+      return
+    }
 
+    setCargando(true)
     try {
-      await forgotPassword(email);
-      // El backend siempre responde "ok" (exista o no el correo), así que avanzamos directo
-      navigate("/VerificacionCorreo", { state: { email } });
+      const data = await forgotPassword(email.trim())
+      if (data.ok) {
+        setExito('Si el correo está registrado, recibirás un código de verificación.')
+        setEmail('')
+      } else {
+        setError(data.mensaje || 'Error al procesar la solicitud')
+      }
     } catch (err) {
-      setError(
-        err.response?.data?.mensaje || "Ocurrió un error, intenta de nuevo"
-      );
+      setError('Error de conexión con el servidor')
     } finally {
-      setLoading(false);
+      setCargando(false)
     }
-  };
+  }
 
   return (
-    <div className="min-h-screen flex items-center justify-center bg-[#080c18] relative overflow-hidden px-4">
-
-      {/* Ambient glows */}
-      <div className="absolute -top-32 -left-24 w-96 h-96 bg-[#e0b855]/10 rounded-full blur-3xl pointer-events-none" />
-      <div className="absolute -bottom-20 -right-16 w-72 h-72 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none" />
-
-      {/* Card */}
-      <div className="relative z-10 w-full max-w-md bg-[#0d1526]/80 border border-[#e0b855]/10 rounded-3xl p-10 backdrop-blur-xl">
+    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#050F24] to-[#152E5E] px-4">
+      <div className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl">
+        
+        <div className="text-center mb-8">
+          <h2 className="text-2xl font-black text-amber-400 mb-2">Recuperar contraseña</h2>
+          <p className="text-sm text-zinc-400">
+            Ingresa tu correo y te enviaremos un código para restablecer tu contraseña.
+          </p>
+        </div>
 
-        {/* Brand */}
-        <div className="flex items-center gap-2 mb-8">
-          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#e0b855] to-[#c9a84c] flex items-center justify-center text-[#080c18] text-sm font-bold">
-            AH
+        {error && (
+          <div className="mb-4 rounded-lg border border-red-900/40 bg-red-900/20 px-3 py-2 text-sm text-red-300 text-center">
+            {error}
           </div>
-          <p className="text-center text-white/90 text-sm font-semibold tracking-wide">AhorrApp</p>
-        </div>
+        )}
 
-        {/* Heading */}
-        <h1 className="text-white text-3xl font-semibold mb-2.5">¿Olvidaste tu contraseña?</h1>
-        <p className="text-white/40 text-sm leading-relaxed mb-8">
-          No te preocupes. Ingresa tu correo electrónico y te enviaremos un código para restablecer tu contraseña.
-        </p>
+        {exito && (
+          <div className="mb-4 rounded-lg border border-emerald-900/40 bg-emerald-900/20 px-3 py-2 text-sm text-emerald-300 text-center">
+            {exito}
+          </div>
+        )}
 
-        {/* Email field */}
-        <div className="mb-4">
-          <label className="block text-white/45 text-[10px] font-medium uppercase tracking-widest mb-2">
-            Correo electrónico
-          </label>
-          <div className="relative">
-            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm pointer-events-none">
-              ✉
-            </span>
+        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
+          <div>
+            <label htmlFor="email-recuperar" className="block mb-1 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
+              Correo electrónico
+            </label>
             <input
+              id="email-recuperar"
               type="email"
-              placeholder="tu@correo.com"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
-              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
-              className="w-full bg-white/[0.04] border border-white/10 rounded-xl py-3.5 pl-9 pr-4 text-white text-sm placeholder:text-white/25 outline-none focus:border-[#e0b855]/60 focus:bg-[#e0b855]/[0.06] transition-all"
+              placeholder="tu@correo.com"
+              className="w-full px-4 py-3 rounded-xl text-sm text-white bg-[#07152D] border border-zinc-700 focus:outline-none focus:border-amber-400 transition-colors"
             />
           </div>
-        </div>
-
-        {/* Error message */}
-        {error && (
-          <p className="text-red-400 text-xs mb-4 -mt-1">{error}</p>
-        )}
 
-        {/* Info hint */}
-        <div className="flex items-start gap-2.5 bg-[#e0b855]/[0.07] border border-[#e0b855]/20 rounded-xl px-4 py-3.5 mb-8">
-          <span className="text-[#e0b855] text-sm mt-px flex-shrink-0">ℹ</span>
-          <p className="text-[#e0b855]/70 text-xs leading-relaxed">
-            Recibirás un código de 6 dígitos en tu bandeja de entrada. Revisa también tu carpeta de spam.
-          </p>
-        </div>
+          <button
+            type="submit"
+            disabled={cargando}
+            className="w-full bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-[#0f172a] font-bold text-sm rounded-xl py-3 transition-all duration-300 disabled:opacity-60"
+          >
+            {cargando ? 'Enviando...' : 'Enviar código de recuperación'}
+          </button>
+        </form>
 
-        {/* Submit button */}
         <button
-          onClick={handleSubmit}
-          disabled={!isValid || loading}
-          className={`w-full py-4 rounded-xl text-sm font-semibold transition-all mb-6 ${
-            isValid && !loading
-              ? "bg-gradient-to-r from-[#e0b855] to-[#c9a84c] text-[#080c18] hover:opacity-90 active:scale-[0.98]"
-              : "bg-white/[0.05] text-white/20 cursor-not-allowed"
-          }`}
+          onClick={() => navigate('/Login')}
+          className="w-full mt-4 text-sm text-zinc-500 hover:text-amber-400 transition-colors"
         >
-          {loading ? "Enviando..." : "Enviar código"}
+          Volver al inicio de sesión
         </button>
-
-        {/* Footer */}
-        <p className="text-center text-xs text-white/30">
-          ¿Recordaste tu contraseña?{" "}
-          <a href="/Login">
-            <span className="text-[#e0b855] font-medium cursor-pointer hover:text-[#c9a84c] transition-colors">
-              Iniciar sesión
-            </span>
-          </a>
-        </p>
       </div>
     </div>
-  );
+  )
 }
\ No newline at end of file
```

## Frontend/src/pages/IngresoNuevaContrasena.jsx

```diff
diff --git a/Frontend/src/pages/IngresoNuevaContrasena.jsx b/Frontend/src/pages/IngresoNuevaContrasena.jsx
index 316bc4a..5456499 100644
--- a/Frontend/src/pages/IngresoNuevaContrasena.jsx
+++ b/Frontend/src/pages/IngresoNuevaContrasena.jsx
@@ -14,7 +14,6 @@ export default function RestablecerContra() {
   const location = useLocation();
   const resetToken = location.state?.resetToken;
 
-  // Sin resetToken no hay forma de completar este paso: el usuario debe reiniciar el flujo
   useEffect(() => {
     if (!resetToken) navigate("/OlvidarContrasena", { replace: true });
   }, [resetToken, navigate]);
@@ -47,7 +46,6 @@ export default function RestablecerContra() {
       const mensaje = err.response?.data?.mensaje || "No se pudo actualizar la contraseña";
       setError(mensaje);
 
-      // Si el token expiró o es inválido, no tiene sentido dejar al usuario aquí
       if (err.response?.status === 401) {
         setTimeout(() => navigate("/OlvidarContrasena", { replace: true }), 2000);
       }
@@ -59,14 +57,11 @@ export default function RestablecerContra() {
   return (
     <div className="min-h-screen flex items-center justify-center bg-[#080b14] relative overflow-hidden px-4">
 
-      {/* Ambient glows */}
       <div className="absolute -top-32 -left-24 w-96 h-96 bg-violet-700/20 rounded-full blur-3xl pointer-events-none" />
       <div className="absolute -bottom-20 -right-16 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
 
-      {/* Card */}
       <div className="relative z-10 w-full max-w-md bg-white/[0.03] border border-white/[0.08] rounded-3xl p-10 backdrop-blur-xl">
 
-        {/* Brand */}
         <div className="flex items-center gap-2 mb-8">
           <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
             A
@@ -74,15 +69,13 @@ export default function RestablecerContra() {
           <span className="text-white/90 text-sm font-semibold tracking-wide">AhorrApp</span>
         </div>
 
-        {/* Heading */}
         <h1 className="text-white text-3xl font-semibold mb-2">Nueva contraseña</h1>
         <p className="text-white/40 text-sm leading-relaxed mb-8">
           Elige una contraseña segura para proteger tu cuenta.
         </p>
 
-        {/* Nueva contraseña */}
         <div className="mb-3">
-          <label className="block text-white/45 text-[10px] font-medium uppercase tracking-widest mb-2">
+          <label htmlFor="nueva-pass" className="block text-white/45 text-[10px] font-medium uppercase tracking-widest mb-2">
             Nueva contraseña
           </label>
           <div className="relative">
@@ -90,6 +83,7 @@ export default function RestablecerContra() {
               🔒
             </span>
             <input
+              id="nueva-pass"
               type={showNew ? "text" : "password"}
               placeholder="••••••••"
               value={newPass}
@@ -105,7 +99,6 @@ export default function RestablecerContra() {
           </div>
         </div>
 
-        {/* Strength bar */}
         {newPass.length > 0 && (
           <div className="mb-4">
             <div className="flex items-center justify-between mb-1.5">
@@ -120,7 +113,6 @@ export default function RestablecerContra() {
           </div>
         )}
 
-        {/* Rules checklist */}
         {newPass.length > 0 && (
           <div className="flex flex-col gap-1.5 mb-5">
             {rules.map((rule) => (
@@ -142,9 +134,8 @@ export default function RestablecerContra() {
           </div>
         )}
 
-        {/* Confirmar contraseña */}
         <div className="mb-7">
-          <label className="block text-white/45 text-[10px] font-medium uppercase tracking-widest mb-2">
+          <label htmlFor="confirm-pass" className="block text-white/45 text-[10px] font-medium uppercase tracking-widest mb-2">
             Confirmar contraseña
           </label>
           <div className="relative">
@@ -152,6 +143,7 @@ export default function RestablecerContra() {
               🔒
             </span>
             <input
+              id="confirm-pass"
               type={showConfirm ? "text" : "password"}
               placeholder="••••••••"
               value={confirmPass}
@@ -177,12 +169,10 @@ export default function RestablecerContra() {
           )}
         </div>
 
-        {/* Error del servidor */}
         {error && (
           <p className="text-red-400 text-xs mb-4">{error}</p>
         )}
 
-        {/* Submit */}
         <button
           onClick={handleSubmit}
           disabled={!canSubmit}
```

## Frontend/src/pages/VerificacionCorreo.jsx

```diff
diff --git a/Frontend/src/pages/VerificacionCorreo.jsx b/Frontend/src/pages/VerificacionCorreo.jsx
index 4d32718..94a67b7 100644
--- a/Frontend/src/pages/VerificacionCorreo.jsx
+++ b/Frontend/src/pages/VerificacionCorreo.jsx
@@ -167,16 +167,18 @@ export default function VerificacionCorreo() {
         {/* Resend */}
         <p className="text-center text-xs text-white/30">
           ¿No recibiste el código?{" "}
-          <span
-            onClick={handleResend}
-            className={`font-medium transition-colors ${
-              canResend
-                ? "text-violet-400 cursor-pointer hover:text-violet-300"
-                : "text-white/20 cursor-default"
-            }`}
-          >
-            {canResend ? "Reenviar código" : `Reenviar en ${countdown}s`}
-          </span>
+        <button
+          type="button"
+          onClick={handleResend}
+          disabled={!canResend}
+          className={`font-medium transition-colors bg-transparent border-none p-0 ${
+        canResend
+          ? "text-violet-400 cursor-pointer hover:text-violet-300"
+          : "text-white/20 cursor-default"
+        }`}
+        >
+        {canResend ? "Reenviar código" : `Reenviar en ${countdown}s`}
+        </button>
         </p>
       </div>
     </div>
```
