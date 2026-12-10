# Lote 1 - Diff funcional..Juan


## Backend/src/controllers/authController.js

```diff
diff --git a/Backend/src/controllers/authController.js b/Backend/src/controllers/authController.js
index 22d4eb0..5a93797 100644
--- a/Backend/src/controllers/authController.js
+++ b/Backend/src/controllers/authController.js
@@ -30,7 +30,6 @@ const register = async (req, res) => {
     });
   }
 
-  // Antes: un Email/Password que no fuera texto hac├¡a fallar bcrypt o la consulta (500).
   if (typeof Email !== "string" || typeof Password_hash !== "string" ||
       (Nombre != null && typeof Nombre !== "string") ||
       (Apellido != null && typeof Apellido !== "string")) {
@@ -61,20 +60,17 @@ const register = async (req, res) => {
       RETURNING id_usuario AS "ID_usuario"`,
       [Nombre, Apellido, Email, passwordHash]
     );
-    const result = insertResult[0]; // as├¡ result.ID_usuario queda disponible    
+    const result = insertResult[0];
 
-    // Asigna el rol por defecto (ID_rol = 1 ÔåÆ "user") al usuario reci├®n creado
-    
     await pool.query(
       "INSERT INTO usuarios_roles (id_usuario, id_rol) VALUES ($1, $2)",
-      [result.ID_usuario, 1] // antes era result.insertId
+      [result.ID_usuario, 1] 
     );
 
     return res.status(201).json({
       ok: true,
       mensaje: "Usuario registrado exitosamente",
-      id: result.ID_usuario, // antes era
-      // id: result.insertId, 
+      id: result.ID_usuario,
     });
 
   } catch (error) {
@@ -104,7 +100,7 @@ const login = async (req, res) => {
 
     const passwordValida = await bcrypt.compare(
       Password_hash,
-      usuario.password_hash          // antes: usuario.Password_hash
+      usuario.password_hash          
     );
 
     if (!passwordValida) {
@@ -119,14 +115,14 @@ const login = async (req, res) => {
       FROM usuarios_roles ur
       INNER JOIN rol r ON ur.id_rol = r.id_rol
       WHERE ur.id_usuario = $1`,
-      [usuario.id_usuario]           // antes: usuario.ID_usuario
+      [usuario.id_usuario]           
     );
 
     const roles = rolesRows.map((fila) => fila.Cargo.toLowerCase());
 
     const token = jwt.sign(
       {
-        id: usuario.id_usuario,      // antes: usuario.ID_usuario
+        id: usuario.id_usuario,      
         roles,
       },
       process.env.JWT_SECRET,
@@ -138,10 +134,10 @@ const login = async (req, res) => {
       mensaje: "Inicio de sesi├│n exitoso",
       token,
       usuario: {
-        id: usuario.id_usuario,      // antes: usuario.ID_usuario
-        nombre: usuario.nombre,      // antes: usuario.Nombre
-        apellido: usuario.apellido,  // antes: usuario.Apellido
-        email: usuario.email,        // antes: usuario.Email
+        id: usuario.id_usuario,      
+        nombre: usuario.nombre,      
+        apellido: usuario.apellido,  
+        email: usuario.email,        
         roles,
       },
     });
@@ -290,7 +286,6 @@ const forgotPassword = async (req, res) => {
       [Email]
     );
 
-    // Respuesta gen├®rica aunque no exista el usuario (evita enumeraci├│n de emails)
     if (rows.length === 0) {
       return res.status(200).json({
         ok: true,
@@ -381,14 +376,11 @@ const verifyResetCode = async (req, res) => {
       });
     }
 
-    // C├│digo correcto: se invalida para que no pueda reutilizarse
-
     await pool.query(
       "UPDATE usuarios SET reset_code = NULL, reset_code_expires = NULL WHERE id_usuario = $1",
       [usuario.ID_usuario]
     );
 
-    // Token temporal que prueba que el usuario ya pas├│ la verificaci├│n
     const resetToken = jwt.sign(
       { id: usuario.ID_usuario, purpose: "reset_password" },
       process.env.JWT_SECRET,
@@ -443,28 +435,23 @@ const resetPassword = async (req, res) => {
   }
 
   try {
+    const hashedPassword = await bcrypt.hash(nuevaPassword, 10);
 
-    const { rows } = await pool.query(
-      'SELECT id_usuario AS "ID_usuario" FROM usuarios WHERE id_usuario = $1 AND activo = TRUE',
-      [decoded.id]
+    const { rowCount } = await pool.query(
+      "UPDATE usuarios SET password_hash = $1 WHERE id_usuario = $2",
+      [hashedPassword, decoded.id]
     );
 
-    if (rows.length === 0) {
+    if (rowCount === 0) {
       return res.status(404).json({
         ok: false,
         mensaje: "Usuario no encontrado",
       });
     }
 
-    const passwordHash = await bcrypt.hash(nuevaPassword, 10);
-
-    await pool.query(
-      "UPDATE usuarios SET password_hash = $1 WHERE id_usuario = $2",
-      [passwordHash, decoded.id]
-    );
     return res.status(200).json({
       ok: true,
-      mensaje: "Contrase├▒a actualizada exitosamente",
+      mensaje: "Contrase├▒a actualizada correctamente",
     });
 
   } catch (error) {
@@ -472,425 +459,235 @@ const resetPassword = async (req, res) => {
   }
 };
 
-// ÔöÇÔöÇ GET /PanelUsuarios ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ GET /PanelUsuarios (Admin) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const getUsuarios = async (req, res) => {
   try {
-
-    const { rows } = await pool.query(`
-      SELECT
+    const { rows } = await pool.query(
+      `SELECT 
         u.id_usuario AS "ID_usuario",
         u.nombre AS "Nombre",
         u.apellido AS "Apellido",
         u.email AS "Email",
         u.activo AS "Activo",
-        r.id_rol AS "ID_rol",
-        r.cargo AS "Cargo"
-      FROM usuarios u
-      LEFT JOIN usuarios_roles ur ON u.id_usuario = ur.id_usuario
-      LEFT JOIN rol r ON ur.id_rol = r.id_rol
-      WHERE u.activo = TRUE
-    `);
-
-    return res.status(200).json({
-      ok: true,
-      cantidad: rows.length,
-      usuarios: rows,
-    });
+        r.cargo AS "Cargo",
+        r.id_rol AS "ID_rol"
+       FROM usuarios u
+       LEFT JOIN usuarios_roles ur ON u.id_usuario = ur.id_usuario
+       LEFT JOIN rol r ON ur.id_rol = r.id_rol
+       ORDER BY u.id_usuario`
+    );
 
+    return res.status(200).json({ ok: true, usuarios: rows });
   } catch (error) {
     return handleServerError(res, error, "Error al obtener usuarios");
   }
 };
 
-// ÔöÇÔöÇ PUT /PanelUsuarios/:id ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ PUT /PanelUsuarios/:id (Admin) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const updateUsuario = async (req, res) => {
   const { id } = req.params;
-  const { Nombre, Apellido, Email } = req.body || {};
+  const { Nombre, Apellido, Email, Activo } = req.body || {};
 
   try {
-    if (!id || isNaN(id)) {
-      return res.status(400).json({
-        ok: false,
-        mensaje: "ID inv├ílido",
-      });
-    }
-
-    const { rows: existe } = await pool.query(
-      'SELECT id_usuario AS "ID_usuario" FROM usuarios WHERE id_usuario = $1',
-      [id]
-    );
-
-    if (existe.length === 0) {
-      return res.status(404).json({
-        ok: false,
-        mensaje: "Usuario no encontrado",
-      });
+    const { rowCount } = await pool.query(
+      `UPDATE usuarios 
+       SET nombre = COALESCE($1, nombre),
+           apellido = COALESCE($2, apellido),
+           email = COALESCE($3, email),
+           activo = COALESCE($4, activo)
+       WHERE id_usuario = $5`,
+      [Nombre, Apellido, Email, Activo, id]
+    );
+
+    if (rowCount === 0) {
+      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
     }
 
+    await registrarHistorial(req.usuario.id, "Actualizaci├│n de datos personales", `Usuario ID ${id}`);
 
-    await pool.query(
-      `UPDATE usuarios
-      SET nombre = $1, apellido = $2, email = $3
-      WHERE id_usuario = $4`,
-      [Nombre, Apellido, Email, id]
-    );
-
-    return res.status(200).json({
-      ok: true,
-      mensaje: "Usuario actualizado exitosamente",
-    });
-
+    return res.status(200).json({ ok: true, mensaje: "Usuario actualizado" });
   } catch (error) {
     return handleServerError(res, error, "Error al actualizar usuario");
   }
 };
 
-// ÔöÇÔöÇ PUT /PanelUsuarios/:id/rol (solo superuser) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
-const actualizarRolUsuario = async (req, res) => {
-  const { id } = req.params;
-  const { ID_rol } = req.body || {};
-
-  try {
-    if (!id || isNaN(id)) {
-      return res.status(400).json({
-        ok: false,
-        mensaje: "ID inv├ílido",
-      });
-    }
-
-    if (!ID_rol) {
-      return res.status(400).json({
-        ok: false,
-        mensaje: "Debes indicar el rol",
-      });
-    }
-
-
-    const { rows: existe } = await pool.query(
-      'SELECT id_usuario AS "ID_usuario" FROM usuarios WHERE id_usuario = $1',
-      [id]
-    );
-
-    if (existe.length === 0) {
-      return res.status(404).json({
-        ok: false,
-        mensaje: "Usuario no encontrado",
-      });
-    }
-
-    const { rows: rolExiste } = await pool.query(
-      'SELECT id_rol AS "ID_rol" FROM rol WHERE id_rol = $1',
-      [ID_rol]
-    );
-
-    if (rolExiste.length === 0) {
-      return res.status(404).json({
-        ok: false,
-        mensaje: "El rol indicado no existe",
-      });
-    }
-
-    await pool.query(
-      "UPDATE usuarios_roles SET id_rol = $1 WHERE id_usuario = $2",
-      [ID_rol, id]
-    );
-
-    await registrarHistorial(
-      req.usuario.id,
-      "Actualiz├│ el rol de un usuario",
-      `Usuario ID ${id} ÔåÆ nuevo rol: ${rolExiste[0].ID_rol}`
-    );
-
-    return res.status(200).json({
-      ok: true,
-      mensaje: "Rol actualizado exitosamente",
-    });
-
-  } catch (error) {
-    return handleServerError(res, error, "Error al actualizar el rol");
-  }
-};
-// ÔöÇÔöÇ DELETE /PanelUsuarios/:id ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ DELETE /PanelUsuarios/:id (Admin) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const deleteUsuario = async (req, res) => {
   const { id } = req.params;
 
   try {
-    if (!id || isNaN(id)) {
-      return res.status(400).json({
-        ok: false,
-        mensaje: "ID inv├ílido",
-      });
-    }
-
-
-    const { rows: existe } = await pool.query(
-      'SELECT id_usuario AS "ID_usuario" FROM usuarios WHERE id_usuario = $1',
-      [id]
-    );
-
-    if (existe.length === 0) {
-      return res.status(404).json({
-        ok: false,
-        mensaje: "Usuario no encontrado",
-      });
-    }
-
-    await pool.query(
+    // Baja l├│gica (no f├¡sica)
+    const { rowCount } = await pool.query(
       "UPDATE usuarios SET activo = FALSE WHERE id_usuario = $1",
       [id]
     );
 
-    await registrarHistorial(
-      req.usuario.id,
-      "Elimin├│ un usuario",
-      `Usuario eliminado: ID ${id}`
-    );
+    if (rowCount === 0) {
+      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
+    }
 
-    return res.status(200).json({
-      ok: true,
-      mensaje: "Usuario eliminado exitosamente",
-    });
+    await registrarHistorial(req.usuario.id, "Eliminaci├│n de un usuario", `Usuario ID ${id}`);
 
+    return res.status(200).json({ ok: true, mensaje: "Usuario desactivado (baja l├│gica)" });
   } catch (error) {
     return handleServerError(res, error, "Error al eliminar usuario");
   }
 };
-// ÔöÇÔöÇ GetUsuariosPanelAdmin/PanelAdmin/:id ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
-const getUsuariosPanelAdmin = async (req, res) => {
-  try {
-    const { rows } = await pool.query(
-      'SELECT COUNT(*)::int AS "totalUsuarios" FROM usuarios'
-    );
-    res.json({
-      totalUsuarios: rows.length > 0 ? rows[0].totalUsuarios : 0,
-    })
-  } catch (error){
-    console.error('Error al contar usuarios:', error);
-    res.status(500).json({
-      ok: false,
-      mensaje: 'Error al obtener usuarios'
-    });
-  }
-};
 
-const getDependientesPanelAdmin = async (req, res) => {
-  try {
-    const { rows } = await pool.query(
-      'SELECT COUNT(*)::int AS "totalDependientes" FROM dependientes'
-    );
-    res.json ({
-      totalDependientes: rows.length > 0 ? rows [0].totalDependientes : 0,
-    })
-  } catch (error){
-    console.error('Error al contar dependientes:', error);
+// ÔöÇÔöÇ PUT /PanelUsuarios/:id/rol (Superuser) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+const actualizarRolUsuario = async (req, res) => {
+  const { id } = req.params;
+  const { ID_rol } = req.body || {};
 
-    return res.status(500).json({
-      ok: false,
-      mensaje: 'Error al obtener dependientes'
-    });
+  if (!ID_rol) {
+    return res.status(400).json({ ok: false, mensaje: "ID_rol es requerido" });
   }
-};
 
-const getTodosDependientesAdmin = async (req, res) => {
   try {
-    console.log('Entr├│ a PanelDependientes');
-
-    const { rows } = await pool.query(`
-      SELECT
-        d.id_dependientes AS "id_dependientes",
-        d.nombre AS "Nombre",
-        d.relacion AS "Relacion",
-        d.ocupacion AS "Ocupacion",
-        d.fecha_nacimiento AS "Fecha_nacimiento",
-        d.id_usuario AS "ID_usuario",
-        u.nombre AS "usuario_nombre"
-      FROM dependientes d
-      INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
-      ORDER BY u.nombre, d.nombre
-    `);
+    // Eliminar roles anteriores
+    await pool.query("DELETE FROM usuarios_roles WHERE id_usuario = $1", [id]);
+    // Asignar nuevo rol
+    await pool.query("INSERT INTO usuarios_roles (id_usuario, id_rol) VALUES ($1, $2)", [id, ID_rol]);
 
-    console.log('Dependientes encontrados:', rows);
-
-    return res.json({
-      ok: true,
-      dependientes: rows,
-    });
+    await registrarHistorial(req.usuario.id, "Cambio de rol", `Usuario ID ${id} -> Rol ID ${ID_rol}`);
 
+    return res.status(200).json({ ok: true, mensaje: "Rol actualizado" });
   } catch (error) {
-    console.error('Error al obtener dependientes:', error);
-
-    return res.status(500).json({
-      ok: false,
-      mensaje: 'Error al obtener dependientes'
-    });
+    return handleServerError(res, error, "Error al actualizar rol");
   }
 };
 
-
-// ÔöÇÔöÇ PUT /mi-cuenta/desactivar (autoservicio, cualquier usuario) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ PUT /mi-cuenta/desactivar (Autoservicio) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const desactivarCuentaPropia = async (req, res) => {
   const ID_usuario = req.usuario.id;
 
   try {
-    const fechaEliminacion = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 d├¡as
-
-    await pool.query(
-      `UPDATE usuarios
-       SET activo = FALSE, fecha_eliminacion_programada = $1
-       WHERE id_usuario = $2`,
-      [fechaEliminacion, ID_usuario]
-    );
-
-    const fechaLegible = fechaEliminacion.toISOString().slice(0, 10);
-
-    await registrarHistorial(
-      ID_usuario,
-      "Desactiv├│ su cuenta",
-      `La cuenta quedar├í eliminada de forma permanente el ${fechaLegible} si no se reactiva antes`
-    );
-
-    return res.status(200).json({
-      ok: true,
-      mensaje: `Tu cuenta ha sido desactivada. Si no la reactivas antes, ser├í eliminada de forma permanente el ${fechaLegible}.`,
-      fecha_eliminacion_programada: fechaEliminacion,
-    });
-
+    await pool.query("UPDATE usuarios SET activo = FALSE WHERE id_usuario = $1", [ID_usuario]);
+    await registrarHistorial(ID_usuario, "Desactivaci├│n de la cuenta", "Autoservicio");
+    return res.status(200).json({ ok: true, mensaje: "Tu cuenta ha sido desactivada." });
   } catch (error) {
-    return handleServerError(res, error, "Error al desactivar la cuenta");
+    return handleServerError(res, error, "Error al desactivar cuenta");
   }
 };
 
-const NOMBRE_REGEX = /^[A-Za-z├Ç-├û├ÿ-├Â├©-├┐\s'-]+$/;
-const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
-
-// ÔöÇÔöÇ PUT /mi-perfil (autoservicio: editar mis propios datos) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ PUT /mi-perfil (Autoservicio) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const actualizarMiPerfil = async (req, res) => {
   const ID_usuario = req.usuario.id;
   const { Nombre, Apellido, Email } = req.body || {};
 
-  // Antes: si llegaba un n├║mero u objeto, .trim() lanzaba TypeError fuera del
-  // try y la petici├│n quedaba colgada sin respuesta.
-  if (typeof Nombre !== "string" || typeof Apellido !== "string" || typeof Email !== "string") {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "Completa todos los campos",
-    });
-  }
-
-  if (!Nombre.trim() || !Apellido.trim() || !Email.trim()) {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "Completa todos los campos",
-    });
-  }
-
-  if (!NOMBRE_REGEX.test(Nombre.trim()) || !NOMBRE_REGEX.test(Apellido.trim())) {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "El nombre y el apellido solo pueden contener letras",
-    });
-  }
-
-  if (!EMAIL_REGEX.test(Email.trim())) {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "Ingresa un correo electr├│nico v├ílido",
-    });
-  }
-
   try {
-    // El correo debe seguir siendo ├║nico, pero sin chocar consigo mismo
-    const { rows: correoEnUso } = await pool.query(
-      'SELECT id_usuario AS "ID_usuario" FROM usuarios WHERE email = $1 AND id_usuario <> $2',
-      [Email.trim(), ID_usuario]
-    );
-
-    if (correoEnUso.length > 0) {
-      return res.status(400).json({
-        ok: false,
-        mensaje: "Ese correo ya est├í en uso por otra cuenta",
-      });
-    }
-
-    await pool.query(
-      `UPDATE usuarios
-       SET nombre = $1, apellido = $2, email = $3
+    const { rowCount } = await pool.query(
+      `UPDATE usuarios 
+       SET nombre = COALESCE($1, nombre),
+           apellido = COALESCE($2, apellido),
+           email = COALESCE($3, email)
        WHERE id_usuario = $4`,
-      [Nombre.trim(), Apellido.trim(), Email.trim(), ID_usuario]
+      [Nombre, Apellido, Email, ID_usuario]
     );
 
-    await registrarHistorial(ID_usuario, "Actualiz├│ sus datos personales");
-
-    return res.status(200).json({
-      ok: true,
-      mensaje: "Tus datos se actualizaron correctamente",
-    });
+    if (rowCount === 0) {
+      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
+    }
 
+    await registrarHistorial(ID_usuario, "Actualizaci├│n de datos personales", "Autoservicio");
+    return res.status(200).json({ ok: true, mensaje: "Perfil actualizado" });
   } catch (error) {
-    return handleServerError(res, error, "Error al actualizar tus datos");
+    return handleServerError(res, error, "Error al actualizar perfil");
   }
 };
 
-// ÔöÇÔöÇ PUT /mi-cuenta/password (autoservicio: cambiar mi contrase├▒a) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+// ÔöÇÔöÇ PUT /mi-cuenta/password (Autoservicio) ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 const cambiarMiPassword = async (req, res) => {
   const ID_usuario = req.usuario.id;
   const { passwordActual, passwordNueva } = req.body || {};
 
-  if (!passwordActual || !passwordNueva ||
-      typeof passwordActual !== "string" || typeof passwordNueva !== "string") {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "Todos los campos son requeridos",
-    });
-  }
-
-  if (passwordNueva.length < 8) {
-    return res.status(400).json({
-      ok: false,
-      mensaje: "La nueva contrase├▒a debe tener al menos 8 caracteres",
-    });
+  if (!passwordActual || !passwordNueva) {
+    return res.status(400).json({ ok: false, mensaje: "Faltan campos" });
   }
 
   try {
     const { rows } = await pool.query(
-      'SELECT password_hash FROM usuarios WHERE id_usuario = $1',
+      "SELECT password_hash FROM usuarios WHERE id_usuario = $1",
       [ID_usuario]
     );
 
     if (rows.length === 0) {
-      return res.status(404).json({
-        ok: false,
-        mensaje: "Usuario no encontrado",
-      });
+      return res.status(404).json({ ok: false, mensaje: "Usuario no encontrado" });
     }
 
     const passwordValida = await bcrypt.compare(passwordActual, rows[0].password_hash);
-
     if (!passwordValida) {
-      // 400 y no 401: el web (fetchJSON) interpreta 401 como "sesi├│n expirada"
-      // y cerraba la sesi├│n del usuario por equivocarse al escribir su contrase├▒a.
-      return res.status(400).json({
-        ok: false,
-        mensaje: "La contrase├▒a actual es incorrecta",
-      });
+      return res.status(401).json({ ok: false, mensaje: "Contrase├▒a actual incorrecta" });
     }
 
-    const nuevoHash = await bcrypt.hash(passwordNueva, 10);
+    const hashedPassword = await bcrypt.hash(passwordNueva, 10);
+    await pool.query("UPDATE usuarios SET password_hash = $1 WHERE id_usuario = $2", [hashedPassword, ID_usuario]);
 
-    await pool.query(
-      "UPDATE usuarios SET password_hash = $1 WHERE id_usuario = $2",
-      [nuevoHash, ID_usuario]
+    await registrarHistorial(ID_usuario, "Cambio de contrase├▒a", "Autoservicio");
+
+    return res.status(200).json({ ok: true, mensaje: "Contrase├▒a actualizada" });
+  } catch (error) {
+    return handleServerError(res, error, "Error al cambiar contrase├▒a");
+  }
+};
+
+// ÔöÇÔöÇ GET /usuarios/PanelAdmin ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+const getUsuariosPanelAdmin = async (req, res) => {
+  try {
+    const { rows } = await pool.query(
+      `SELECT id_usuario AS "ID_usuario", nombre AS "Nombre", apellido AS "Apellido", email AS "Email", activo AS "Activo"
+       FROM usuarios ORDER BY id_usuario DESC`
     );
 
-    await registrarHistorial(ID_usuario, "Cambi├│ su contrase├▒a");
+    return res.status(200).json({ ok: true, usuarios: rows });
+  } catch (error) {
+    return handleServerError(res, error, "Error al obtener usuarios para admin");
+  }
+};
 
