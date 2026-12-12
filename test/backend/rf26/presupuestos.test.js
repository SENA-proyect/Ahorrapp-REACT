/**
 * RF-26 · Gestionar presupuestos y períodos presupuestales (backend)
 * Archivo bajo prueba: Backend/src/controllers/PresupuestosController.js
 *   → listarPerfiles, obtenerPerfil, crearPerfil, editarPerfil, eliminarPerfil, activarPerfil,
 *     abrirPeriodo, cerrarPeriodo, listarPeriodos, obtenerPeriodoActivo,
 *     ajustarIngresoPeriodo, actualizarIngresoReal / actualizarIngresoRealHandler
 * Rutas: Backend/src/routes/PresupuestosRoutes.js (montadas en /api/presupuestos)
 * Estrategia: app Express de prueba; BD y NotificacionesService mockeados; JWT firmado de verdad.
 * Las pruebas de fechas congelan SOLO el reloj (Date) para que el resultado sea determinista.
 */

jest.mock("../../../Backend/src/db/connection", () => ({ query: jest.fn(), connect: jest.fn() }));
jest.mock("../../../Backend/src/service/NotificacionesService", () => ({
  verificarImprevistosNoUsados: jest.fn().mockResolvedValue(undefined),
}));

const express = require("express");
const request = require("supertest");
const jwt = require("jsonwebtoken");

const pool = require("../../../Backend/src/db/connection");
const { verificarImprevistosNoUsados } = require("../../../Backend/src/service/NotificacionesService");
const presupuestosRoutes = require("../../../Backend/src/routes/PresupuestosRoutes");

const app = express();
app.use(express.json());
app.use("/api/presupuestos", presupuestosRoutes);

const USER_ID = 7;
const BASE = "/api/presupuestos";
const auth = () => ({ Authorization: `Bearer ${jwt.sign({ id: USER_ID }, process.env.JWT_SECRET)}` });
const client = { query: jest.fn(), release: jest.fn() };
const csqls = () => client.query.mock.calls.map(([s]) => String(s).replace(/\s+/g, " ").trim());

// Reloj: congela solo Date (el resto de temporizadores sigue real para que supertest funcione)
const SIN_FALSEAR = [
  "hrtime", "nextTick", "performance", "queueMicrotask", "requestAnimationFrame", "cancelAnimationFrame",
  "requestIdleCallback", "cancelIdleCallback", "setImmediate", "clearImmediate",
  "setInterval", "clearInterval", "setTimeout", "clearTimeout",
];
const hoyEs = (anio, mes, dia) => jest.useFakeTimers({ now: new Date(anio, mes - 1, dia), doNotFake: SIN_FALSEAR });

const perfilBD = (extra = {}) => ({
  ID_presupuesto: 3, ID_usuario: USER_ID, Nombre: "Mi presupuesto", Descripcion: null, Activo: false, Dia_corte: 15,
  Porcentaje_gastos: 40, Porcentaje_deudas: 20, Porcentaje_imprevistos: 15, Porcentaje_ahorros: 10, Porcentaje_emergencia: 15,
  ...extra,
});

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  pool.connect.mockResolvedValue(client);
  verificarImprevistosNoUsados.mockResolvedValue(undefined);
});
afterEach(() => jest.useRealTimers());

