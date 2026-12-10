/**
 * RF-05 · Gestionar imprevistos (backend)
 * Archivos bajo prueba:
 *   Backend/src/controllers/movimientosController.js
 *     → crearMovimiento (subtipo "Imprevisto"), getImprevistos, updateImprevistos, deleteImprevistos
 *   Backend/src/service/NotificacionesService.js
 *     → verificarUmbralImprevistos (alerta al 85 %), verificarImprevistosNoUsados (sugerencia al cierre)
 * Rutas: Backend/src/routes/movimientosRoutes.js (montadas en /api/movimientos)
 * Estrategia: app Express de prueba; BD mockeada; JWT firmado de verdad. Las pruebas
 * de notificaciones usan el servicio REAL con la BD simulada.
 */

jest.mock("../../../Backend/src/db/connection", () => ({ query: jest.fn(), connect: jest.fn() }));
jest.mock("../../../Backend/src/config/firebase", () => ({
  messaging: () => ({ sendEachForMulticast: jest.fn().mockResolvedValue({ responses: [] }) }),
}));
jest.mock("../../../Backend/src/controllers/PresupuestosController", () => ({
  actualizarIngresoReal: jest.fn().mockResolvedValue(undefined),
}));
jest.mock("../../../Backend/src/service/OperacionesMovilesService", () => ({
  isOperationId: jest.fn(),
  reserve: jest.fn(),
  confirm: jest.fn(),
  withOperationIds: jest.fn(async (_pool, _usuario, rows) => rows),
}));
jest.mock("../../../Backend/src/service/NotificacionesService", () => ({
  verificarUmbralGastos: jest.fn(),
  verificarUmbralImprevistos: jest.fn().mockResolvedValue(undefined),
  verificarUmbralDeudas: jest.fn(),
  verificarUmbralAhorros: jest.fn(),
  verificarMetaAhorroAlcanzada: jest.fn(),
  verificarDeudasProximasAVencer: jest.fn(),
}));
jest.mock("../../../Backend/src/controllers/sincronizacionController", () => ({
  capacidades: jest.fn(),
  consultarOperacion: jest.fn(),
}));

const express = require("express");
const request = require("supertest");
const jwt = require("jsonwebtoken");

const pool = require("../../../Backend/src/db/connection");
const { verificarUmbralImprevistos } = require("../../../Backend/src/service/NotificacionesService");
const movimientosRoutes = require("../../../Backend/src/routes/movimientosRoutes");

const app = express();
app.use(express.json());
app.use("/api/movimientos", movimientosRoutes);

const USER_ID = 7;
const auth = () => ({ Authorization: `Bearer ${jwt.sign({ id: USER_ID }, process.env.JWT_SECRET)}` });

const client = { query: jest.fn(), release: jest.fn() };
const sqls = () => client.query.mock.calls.map(([s]) => String(s).replace(/\s+/g, " ").trim());
const llamada = (patron) => client.query.mock.calls.find(([s]) => patron.test(String(s)));
const pgError = (code) => Object.assign(new Error(`pg ${code}`), { code });

const flujoCrear = (sql) => {
  if (/INSERT INTO movimientos/.test(sql)) return { rows: [{ id_movimiento: 10 }] };
  if (/INSERT INTO salida/.test(sql)) return { rows: [{ id_salida: 21 }] };
  if (/INSERT INTO imprevistos/.test(sql)) return { rows: [{ id_imprevistos: 50 }] };
  return { rows: [] };
};

const bodyValido = (datos = {}) => ({
  tipo_flujo: "Salida",
  subtipo_modulo: "Imprevisto",
  datos: {
    monto: 320000,
    causa: "Reparación de la nevera",
    fecha_registro: "2026-11-08",
    id_categoria: 6,
    id_dependientes: 2,
    ...datos,
  },
});

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  pool.connect.mockResolvedValue(client);
  client.query.mockImplementation(async (sql) => flujoCrear(String(sql)));
  verificarUmbralImprevistos.mockResolvedValue(undefined);
});

describe("RF-05 · Autenticación requerida", () => {
  const rutas = [
    ["POST", "/api/movimientos", "post"],
    ["GET", "/api/movimientos/imprevistos", "get"],
    ["PUT", "/api/movimientos/imprevistos/1", "put"],
    ["DELETE", "/api/movimientos/imprevistos/1", "delete"],
  ];

  it("sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD", async () => {
    for (const [, url, metodo] of rutas) {
      const sinToken = await request(app)[metodo](url);
      expect(sinToken.status).toBe(401);

      const invalido = await request(app)[metodo](url).set("Authorization", "Bearer token.falso.xyz");
      expect(invalido.status).toBe(401);
      expect(invalido.body.mensaje).toBe("Token inválido o expirado");
    }
    expect(pool.query).not.toHaveBeenCalled();
    expect(pool.connect).not.toHaveBeenCalled();
  });
});