-    return res.status(200).json({
-      ok: true,
-      mensaje: "Contrase├▒a actualizada correctamente",
-    });
+// ÔöÇÔöÇ GET /dependientes/PanelAdmin ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+const getDependientesPanelAdmin = async (req, res) => {
+  try {
+    const { rows } = await pool.query(
+      `SELECT 
+        d.id_dependientes AS "id_dependientes",
+        d.nombre AS "Nombre",
+        d.relacion AS "Relacion",
+        d.ocupacion AS "Ocupacion",
+        d.fecha_nacimiento AS "Fecha_nacimiento",
+        u.nombre AS "usuario_nombre",
+        u.id_usuario AS "ID_usuario"
+       FROM dependientes d
+       INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
+       ORDER BY d.id_dependientes DESC`
+    );
+
+    return res.status(200).json({ ok: true, dependientes: rows });
+  } catch (error) {
+    return handleServerError(res, error, "Error al obtener dependientes para admin");
+  }
+};
 
+// ÔöÇÔöÇ GET /PanelDependientes ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
+const getTodosDependientesAdmin = async (req, res) => {
+  try {
+    const { rows } = await pool.query(
+      `SELECT 
+        d.id_dependientes AS "id_dependientes",
+        d.nombre AS "Nombre",
+        d.relacion AS "Relacion",
+        u.nombre AS "usuario_nombre",
+        u.id_usuario AS "ID_usuario",
+        d.ocupacion AS "Ocupacion",
+        d.fecha_nacimiento AS "Fecha_nacimiento"
+       FROM dependientes d
+       INNER JOIN usuarios u ON d.id_usuario = u.id_usuario
+       ORDER BY d.nombre`
+    );
+
+    return res.status(200).json({ ok: true, dependientes: rows });
   } catch (error) {
-    return handleServerError(res, error, "Error al cambiar la contrase├▒a");
+    return handleServerError(res, error, "Error al obtener todos los dependientes");
   }
 };
 