describe("RF-26 · Autenticación requerida", () => {
  const rutas = [
    ["GET", BASE, "get"],
    ["GET", `${BASE}/3`, "get"],
    ["POST", BASE, "post"],
    ["PUT", `${BASE}/3`, "put"],
    ["DELETE", `${BASE}/3`, "delete"],
    ["PUT", `${BASE}/3/activar`, "put"],
    ["GET", `${BASE}/periodos`, "get"],
    ["GET", `${BASE}/periodos/activo`, "get"],
    ["POST", `${BASE}/periodos/abrir`, "post"],
    ["PUT", `${BASE}/periodos/cerrar`, "put"],
    ["PATCH", `${BASE}/periodos/ajustar-ingreso`, "patch"],
    ["PATCH", `${BASE}/periodos/actualizar-ingreso`, "patch"],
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
//  Crear perfil  ·  POST /api/presupuestos
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Crear perfil (POST /api/presupuestos)", () => {
  const perfil = (extra = {}) => ({
    Nombre: "Quincenal",
    Descripcion: "Plan de noviembre",
    Dia_corte: 15,
    Porcentaje_gastos: 50,
    Porcentaje_deudas: 10,
    Porcentaje_imprevistos: 10,
    Porcentaje_ahorros: 20,
    Porcentaje_emergencia: 10,
    ...extra,
  });
  beforeEach(() => pool.query.mockResolvedValue({ rows: [{ id_presupuesto: 9 }] }));

  it("crea el perfil con datos válidos → 201, inactivo y asociado al usuario", async () => {
    const res = await request(app).post(BASE).set(auth()).send(perfil());

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ ok: true, mensaje: "Perfil creado", ID_presupuesto: 9 });
    const [sql, params] = pool.query.mock.calls[0];
    // [usuario, nombre, descripcion, dia_corte, %gastos, %deudas, %imprevistos, %ahorros, %emergencia]
    expect(params).toEqual([USER_ID, "Quincenal", "Plan de noviembre", 15, 50, 10, 10, 20, 10]);
    expect(sql).toMatch(/VALUES \(\$1, \$2, \$3, FALSE, \$4/); // RF-26.3: nace inactivo
  });

  describe("RF-26.4 · día de corte", () => {
    it.each([32, ])("día %p → 400 sin consultar la BD", async (dia) => {
      const res = await request(app).post(BASE).set(auth()).send(perfil({ Dia_corte: dia }));
      expect(res.status).toBe(400);
      expect(res.body.mensaje).toBe("El día de corte debe estar entre 1 y 31");
      expect(pool.query).not.toHaveBeenCalled();
    });
  });

  describe("RF-26.1 · los cinco porcentajes suman exactamente 100 %", () => {
    it("suma 99 → 400 con la suma actual en el mensaje", async () => {
      const res = await request(app).post(BASE).set(auth()).send(perfil({ Porcentaje_gastos: 49 }));
      expect(res.status).toBe(400);
      expect(res.body.mensaje).toBe("Los porcentajes deben sumar 100. Suma actual: 99.00");
      expect(pool.query).not.toHaveBeenCalled();
    });
  });

  describe("nombre y descripción", () => {
    it.each([["solo espacios", "   "], ])("nombre %s → 400", async (_n, nombre) => {
      const res = await request(app).post(BASE).set(auth()).send(perfil({ Nombre: nombre }));
      expect(res.status).toBe(400);
      expect(res.body.mensaje).toBe("El nombre del perfil es obligatorio");
    });
  });

});

// ═════════════════════════════════════════════════════════════
//  Consultar perfiles  ·  GET /api/presupuestos  y  /:id
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Consultar perfiles", () => {
  it("GET / lista solo los perfiles del usuario, el activo primero", async () => {
    const filas = [perfilBD({ Activo: true }), perfilBD({ ID_presupuesto: 4 })];
    pool.query.mockResolvedValue({ rows: filas });

    const res = await request(app).get(BASE).set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, data: filas });
    const [sql, params] = pool.query.mock.calls[0];
    expect(params).toEqual([USER_ID]);
    expect(sql).toMatch(/ORDER\s+BY activo DESC, fecha_actualizacion DESC/);
  });

});

