/**
 * RF-03 · Gestionar gastos (backend)
 * Archivo bajo prueba: Backend/src/controllers/movimientosController.js
 *   → crearMovimiento (subtipo "Gasto"), getGastos, updateGastos, deleteGastos
 * Rutas: Backend/src/routes/movimientosRoutes.js (montadas en /api/movimientos)
 * Estrategia: app Express de prueba con solo movimientosRoutes; BD y servicios
 * mockeados. El JWT se firma de verdad para que verifyToken corra sin mock.
 */

jest.mock("../../../Backend/src/db/connection", () => ({
  query: jest.fn(),
  connect: jest.fn(),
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
  verificarUmbralGastos: jest.fn().mockResolvedValue(undefined),
  verificarUmbralImprevistos: jest.fn(),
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
const { verificarUmbralGastos } = require("../../../Backend/src/service/NotificacionesService");
const movimientosRoutes = require("../../../Backend/src/routes/movimientosRoutes");

// ── App de prueba ─────────────────────────────────────────────
const app = express();
app.use(express.json());
app.use("/api/movimientos", movimientosRoutes);

const USER_ID = 7;
const auth = () => ({ Authorization: `Bearer ${jwt.sign({ id: USER_ID }, process.env.JWT_SECRET)}` });

// ── Cliente transaccional simulado ────────────────────────────
const client = { query: jest.fn(), release: jest.fn() };
const sqls = () => client.query.mock.calls.map(([s]) => String(s).replace(/\s+/g, " ").trim());
const llamada = (patron) => client.query.mock.calls.find(([s]) => patron.test(String(s)));
const pgError = (code) => Object.assign(new Error(`pg ${code}`), { code });

const flujoCrear = (sql) => {
  if (/INSERT INTO movimientos/.test(sql)) return { rows: [{ id_movimiento: 10 }] };
  if (/INSERT INTO salida/.test(sql)) return { rows: [{ id_salida: 21 }] };
  if (/INSERT INTO gastos/.test(sql)) return { rows: [{ id_gastos: 31 }] };
  return { rows: [] };
};

const bodyValido = (datos = {}) => ({
  tipo_flujo: "Salida",
  subtipo_modulo: "Gasto",
  datos: {
    monto: 85000,
    descripcion: "Mercado semanal",
    fecha_registro: "2026-11-05",
    id_categoria: 3,
    id_dependientes: 4,
    ...datos,
  },
});

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  pool.connect.mockResolvedValue(client);
  client.query.mockImplementation(async (sql) => flujoCrear(String(sql)));
  verificarUmbralGastos.mockResolvedValue(undefined);
});

describe("RF-03 · Autenticación requerida", () => {
  const rutas = [
    ["POST", "/api/movimientos", "post"],
    ["GET", "/api/movimientos/gastos", "get"],
    ["PUT", "/api/movimientos/gastos/1", "put"],
    ["DELETE", "/api/movimientos/gastos/1", "delete"],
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
//  Registrar gasto  ·  POST /api/movimientos
// ═════════════════════════════════════════════════════════════
describe("RF-03 · Registrar gasto (POST /api/movimientos)", () => {
  it("crea el gasto con datos completos → 201 y transacción confirmada", async () => {
    const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido());

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      ok: true,
      mensaje: "Movimiento registrado exitosamente",
      ID_movimiento: 10,
      ID_detalle: 31,
    });

    const lista = sqls();
    expect(lista[0]).toBe("BEGIN");
    expect(lista[lista.length - 1]).toBe("COMMIT");

    // RF-03.5: el movimiento queda asociado al usuario del token
    expect(llamada(/INSERT INTO movimientos/)[1]).toEqual([USER_ID, "Salida", "Gasto"]);
    // Datos persistidos: [id_salida, id_categoria, monto, descripcion, fecha, id_dependientes]
    expect(llamada(/INSERT INTO gastos/)[1]).toEqual([21, 3, 85000, "Mercado semanal", "2026-11-05", 4]);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it("RF-03.2 · el mínimo de 50 NO se exige en el backend (solo en el formulario web)", async () => {
    // Documenta el comportamiento real: un monto de 10 es aceptado por la API.
    const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido({ monto: 10 }));
    expect(res.status).toBe(201);
    expect(llamada(/INSERT INTO gastos/)[1][2]).toBe(10);
  });

  describe("RF-03.1 · validaciones → 400 sin abrir conexión a la BD", () => {
    const casos = [
      ["monto vacío", () => bodyValido({ monto: "" }), "El campo monto es requerido"],
      ["monto no numérico", () => bodyValido({ monto: "abc" }), "El monto debe ser un número válido"],
    ];

    it.each(casos)("%s", async (_nombre, armar, mensaje) => {
      const res = await request(app).post("/api/movimientos").set(auth()).send(armar());

      expect(res.status).toBe(400);
      expect(res.body.ok).toBe(false);
      expect(res.body.mensaje).toEqual(expect.stringContaining(mensaje));
      expect(pool.connect).not.toHaveBeenCalled();
    });
  });

  it("RF-03.3 · categoría inexistente (FK 23503) → 400 con ROLLBACK", async () => {
    client.query.mockImplementation(async (sql) => {
      if (/INSERT INTO gastos/.test(sql)) throw pgError("23503");
      return flujoCrear(String(sql));
    });

    const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido());

    expect(res.status).toBe(400);
    expect(res.body.mensaje).toBe("La categoría o el dependiente indicado no existe");
    expect(sqls()).toContain("ROLLBACK");
    expect(sqls()).not.toContain("COMMIT");
    expect(client.release).toHaveBeenCalledTimes(1);
  });

});

// ═════════════════════════════════════════════════════════════
//  Consultar gastos  ·  GET /api/movimientos/gastos
// ═════════════════════════════════════════════════════════════
describe("RF-03 · Consultar gastos (GET /api/movimientos/gastos)", () => {
  it("devuelve el listado del usuario ordenado por fecha descendente", async () => {
    const filas = [
      { id: 2, monto: "50000", descripcion: "Bus", fecha: "2026-11-06", categoria: "Transporte", dependiente: null },
      { id: 1, monto: "85000", descripcion: "Mercado", fecha: "2026-11-05", categoria: "Hogar", dependiente: "Ana" },
    ];
    pool.query.mockResolvedValue({ rows: filas });

    const res = await request(app).get("/api/movimientos/gastos").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual(filas);

    const [sql, params] = pool.query.mock.calls[0];
    expect(params).toEqual([USER_ID]); // RF-03.5: solo los gastos del usuario del token
    expect(sql).toMatch(/WHERE m\.id_usuario = \$1/);
    expect(sql).toMatch(/ORDER BY g\.fecha_registro DESC/);
    expect(sql).toMatch(/LEFT\s+JOIN dependientes/); // incluye el dependiente asociado
  });

});

// ═════════════════════════════════════════════════════════════
//  Editar gasto  ·  PUT /api/movimientos/gastos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-03 · Editar gasto (PUT /api/movimientos/gastos/:id)", () => {
  const cuerpo = (extra = {}) => ({
    monto: 90000,
    descripcion: "Mercado (editado)",
    fecha_registro: "2026-11-06",
    id_categoria: 3,
    id_dependientes: 4,
    ...extra,
  });

  beforeEach(() => pool.query.mockResolvedValue({ rowCount: 1, rows: [] }));

  it("gasto inexistente o de otro usuario → 404 y no evalúa el umbral", async () => {
    pool.query.mockResolvedValue({ rowCount: 0, rows: [] });

    const res = await request(app).put("/api/movimientos/gastos/12").set(auth()).send(cuerpo());

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "Gasto no encontrado" });
    expect(verificarUmbralGastos).not.toHaveBeenCalled();
  });

  const invalidos = [
    ["monto no numérico", { monto: "abc" }],
    ["fecha inválida", { fecha_registro: "2026-13-01" }],
  ];
  it.each(invalidos)("%s → 400 sin consultar la BD", async (_n, extra) => {
    const res = await request(app).put("/api/movimientos/gastos/12").set(auth()).send(cuerpo(extra));
    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Eliminar gasto  ·  DELETE /api/movimientos/gastos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-03 · Eliminar gasto (DELETE /api/movimientos/gastos/:id)", () => {
  const filaPropia = { id_salida: 21, id_movimiento: 10 };

  it("gasto propio → 200; borra gastos → salida → movimientos y confirma", async () => {
    client.query.mockImplementation(async (sql) =>
      /SELECT p\.id_salida/.test(sql) ? { rows: [filaPropia] } : { rows: [] }
    );

    const res = await request(app).delete("/api/movimientos/gastos/12").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, mensaje: "Gasto eliminado exitosamente" });

    const lista = sqls();
    expect(lista[0]).toBe("BEGIN");
    expect(lista[lista.length - 1]).toBe("COMMIT");
    const orden = ["DELETE FROM gastos", "DELETE FROM salida", "DELETE FROM movimientos"].map((p) =>
      lista.findIndex((s) => s.startsWith(p))
    );
    expect(orden.every((i) => i > 0)).toBe(true);
    expect([...orden].sort((a, b) => a - b)).toEqual(orden);

    // RF-03.5: la búsqueda del gasto está filtrada por el usuario del token
    expect(llamada(/SELECT p\.id_salida/)[1]).toEqual(["12", USER_ID]);
  });

  it("gasto inexistente o de otro usuario → 404, ROLLBACK y no borra nada", async () => {
    client.query.mockImplementation(async () => ({ rows: [] }));

    const res = await request(app).delete("/api/movimientos/gastos/12").set(auth());

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "Gasto no encontrado" });
    expect(sqls()).toContain("ROLLBACK");
    expect(sqls().some((s) => s.startsWith("DELETE"))).toBe(false);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it.each(["abc", ])("id de ruta inválido (%s) → 400 sin abrir conexión", async (id) => {
    const res = await request(app).delete(`/api/movimientos/gastos/${id}`).set(auth());
    expect(res.status).toBe(400);
    expect(pool.connect).not.toHaveBeenCalled();
  });

});