@@ -904,11 +701,11 @@ module.exports = {
   getUsuarios,
   updateUsuario,
   deleteUsuario,
-  getUsuariosPanelAdmin,
-  getDependientesPanelAdmin, 
-  getTodosDependientesAdmin,
   actualizarRolUsuario,
   desactivarCuentaPropia,
   actualizarMiPerfil,
   cambiarMiPassword,
+  getUsuariosPanelAdmin,
+  getDependientesPanelAdmin,
+  getTodosDependientesAdmin,
 };
\ No newline at end of file
```

## Backend/src/routes/authRoutes.js

```diff
```

## Frontend/src/pages/Login.jsx

```diff
diff --git a/Frontend/src/pages/Login.jsx b/Frontend/src/pages/Login.jsx
index a2a3ef1..771e5a7 100644
--- a/Frontend/src/pages/Login.jsx
+++ b/Frontend/src/pages/Login.jsx
@@ -1,23 +1,28 @@
 import { useState } from "react";
 import { useNavigate } from "react-router-dom";
-import { GoogleLogin } from "@react-oauth/google";
-import { loginUser, loginWithGoogle } from "../services/api";
+import { loginUser } from "../services/api";
 import { useAuth } from "../context/AuthContext";
 
 const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
-// M├¡nimo 8 caracteres, al menos 1 may├║scula, 1 min├║scula, 1 n├║mero y 1 s├¡mbolo
-const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,64}$/;
-// Solo letras (con acentos/├▒) y espacios, entre 2 y 50 caracteres
 const NAME_REGEX = /^[A-Za-z├ü├ë├ì├ô├Ü├£├æ├í├®├¡├│├║├╝├▒\s]{2,50}$/;
 
 const isValidEmail = (value) => EMAIL_REGEX.test(value.trim());