// ═════════════════════════════════════════════════════════════
//  Editar perfil  ·  PUT /api/presupuestos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Editar perfil (PUT /api/presupuestos/:id)", () => {
  // 1ª: SELECT perfil; 2ª: períodos abiertos del perfil; 3ª: UPDATE
  const simular = ({ perfil = perfilBD(), abiertos = [] } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/FROM\s+presupuestos\s+WHERE id_presupuesto/.test(sql)) return { rows: perfil ? [perfil] : [] };
      if (/FROM periodos_presupuesto\s+WHERE id_presupuesto/.test(sql)) return { rows: abiertos };
      return { rows: [], rowCount: 1 };
    });
  const update = () => pool.query.mock.calls.find(([s]) => /^\s*UPDATE presupuestos/.test(s));

  it("RF-26.1 · cambiar solo un porcentaje rompe la suma del perfil resultante → 400", async () => {
    simular();
    const res = await request(app).put(`${BASE}/3`).set(auth()).send({ Porcentaje_gastos: 50 });
    expect(res.status).toBe(400);
    expect(res.body.mensaje).toBe("Los porcentajes deben sumar 100. Suma actual: 110.00");
    expect(update()).toBeUndefined();
  });

  it("con un período abierto asociado → 409 y no actualiza", async () => {
    simular({ abiertos: [{ id_periodo: 1 }] });
    const res = await request(app).put(`${BASE}/3`).set(auth()).send({ Nombre: "x" });
    expect(res.status).toBe(409);
    expect(res.body.mensaje).toBe("No puedes editar un perfil con un período activo. Cierra el período primero.");
    expect(update()).toBeUndefined();
  });

});

// ═════════════════════════════════════════════════════════════
//  Eliminar perfil  ·  DELETE /api/presupuestos/:id
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Eliminar perfil (DELETE /api/presupuestos/:id)", () => {
  const simular = ({ perfil = { Activo: false }, periodos = 0 } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/SELECT activo AS "Activo"/.test(sql)) return { rows: perfil ? [perfil] : [] };
      if (/COUNT\(\*\)/.test(sql)) return { rows: [{ total: periodos }] };
      return { rows: [], rowCount: 1 };
    });
  const borrado = () => pool.query.mock.calls.find(([s]) => /DELETE FROM presupuestos/.test(s));

  it("perfil activo → 409 y no lo elimina", async () => {
    simular({ perfil: { Activo: true } });
    const res = await request(app).delete(`${BASE}/3`).set(auth());
    expect(res.status).toBe(409);
    expect(res.body.mensaje).toBe("No puedes eliminar el perfil activo");
    expect(borrado()).toBeUndefined();
  });

});

