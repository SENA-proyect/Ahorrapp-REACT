/**
 * RF-02 · Gestionar ingresos (backend)
 * Controlador: crearMovimiento, getIngresos, updateIngresos, deleteIngresos
 * Estrategia: app Express de prueba con solo movimientosRoutes; BD y servicios mockeados.
 * El JWT se firma de verdad para que verifyToken se ejecute sin mock.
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
  verificarUmbralGastos: jest.fn(),
  verificarUmbralImprevistos: jest.fn(),
  verificarMetaAhorroAlcanzada: jest.fn(),
}));
jest.mock("../../../Backend/src/controllers/sincronizacionController", () => ({
  capacidades: jest.fn(),
  consultarOperacion: jest.fn(),
}));

const express = require("express");
const request = require("supertest");
const jwt = require("jsonwebtoken");

const pool = require("../../../Backend/src/db/connection");
const { actualizarIngresoReal } = require("../../../Backend/src/controllers/PresupuestosController");
const movimientosRoutes = require("../../../Backend/src/routes/movimientosRoutes");

// ── App de prueba ─────────────────────────────────────────────
const app = express();
app.use(express.json());
app.use("/api/movimientos", movimientosRoutes);

const USER_ID = 7;
const token = (payload = { id: USER_ID }) => jwt.sign(payload, process.env.JWT_SECRET);
const auth = () => ({ Authorization: `Bearer ${token()}` });

// ── Cliente transaccional simulado ────────────────────────────
const client = { query: jest.fn(), release: jest.fn() };
const sqls = () => client.query.mock.calls.map(([s]) => String(s).replace(/\s+/g, " ").trim());
const llamada = (patron) => client.query.mock.calls.find(([s]) => patron.test(String(s)));

const pgError = (code) => Object.assign(new Error(`pg ${code}`), { code });

// Respuesta por defecto del flujo de creación
const flujoCrear = (sql) => {
  if (/INSERT INTO movimientos/.test(sql)) return { rows: [{ id_movimiento: 10 }] };
  if (/INSERT INTO entrada/.test(sql)) return { rows: [{ id_entrada: 20 }] };
  if (/INSERT INTO ingresos/.test(sql)) return { rows: [{ id_ingresos: 30 }] };
  return { rows: [] };
};

const bodyValido = (datos = {}) => ({
  tipo_flujo: "Entrada",
  subtipo_modulo: "Ingreso",
  datos: {
    monto: 1500000,
    descripcion: "Salario octubre",
    fuente: "Empresa SA",
    fecha_registro: "2026-11-01",
    id_categoria: 5,
    ...datos,
  },
});

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  pool.connect.mockResolvedValue(client);
  client.query.mockImplementation(async (sql) => flujoCrear(String(sql)));
  actualizarIngresoReal.mockResolvedValue(undefined);
});

describe("RF-02 · Autenticación requerida", () => {
  const rutas = [
    ["POST", "/api/movimientos", "post"],
    ["GET", "/api/movimientos/ingresos", "get"],
    ["PUT", "/api/movimientos/ingresos/1", "put"],
    ["DELETE", "/api/movimientos/ingresos/1", "delete"],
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
//  Registrar ingreso
// ═════════════════════════════════════════════════════════════
describe("RF-02 · Registrar ingreso (POST /api/movimientos)", () => {
  it("crea el ingreso con datos completos → 201 y transacción confirmada", async () => {
    const res = await request(app).post("/api/movimientos").set(auth()).send(bodyValido());

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      ok: true,
      mensaje: "Movimiento registrado exitosamente",
      ID_movimiento: 10,
      ID_detalle: 30,
    });

    const lista = sqls();
    expect(lista[0]).toBe("BEGIN");
    expect(lista[lista.length - 1]).toBe("COMMIT");

    // El movimiento se asocia al usuario del token
    expect(llamada(/INSERT INTO movimientos/)[1]).toEqual([USER_ID, "Entrada", "Ingreso"]);
    // Datos persistidos: [id_entrada, id_categoria, monto, descripcion, fuente, fecha]
    expect(llamada(/INSERT INTO ingresos/)[1]).toEqual([20, 5, 1500000, "Salario octubre", "Empresa SA", "2026-11-01"]);

    expect(actualizarIngresoReal).toHaveBeenCalledWith(USER_ID);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  describe("validaciones → 400 sin abrir conexión a la BD", () => {
    const casos = [
      ["monto vacío", () => bodyValido({ monto: "" }), "El campo monto es requerido"],
      ["monto no numérico", () => bodyValido({ monto: "abc" }), "El monto debe ser un número válido"],
      ["fecha con formato incorrecto", () => bodyValido({ fecha_registro: "01/11/2026" }), "La fecha de registro no es válida (use AAAA-MM-DD)"],
    ];

    it.each(casos)("%s", async (_nombre, armar, mensaje) => {
      const res = await request(app).post("/api/movimientos").set(auth()).send(armar());

      expect(res.status).toBe(400);
      expect(res.body.ok).toBe(false);
      expect(res.body.mensaje).toEqual(expect.stringContaining(mensaje));
      expect(pool.connect).not.toHaveBeenCalled();
    });
  });

});

// ═════════════════════════════════════════════════════════════
//  Consultar ingresos
// ═════════════════════════════════════════════════════════════
describe("RF-02 · Consultar ingresos (GET /api/movimientos/ingresos)", () => {
  it("devuelve el listado y filtra por el usuario del token", async () => {
    const filas = [
      { id: 2, monto: "200.00", descripcion: "Bono", fuente: "Jefe", fecha: "2026-11-02", id_categoria: 5, categoria: "Salario" },
      { id: 1, monto: "100.00", descripcion: null, fuente: null, fecha: "2026-11-01", id_categoria: null, categoria: null },
    ];
    pool.query.mockResolvedValue({ rows: filas });

    const res = await request(app).get("/api/movimientos/ingresos").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual(filas);

    const [sql, params] = pool.query.mock.calls[0];
    expect(params).toEqual([USER_ID]);
    expect(sql).toContain("WHERE m.id_usuario = $1");
    expect(sql).toContain("ORDER BY i.fecha_registro DESC");
  });

});

// ═════════════════════════════════════════════════════════════
//  Editar ingreso
// ═════════════════════════════════════════════════════════════
describe("RF-02 · Editar ingreso (PUT /api/movimientos/ingresos/:id)", () => {
  const cuerpo = { monto: 200, descripcion: "Bono", fuente: "Jefe", fecha_registro: "2026-11-02", id_categoria: 3 };

  it("ingreso inexistente o de otro usuario → 404 y no recalcula", async () => {
    pool.query.mockResolvedValue({ rowCount: 0 });

    const res = await request(app).put("/api/movimientos/ingresos/5").set(auth()).send(cuerpo);

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "Ingreso no encontrado" });
    expect(actualizarIngresoReal).not.toHaveBeenCalled();
  });

  it.each([
    ["monto ausente", { descripcion: "x" }, "El monto debe ser un número válido"],
    ["fecha inválida", { monto: 10, fecha_registro: "2026-02-30" }, "La fecha de registro no es válida (use AAAA-MM-DD)"],
  ])("%s → 400 sin consultar la BD", async (_n, body, mensaje) => {
    const res = await request(app).put("/api/movimientos/ingresos/5").set(auth()).send(body);

    expect(res.status).toBe(400);
    expect(res.body.mensaje).toBe(mensaje);
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Eliminar ingreso
// ═════════════════════════════════════════════════════════════
describe("RF-02 · Eliminar ingreso (DELETE /api/movimientos/ingresos/:id)", () => {
  it("elimina un ingreso propio → 200, borra en orden y confirma la transacción", async () => {
    client.query.mockImplementation(async (sql) => {
      if (/^\s*SELECT/.test(sql)) return { rows: [{ id_entrada: 20, id_movimiento: 10 }] };
      return { rows: [] };
    });

    const res = await request(app).delete("/api/movimientos/ingresos/5").set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, mensaje: "Ingreso eliminado exitosamente" });

    const lista = sqls();
    expect(lista[0]).toBe("BEGIN");
    expect(lista[1]).toMatch(/^SELECT/);
    expect(lista[2]).toMatch(/^DELETE FROM ingresos WHERE id_ingresos = \$1$/);
    expect(lista[3]).toMatch(/^DELETE FROM entrada WHERE id_entrada = \$1$/);
    expect(lista[4]).toMatch(/^DELETE FROM movimientos WHERE id_movimiento = \$1$/);
    expect(lista[5]).toBe("COMMIT");

    // La búsqueda restringe al usuario del token
    const [sqlSelect, paramsSelect] = client.query.mock.calls[1];
    expect(sqlSelect).toContain("m.id_usuario = $2");
    expect(paramsSelect).toEqual(["5", USER_ID]);
    // Borra los registros correctos
    expect(client.query.mock.calls[2][1]).toEqual(["5"]);
    expect(client.query.mock.calls[3][1]).toEqual([20]);
    expect(client.query.mock.calls[4][1]).toEqual([10]);

    expect(actualizarIngresoReal).toHaveBeenCalledWith(USER_ID);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it("ingreso inexistente o de otro usuario → 404, ROLLBACK y sin DELETE", async () => {
    client.query.mockImplementation(async () => ({ rows: [] }));

    const res = await request(app).delete("/api/movimientos/ingresos/5").set(auth());

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "Ingreso no encontrado" });
    expect(sqls()).toContain("ROLLBACK");
    expect(sqls().some((s) => /^DELETE/.test(s))).toBe(false);
    expect(actualizarIngresoReal).not.toHaveBeenCalled();
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it.each(["abc", ])("id de ruta inválido (%s) → 400 sin abrir conexión", async (id) => {
    const res = await request(app).delete(`/api/movimientos/ingresos/${id}`).set(auth());

    expect(res.status).toBe(400);
    expect(res.body.mensaje).toBe("El parámetro 'id' debe ser un número entero positivo");
    expect(pool.connect).not.toHaveBeenCalled();
  });

});