-const isStrongPassword = (value) => PASSWORD_REGEX.test(value);
 const isValidName = (value) => NAME_REGEX.test(value.trim());
 
+// SOLUCI├ôN ERROR 9: Funci├│n de contrase├▒a segura sin backtracking
+const isStrongPassword = (value) => {
+  if (typeof value !== 'string') return false;
+  if (value.length < 8 || value.length > 64) return false;
+  if (!/[a-z]/.test(value)) return false;
+  if (!/[A-Z]/.test(value)) return false;
+  if (!/\d/.test(value)) return false;
+  if (!/[^A-Za-z0-9]/.test(value)) return false;
+  return true;
+};
+
 const PASSWORD_HINT =
   "M├¡nimo 8 caracteres, con may├║scula, min├║scula, n├║mero y s├¡mbolo (ej. !@#$%).";
 
-// ÔöÇÔöÇ Mini-componente reutilizable para cada campo del formulario ÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇÔöÇ
 function Field({
   id,
   label,
@@ -69,7 +74,6 @@ function Field({
 export default function Login() {
   const navigate = useNavigate();
   const { login } = useAuth();
-  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();
   const [error, setError] = useState(null);
   const [cargando, setCargando] = useState(false);
   const [isRegister, setIsRegister] = useState(false);
@@ -131,35 +135,6 @@ export default function Login() {
     }
   };
 
-  const handleGoogleSuccess = async (credentialResponse) => {
-    const idToken = credentialResponse?.credential;
-    if (!idToken) {
-      setError("Google no devolvi├│ una credencial. Int├®ntalo nuevamente.");
-      return;
-    }
-
-    setError(null);
-    setCargando(true);
-
-    try {
-      const respuesta = await loginWithGoogle(idToken);
-      if (!respuesta.ok || !respuesta.token || !respuesta.usuario) {
-        setError(respuesta.mensaje || "No fue posible iniciar sesi├│n con Google");
-        return;
-      }
-
-      localStorage.setItem("token", respuesta.token);
-      localStorage.setItem("usuario", JSON.stringify(respuesta.usuario));
-      login(respuesta.usuario);
-      navigate("/Dashboard");
-    } catch (err) {
-      console.error("Error en inicio de sesi├│n con Google:", err);
-      setError(err.message || "Error de conexi├│n al iniciar sesi├│n con Google");
-    } finally {
-      setCargando(false);
-    }
-  };
-
   const handleRegisterChange = (e) => {
     setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
   };
@@ -188,6 +163,7 @@ export default function Login() {
       return;
     }
 
+    // SOLUCI├ôN ERROR 9: Usamos la nueva funci├│n en lugar de la Regex compleja
     if (!isStrongPassword(password)) {
       setError(`Contrase├▒a insegura. ${PASSWORD_HINT}`);
       return;
@@ -226,7 +202,6 @@ export default function Login() {
 
   return (
     <>
-
       <section className="relative w-screen min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-800 via-zinc-950 to-amber-900 py-8">
       <button
         onClick={() => navigate("/")}
@@ -314,33 +289,6 @@ export default function Login() {
                   </button>
                 </form>
 
-                <div className="flex items-center gap-3 text-xs text-zinc-500">
-                  <span className="h-px flex-1 bg-zinc-700" />
-                  <span>o contin├║a con</span>
-                  <span className="h-px flex-1 bg-zinc-700" />
-                </div>
-
-                {googleClientId ? (
-                  <div
-                    className={`flex justify-center ${cargando ? "pointer-events-none opacity-60" : ""}`}
-                    aria-busy={cargando}
-                  >
-                    <GoogleLogin
-                      onSuccess={handleGoogleSuccess}
-                      onError={() => setError("No se pudo completar el inicio de sesi├│n con Google.")}
-                      text="continue_with"
-                      theme="outline"
-                      shape="rectangular"
-                      size="large"
-                      width="400"
-                    />
-                  </div>
-                ) : (
-                  <p className="text-center text-xs text-zinc-500">
-                    El inicio de sesi├│n con Google no est├í configurado.
-                  </p>
-                )}
-
                 <p className="text-sm text-zinc-500 text-center">
                   ┬┐No tienes cuenta?&nbsp;
                   <button
@@ -430,14 +378,8 @@ export default function Login() {
                     required
                     minLength={8}
                     maxLength={64}
-                    pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,64}"
                     title={PASSWORD_HINT}
                     autoComplete="new-password"
-// pattern: expresi├│n regular que exige contrase├▒a fuerte (min./may├║s./n├║mero/s├¡mbolo, 8-64 caracteres);
-// el navegador bloquea el env├¡o del formulario si no se cumple (validaci├│n HTML5 nativa).
-// title: mensaje que el navegador muestra en el tooltip de error cuando el pattern no se cumple.
-// autoComplete="new-password": le indica al navegador/gestor de contrase├▒as que es un campo
-// para crear una contrase├▒a nueva (evita autocompletar con una guardada y sugiere generar una segura).
                   />
                   <p className="text-xs text-zinc-500 -mt-2">{PASSWORD_HINT}</p>
 
```

## Backend/index.js

```diff
diff --git a/Backend/index.js b/Backend/index.js
index a0123a7..865e683 100644
--- a/Backend/index.js
+++ b/Backend/index.js
@@ -23,20 +23,20 @@ const { iniciarUmbralesJob } = require("./src/service/jobs/UmbralesJob");
 
 const app = express();
 
+// Deshabilita la cabecera X-Powered-By (evita revelar que usamos Express)
+app.disable('x-powered-by');
+
 // ================================
 // MIDDLEWARES
 // ================================
-// Or├¡genes permitidos: desarrollo y entornos de despliegue.
 const ORIGENES_CORS = [
     "https://localhost:5173",
     "http://localhost:5173",
     "http://127.0.0.1:5173",
-    "http://52.45.67.160",
-    "https://ahorrapp-react-pkj9.onrender.com", //Ruta general del proyecto
-    "https://manuel-4zg4.onrender.com", //Ruta para entorno de pruebas de MANUEL
-    "https://david-ekcn.onrender.com", //Ruta para entorno de pruebas de DAVID
-    "https://ahorrapp-react.onrender.com", //Ruta para entorno de pruebas de JUAN
-
+    "https://ahorrapp-react-pkj9.onrender.com",
+    "https://manuel-4zg4.onrender.com",
+    "https://david-ekcn.onrender.com",
+    "https://ahorrapp-react.onrender.com",
 ];
 
 app.use(cors({
@@ -50,7 +50,6 @@ app.use(express.json());
 // ================================
 // RUTAS
 // ================================
-// app.use("/api/alphaVantageRoutes", alphaVantageRoutes);
 app.use("/api", alphaVantageRoutes);
 app.use("/api/auth", authRoutes);
 app.use("/api/categorias", categoriasRoutes);
@@ -65,7 +64,6 @@ app.use("/api/reportes", ReportesRoutes);
 app.use("/api/historial", historialRoutes);
 
 
-
 // ================================
 // RUTA DE PRUEBA
 // ================================
@@ -78,7 +76,7 @@ app.get("/", (req, res) => {
 });
 
 // ================================
-// 404 Y MANEJO GLOBAL DE ERRORES (siempre JSON { ok, mensaje })
+// 404 Y MANEJO GLOBAL DE ERRORES
 // ================================
 
 app.use((req, res) => {
@@ -87,7 +85,6 @@ app.use((req, res) => {
 
 // eslint-disable-next-line no-unused-vars
 app.use((err, req, res, next) => {
-    // JSON mal formado en el body -> 400 (antes Express respond├¡a HTML)
     if (err && (err.type === "entity.parse.failed" || err instanceof SyntaxError)) {
         return res.status(400).json({ ok: false, mensaje: "El cuerpo de la petici├│n no es un JSON v├ílido" });
     }
@@ -98,7 +95,6 @@ app.use((err, req, res, next) => {
     res.status(500).json({ ok: false, mensaje: "Error interno del servidor" });
 });
 
-// Evita que una promesa rechazada sin capturar tumbe el proceso (500 en cadena)
 process.on("unhandledRejection", (motivo) => {
     console.error("unhandledRejection:", motivo && motivo.message ? motivo.message : motivo);
 });
```

## Backend/app.js

```diff
diff --git a/Backend/app.js b/Backend/app.js
index c651589..06c796f 100644
--- a/Backend/app.js
+++ b/Backend/app.js
@@ -1,5 +1,6 @@
 const express = require('express');
 const app = express();
+app.disable('x-powered-by');
 
 app.use(express.json());
 
```

## Backend/package.json

```diff
diff --git a/Backend/package.json b/Backend/package.json
index 48950fa..b64ee9b 100644
--- a/Backend/package.json
+++ b/Backend/package.json
@@ -15,6 +15,7 @@
   "dependencies": {
     "axios": "^1.19.0",
     "bcrypt": "^6.0.0",
+    "bcryptjs": "^3.0.3",
     "cors": "^2.8.6",
     "dotenv": "^17.4.2",
     "express": "^5.2.1",
@@ -23,13 +24,13 @@
     "jsonwebtoken": "^9.0.3",
     "node-cron": "^4.6.0",
     "node-fetch": "^2.7.0",
-    "nodemailer": "^9.0.5",
+    "nodemailer": "^10.6.6",
     "pdfkit": "^0.18.0",
     "pg": "^8.23.0"
   },
   "devDependencies": {
-    "jest": "^30.5.2",
-    "nodemon": "^3.1.14",
+    "jest": "^30.4.2",
+    "nodemon": "^3.1.11",
     "supertest": "^7.3.2"
   }
 }
```