// ═════════════════════════════════════════════════════════════
//  Activar perfil  ·  PUT /api/presupuestos/:id/activar
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Activar perfil (PUT /api/presupuestos/:id/activar)", () => {
  const simular = ({ perfil = [{ id_presupuesto: 3 }], abierto = [] } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/FROM presupuestos WHERE id_presupuesto/.test(sql)) return { rows: perfil };
      if (/FROM periodos_presupuesto pp/.test(sql)) return { rows: abierto };
      return { rows: [] };
    });

  it("RF-26.3 · desactiva todos los perfiles del usuario y activa solo el elegido (transacción)", async () => {
    simular();
    client.query.mockResolvedValue({ rows: [] });

    const res = await request(app).put(`${BASE}/3/activar`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, mensaje: "Perfil activado correctamente" });
    expect(csqls()).toEqual([
      "BEGIN",
      "UPDATE presupuestos SET activo = FALSE WHERE id_usuario = $1",
      "UPDATE presupuestos SET activo = TRUE WHERE id_presupuesto = $1",
      "COMMIT",
    ]);
    expect(client.query.mock.calls[1][1]).toEqual([USER_ID]);
    expect(client.query.mock.calls[2][1]).toEqual(["3"]);
    expect(client.release).toHaveBeenCalledTimes(1);
  });

  it("con un período abierto → 409 y no cambia el perfil activo", async () => {
    simular({ abierto: [{ id_periodo: 1 }] });
    const res = await request(app).put(`${BASE}/3/activar`).set(auth());
    expect(res.status).toBe(409);
    expect(res.body.mensaje).toBe("Tienes un período activo. Ciérralo antes de cambiar de perfil.");
    expect(pool.connect).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Abrir período  ·  POST /api/presupuestos/periodos/abrir
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Abrir período (POST /api/presupuestos/periodos/abrir)", () => {
  const simular = ({ perfiles = [perfilBD({ Activo: true })], abiertos = [], ultimos = [], insertar } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/activo = TRUE/.test(sql)) return { rows: perfiles };
      if (/estado = 'abierto'/.test(sql)) return { rows: abiertos };
      if (/estado = 'cerrado'/.test(sql)) return { rows: ultimos };
      if (/INSERT INTO periodos_presupuesto/.test(sql)) {
        if (insertar) throw insertar;
        return { rows: [{ id_periodo: 50 }] };
      }
      return { rows: [] };
    });
  const insercion = () => pool.query.mock.calls.find(([s]) => /INSERT INTO periodos_presupuesto/.test(s));
  const abrir = (...args) =>
    request(app).post(`${BASE}/periodos/abrir`).set(auth()).send({ ingreso_estimado: args.length ? args[0] : 3000000 });

  it("RF-26.7 · calcula los montos por módulo según los porcentajes del perfil", async () => {
    hoyEs(2026, 11, 10);
    simular();
    const res = await abrir(3000000);

    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(res.body.mensaje).toBe("Período abierto correctamente");
    expect(res.body.data).toMatchObject({
      ID_periodo: 50,
      Fecha_inicio: "2026-11-10",
      Fecha_fin: "2026-12-14",
      Saldo_anterior: 0,
      Ingreso_estimado: 3000000,
      Monto_gastos: 1200000,      // 40 %
      Monto_deudas: 600000,       // 20 %
      Monto_imprevistos: 450000,  // 15 %
      Monto_ahorros: 300000,      // 10 %
      Monto_emergencia: 450000,   // 15 %
    });
    // Se inserta abierto, con ingreso real en 0, y asociado al perfil activo y al usuario
    const [sql, params] = insercion();
    expect(sql).toMatch(/'abierto', \$5, 0\.00/);
    expect(params).toEqual([3, USER_ID, "2026-11-10", "2026-12-14", 3000000, 0, 1200000, 600000, 450000, 300000, 450000]);
  });

  // DEFECTO DETECTADO (RF-26.5): si el período se abre el último día del mes con corte = 1,
  // fecha_fin resulta IGUAL a fecha_inicio. La rama de recálculo de calcularFechaFin vuelve a
  // dar el mismo día y la BD rechaza el INSERT (CHECK fecha_fin > fecha_inicio) → 500.
  // `it.failing` pasa mientras el defecto exista; cuando se corrija pasará a rojo para avisar.
  it.failing("DEFECTO · RF-26.5 abrir el 30-nov con corte 1 debe dar fecha_fin posterior al inicio", async () => {
    hoyEs(2026, 11, 30);
    simular({ perfiles: [perfilBD({ Activo: true, Dia_corte: 1 })] });
    const res = await abrir();
    expect(res.status).toBe(201);
    expect(res.body.data.Fecha_fin > res.body.data.Fecha_inicio).toBe(true);
  });

  it("RF-26.6 · sin perfil activo → 400 y no inserta", async () => {
    simular({ perfiles: [] });
    const res = await abrir();
    expect(res.status).toBe(400);
    expect(res.body.mensaje).toBe("No tienes un perfil de presupuesto activo. Activa uno primero.");
    expect(insercion()).toBeUndefined();
  });

  it("ya existe un período abierto → 409 y no inserta", async () => {
    simular({ abiertos: [{ id_periodo: 1 }] });
    const res = await abrir();
    expect(res.status).toBe(409);
    expect(res.body.mensaje).toBe("Ya tienes un período abierto. Ciérralo antes de abrir uno nuevo.");
    expect(insercion()).toBeUndefined();
  });

  it.each([
    ["vacío", "", "El ingreso estimado debe ser un número válido"],
  ])("ingreso estimado %s → 400 sin consultar la BD", async (_n, valor, mensaje) => {
    const res = await abrir(valor);
    expect(res.status).toBe(400);
    expect(res.body.mensaje).toEqual(expect.stringContaining(mensaje));
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Cerrar período  ·  PUT /api/presupuestos/periodos/cerrar
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Cerrar período (PUT /api/presupuestos/periodos/cerrar)", () => {
  const periodo = {
    ID_periodo: 50, ID_presupuesto: 3, Fecha_inicio: "2026-11-01", Fecha_fin: "2026-11-30",
    Ingreso_estimado: 3000000, Monto_imprevistos: 450000,
  };
  const simular = ({ abiertos = [periodo], ingresos = 2800000 } = {}) =>
    pool.query.mockImplementation(async (sql) => {
      if (/FROM periodos_presupuesto\s+WHERE id_usuario/.test(sql)) return { rows: abiertos };
      if (/SUM\(i\.monto\)/.test(sql)) return { rows: [{ total: ingresos }] };
      return { rows: [], rowCount: 1 };
    });
  const cierre = () => pool.query.mock.calls.find(([s]) => /SET estado = 'cerrado'/.test(s));

  it("cierra el período: fija el ingreso real con los ingresos del rango y lo marca 'cerrado'", async () => {
    simular();
    const res = await request(app).put(`${BASE}/periodos/cerrar`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      mensaje: "Período cerrado correctamente",
      data: { ID_periodo: 50, Ingreso_real: 2800000, Fecha_inicio: "2026-11-01", Fecha_fin: "2026-11-30" },
    });
    expect(cierre()[1]).toEqual([2800000, 50]);
    const suma = pool.query.mock.calls.find(([s]) => /SUM\(i\.monto\)/.test(s));
    expect(suma[1]).toEqual([USER_ID, "2026-11-01", "2026-11-30"]);
  });

  it("sin período abierto → 404 y no actualiza", async () => {
    simular({ abiertos: [] });
    const res = await request(app).put(`${BASE}/periodos/cerrar`).set(auth());
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "No tienes un período abierto." });
    expect(cierre()).toBeUndefined();
    expect(verificarImprevistosNoUsados).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Histórico paginado  ·  GET /api/presupuestos/periodos
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Histórico de períodos (GET /api/presupuestos/periodos)", () => {
  const simular = (total = 25) =>
    pool.query.mockImplementation(async (sql) =>
      /COUNT\(\*\)/.test(sql) ? { rows: [{ total }] } : { rows: [{ ID_periodo: 1 }, { ID_periodo: 2 }] }
    );
  const paginacion = () => pool.query.mock.calls[0][1];

  it("RF-26.8 · por defecto pagina 1 con 10 registros (offset 0)", async () => {
    simular();
    const res = await request(app).get(`${BASE}/periodos`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, data: [{ ID_periodo: 1 }, { ID_periodo: 2 }], total: 25, pagina: 1, limite: 10 });
    expect(paginacion()).toEqual([USER_ID, 10, 0]);
    expect(pool.query.mock.calls[0][0]).toMatch(/ORDER\s+BY pp\.fecha_inicio DESC/);
  });

});