// ═════════════════════════════════════════════════════════════
//  Registrar imprevisto  ·  POST /api/movimientos (Salida / Imprevisto)
// ═════════════════════════════════════════════════════════════
describe("RF-05 · Registrar imprevisto (POST /api/movimientos)", () => {
  it("crea el imprevisto con datos completos → 201 y transacción confirmada", async () => {
    const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido());

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      ok: true,
      mensaje: "Movimiento registrado exitosamente",
      ID_movimiento: 10,
      ID_detalle: 50,
    });
    const lista = sqls();
    expect(lista[0]).toBe("BEGIN");
    expect(lista[lista.length - 1]).toBe("COMMIT");
    // RF-05.6: el imprevisto pertenece al usuario del token
    expect(llamada(/INSERT INTO movimientos/)[1]).toEqual([USER_ID, "Salida", "Imprevisto"]);
    // [id_salida, id_categoria, monto, causa, fecha, id_dependientes]
    expect(llamada(/INSERT INTO imprevistos/)[1]).toEqual([21, 6, 320000, "Reparación de la nevera", "2026-11-08", 2]);
  });

  describe("RF-05.1 · validaciones → 400 sin abrir conexión a la BD", () => {
    const casos = [
      ["monto vacío", () => bodyValido({ monto: "" }), "El campo monto es requerido"],
      ["monto no numérico", () => bodyValido({ monto: "abc" }), "El monto debe ser un número válido"],
      ["fecha con formato incorrecto", () => bodyValido({ fecha_registro: "08-11-2026" }), "La fecha de registro no es válida"],
    ];
    it.each(casos)("%s", async (_n, armar, mensaje) => {
      const res = await request(app).post("/api/movimientos").set(auth()).send(armar());
      expect(res.status).toBe(400);
      expect(res.body.ok).toBe(false);
      expect(res.body.mensaje).toEqual(expect.stringContaining(mensaje));
      expect(pool.connect).not.toHaveBeenCalled();
    });
  });

  it("RF-05.5 · registrar un imprevisto no toca las tablas de ahorros", async () => {
    await request(app).post("/api/movimientos").set(auth()).send(bodyValido());
    expect(sqls().some((s) => /ahorros|abonos_ahorro/.test(s))).toBe(false);
  });
});

// ═════════════════════════════════════════════════════════════
//  Consultar imprevistos  ·  GET /api/movimientos/imprevistos
// ═════════════════════════════════════════════════════════════
describe("RF-05 · Consultar imprevistos (GET /api/movimientos/imprevistos)", () => {
  it("devuelve el listado del usuario con categoría y dependiente", async () => {
    const filas = [{ id: 1, monto: "320000", causa: "Nevera", fecha: "2026-11-08", categoria: "Hogar", dependiente: null }];
    pool.query.mockResolvedValue({ rows: filas });

    const res = await request(app).get("/api/movimientos/imprevistos").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual(filas);
    const [sql, params] = pool.query.mock.calls[0];
    expect(params).toEqual([USER_ID]); // RF-05.6
    expect(sql).toMatch(/WHERE m\.id_usuario = \$1/);
    expect(sql).toMatch(/ORDER BY i\.fecha_registro DESC/);
  });

});

