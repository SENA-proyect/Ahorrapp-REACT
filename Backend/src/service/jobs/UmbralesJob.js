const cron = require("node-cron");
const pool = require("../../db/connection");
const {
  verificarUmbralGastos,
  verificarUmbralImprevistos,
} = require("../NotificacionesService");

const revisarUmbralesTodosLosUsuarios = async () => {
  try {
    const { rows: usuarios } = await pool.query(
      `SELECT DISTINCT id_usuario FROM periodos_presupuesto WHERE estado = 'abierto'` // Corregido el nombre de tabla/columna
    );

    for (const { id_usuario } of usuarios) {
      await verificarUmbralGastos(id_usuario);
      await verificarUmbralImprevistos(id_usuario);
    }

    console.log(`[umbralesJob] Revisados ${usuarios.length} usuarios.`);
  } catch (error) {
    console.error("[umbralesJob] Error:", error.message);
  }
};

const iniciarUmbralesJob = () => {
  cron.schedule("0 */3 * * *", () => {
    console.log("[umbralesJob] Ejecutando revisión de umbrales...");
    // CORRECCIÓN: .catch() para manejar la promesa
    revisarUmbralesTodosLosUsuarios().catch(err => console.error("[umbralesJob] Error en cron:", err.message));
  });
  console.log("[umbralesJob] Cron de umbrales registrado (cada 3h).");
};

module.exports = { iniciarUmbralesJob, revisarUmbralesTodosLosUsuarios };