// ═════════════════════════════════════════════════════════════
//  Período activo  ·  GET /api/presupuestos/periodos/activo
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Período activo (GET /api/presupuestos/periodos/activo)", () => {
  const abierto = {
    ID_periodo: 50, Fecha_inicio: "2026-11-01", Fecha_fin: "2026-11-30", Estado: "abierto",
    Monto_gastos: 1200000, Monto_deudas: 600000, Monto_imprevistos: 450000, Monto_ahorros: 300000, Monto_emergencia: 450000,
  };

  it("devuelve el período con la ejecución por módulo (presupuestado, ejecutado, disponible)", async () => {
    pool.query
      .mockResolvedValueOnce({ rows: [abierto] })
      .mockResolvedValueOnce({ rows: [{ total: 900000 }] })  // gastos
      .mockResolvedValueOnce({ rows: [{ total: 200000 }] })  // pagos de deudas
      .mockResolvedValueOnce({ rows: [{ total: 50000 }] })   // imprevistos
      .mockResolvedValueOnce({ rows: [{ total: 100000 }] }); // abonos a ahorros

    const res = await request(app).get(`${BASE}/periodos/activo`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ ID_periodo: 50, Estado: "abierto" });
    expect(res.body.data.ejecucion).toEqual({
      gastos: { presupuestado: 1200000, ejecutado: 900000, disponible: 300000 },
      deudas: { presupuestado: 600000, ejecutado: 200000, disponible: 400000 },
      imprevistos: { presupuestado: 450000, ejecutado: 50000, disponible: 400000 },
      ahorros: { presupuestado: 300000, ejecutado: 100000, disponible: 200000 },
    });
    // Las 4 sumas se limitan al rango del período y al usuario
    for (const i of [1, 2, 3, 4]) {
      expect(pool.query.mock.calls[i][1]).toEqual([USER_ID, "2026-11-01", "2026-11-30"]);
    }
  });

});