// ═════════════════════════════════════════════════════════════
//  Modificar imprevisto  ·  PUT /api/movimientos/imprevistos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-05 · Modificar imprevisto (PUT /api/movimientos/imprevistos/:id)", () => {
  const cuerpo = (extra = {}) => ({
    monto: 350000,
    causa: "Reparación (ajustada)",
    fecha_registro: "2026-11-09",
    id_categoria: 6,
    id_dependientes: 2,
    ...extra,
  });
  beforeEach(() => pool.query.mockResolvedValue({ rowCount: 1, rows: [] }));

  it("imprevisto inexistente o de otro usuario → 404 y no reevalúa", async () => {
    pool.query.mockResolvedValue({ rowCount: 0, rows: [] });
    const res = await request(app).put("/api/movimientos/imprevistos/15").set(auth()).send(cuerpo());
    expect(res.status).toBe(404);
    expect(res.body.mensaje).toBe("Imprevisto no encontrado o sin permisos");
    expect(verificarUmbralImprevistos).not.toHaveBeenCalled();
  });

  const invalidos = [
    ["monto no numérico", { monto: "abc" }],
    ["fecha inválida", { fecha_registro: "2026-00-10" }],
  ];
  it.each(invalidos)("%s → 400 sin consultar la BD", async (_n, extra) => {
    const res = await request(app).put("/api/movimientos/imprevistos/15").set(auth()).send(cuerpo(extra));
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Eliminar imprevisto  ·  DELETE /api/movimientos/imprevistos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-05 · Eliminar imprevisto (DELETE /api/movimientos/imprevistos/:id)", () => {
  it("imprevisto propio → 200; borra imprevistos → salida → movimientos", async () => {
    client.query.mockImplementation(async (sql) =>
      /SELECT p\.id_salida/.test(sql) ? { rows: [{ id_salida: 21, id_movimiento: 10 }] } : { rows: [] }
    );

    const res = await request(app).delete("/api/movimientos/imprevistos/15").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, mensaje: "Imprevisto eliminado exitosamente" });
    const lista = sqls();
    expect(lista[lista.length - 1]).toBe("COMMIT");
    const orden = ["DELETE FROM imprevistos", "DELETE FROM salida", "DELETE FROM movimientos"].map((p) =>
      lista.findIndex((s) => s.startsWith(p))
    );
    expect(orden.every((i) => i > 0)).toBe(true);
    expect([...orden].sort((a, b) => a - b)).toEqual(orden);
    expect(llamada(/SELECT p\.id_salida/)[1]).toEqual(["15", USER_ID]);
  });

  it("imprevisto inexistente o de otro usuario → 404, ROLLBACK y sin borrados", async () => {
    client.query.mockImplementation(async () => ({ rows: [] }));
    const res = await request(app).delete("/api/movimientos/imprevistos/15").set(auth());
    expect(res.status).toBe(404);
    expect(res.body.mensaje).toBe("Imprevisto no encontrado");
    expect(sqls()).toContain("ROLLBACK");
    expect(sqls().some((s) => s.startsWith("DELETE"))).toBe(false);
  });

});

// ═════════════════════════════════════════════════════════════
//  Notificaciones de imprevistos (servicio real, BD simulada)
// ═════════════════════════════════════════════════════════════
describe("RF-05.3 / RF-05.4 / RF-05.5 · NotificacionesService (imprevistos)", () => {
  const servicio = jest.requireActual("../../../Backend/src/service/NotificacionesService");

  const periodoActivo = {
    ID_presupuesto: 4,
    Fecha_inicio: "2026-11-01",
    Fecha_fin: "2026-11-30",
    Monto_imprevistos: 1000000, // porción de imprevistos del período
  };

  // Enruta las consultas del servicio. `consumido` = suma de imprevistos del período
  const simularBD = ({ periodo = periodoActivo, consumido = 0, existe = false } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/FROM\s+periodos_presupuesto pp/.test(sql)) return { rows: periodo ? [periodo] : [] };
      if (/SUM\(i\.monto\)/.test(sql)) return { rows: [{ total: consumido }] };
      if (/FROM preferencias_notificacion/.test(sql)) return { rows: [] };
      if (/SELECT id_notificacion FROM notificaciones/.test(sql)) return { rows: existe ? [{ id_notificacion: 1 }] : [] };
      if (/INSERT INTO notificaciones/.test(sql)) return { rows: [{ id_notificacion: 77 }] };
      return { rows: [] };
    });
  const insercion = () => pool.query.mock.calls.find(([s]) => /INSERT INTO notificaciones/.test(s));

  describe("verificarUmbralImprevistos (umbral del 85 %)", () => {
    it("consumo del 85 % → crea la alerta de presupuesto", async () => {
      simularBD({ consumido: 850000 });
      await servicio.verificarUmbralImprevistos(USER_ID);

      const [, params] = insercion();
      expect(params).toEqual([
        USER_ID, "alerta_presupuesto", "periodo_imprevistos", 4,
        "Has usado el 85% de tu porción de imprevistos en este período.",
      ]);
    });

    it("consumo del 84,9 % → no alerta", async () => {
      simularBD({ consumido: 849000 });
      await servicio.verificarUmbralImprevistos(USER_ID);
      expect(insercion()).toBeUndefined();
    });

  });

});