// ═════════════════════════════════════════════════════════════
//  Ajustar ingreso estimado  ·  PATCH /api/presupuestos/periodos/ajustar-ingreso
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Ajustar ingreso estimado (PATCH /api/presupuestos/periodos/ajustar-ingreso)", () => {
  const abierto = {
    ID_periodo: 50, Saldo_anterior: "200000",
    Porcentaje_gastos: 40, Porcentaje_deudas: 20, Porcentaje_imprevistos: 15, Porcentaje_ahorros: 10, Porcentaje_emergencia: 15,
  };
  const simular = (rows = [abierto]) =>
    pool.query.mockImplementation(async (sql) => (/^\s*SELECT/.test(sql) ? { rows } : { rows: [], rowCount: 1 }));
  const ajustar = (v) => request(app).patch(`${BASE}/periodos/ajustar-ingreso`).set(auth()).send({ ingreso_estimado: v });

  it("sin período activo → 404 y no actualiza", async () => {
    simular([]);
    const res = await ajustar(1000);
    expect(res.status).toBe(404);
    expect(res.body.mensaje).toBe("No hay período activo");
    expect(pool.query).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["negativo", -5],
  ])("ingreso %s → 400 sin consultar la BD", async (_n, valor) => {
    const res = await ajustar(valor);
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Actualizar ingreso real  ·  PATCH /api/presupuestos/periodos/actualizar-ingreso
// ═════════════════════════════════════════════════════════════
describe("RF-26 · Actualizar ingreso real (PATCH /api/presupuestos/periodos/actualizar-ingreso)", () => {
  const llamar = () => request(app).patch(`${BASE}/periodos/actualizar-ingreso`).set(auth());

  it("recalcula el ingreso real sumando los ingresos dentro del rango del período abierto", async () => {
    pool.query
      .mockResolvedValueOnce({ rows: [{ id_periodo: 50, fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30" }] })
      .mockResolvedValueOnce({ rows: [{ total: 3250000 }] })
      .mockResolvedValueOnce({ rows: [] });

    const res = await llamar();

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, mensaje: "Ingreso real actualizado correctamente" });
    expect(pool.query.mock.calls[1][1]).toEqual([USER_ID, "2026-11-01", "2026-11-30"]);
    expect(pool.query.mock.calls[2][0]).toMatch(/UPDATE periodos_presupuesto SET ingreso_real = \$1/);
    expect(pool.query.mock.calls[2][1]).toEqual([3250000, 50]);
  });

});
