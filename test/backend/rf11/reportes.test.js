/**
 * RF-11 · Generar reportes financieros (backend)
 * Archivo bajo prueba: Backend/src/controllers/ReportesController.js
 *   → getReporteResumen, getGastosPorCategoria, getGastosPorDependiente,
 *     getIngresosPorCategoria, getIngresosPorFuente, getReporteAhorros, getReporteDeudas,
 *     getImprevistosPorCategoria, getReporteFondoEmergencia, getReportePresupuesto,
 *     getEvolucionTemporal, getEstadoAhorros, getEstadoDeudas, getEstadoFondoEmergencia
 * Rutas: Backend/src/routes/ReportesRoutes.js (montadas en /api/reportes)
 * Estrategia: app Express de prueba; BD mockeada; JWT firmado de verdad.
 * El RF-24 (PDF) consume estos mismos endpoints; ver también test/backend/rf24.
 */

jest.mock("../../../Backend/src/db/connection", () => ({ query: jest.fn(), connect: jest.fn() }));

const express = require("express");
const request = require("supertest");
const jwt = require("jsonwebtoken");

const pool = require("../../../Backend/src/db/connection");
const reportesRoutes = require("../../../Backend/src/routes/ReportesRoutes");

const app = express();
app.use(express.json());
app.use("/api/reportes", reportesRoutes);

const USER_ID = 7;
const BASE = "/api/reportes";
const auth = () => ({ Authorization: `Bearer ${jwt.sign({ id: USER_ID }, process.env.JWT_SECRET)}` });
const RANGO = "fecha_inicio=2026-11-01&fecha_fin=2026-11-30";
const MSG_FECHAS = "Debe proporcionar fecha_inicio y fecha_fin válidas";

// Endpoints de reporte que exigen rango de fechas (RF-11.2)
const CON_RANGO = [
  ["resumen", "/resumen"],
];
// Endpoints de "estado actual" (sin rango)
const ESTADOS = [
  ["estado de ahorros", "/ahorros/estado"],
  ["estado de deudas", "/deudas/estado"],
  ["estado del fondo de emergencia", "/fondo-emergencia/estado"],
];

beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation(() => {});
});

describe("RF-11 · Autenticación requerida (precondición: sesión iniciada)", () => {
  const todas = [...CON_RANGO, ...ESTADOS, ["presupuesto de un período", "/presupuesto/5"]];

  it("sesión vencida o token manipulado: todos los reportes responden 401 sin consultar la BD", async () => {
    for (const [, ruta] of todas) {
      const sinToken = await request(app).get(`${BASE}${ruta}?${RANGO}`);
      expect(sinToken.status).toBe(401);

      const invalido = await request(app).get(`${BASE}${ruta}?${RANGO}`).set("Authorization", "Bearer token.falso.xyz");
      expect(invalido.status).toBe(401);
      expect(invalido.body.mensaje).toBe("Token inválido o expirado");
    }
    expect(pool.query).not.toHaveBeenCalled();
  });
});

// ═════════════════════════════════════════════════════════════
//  RF-11.2 · Los reportes de rango exigen fecha de inicio y de fin
// ═════════════════════════════════════════════════════════════
describe("RF-11.2 · Validación del rango de fechas", () => {
  const invalidos = [
    ["sin parámetros", ""],
    ["formato incorrecto (DD/MM/AAAA)", "fecha_inicio=01/11/2026&fecha_fin=30/11/2026"],
    ["inicio posterior al fin", "fecha_inicio=2026-11-30&fecha_fin=2026-11-01"],
  ];

  describe.each(CON_RANGO)("GET %s", (_nombre, ruta) => {
    it.each(invalidos)("%s → 400 sin consultar la BD", async (_n, qs) => {
      const res = await request(app).get(`${BASE}${ruta}?${qs}`).set(auth());
      expect(res.status).toBe(400);
      expect(res.body).toEqual({ ok: false, mensaje: MSG_FECHAS });
      expect(pool.query).not.toHaveBeenCalled();
    });
  });

});

// ═════════════════════════════════════════════════════════════
//  Resumen  ·  GET /api/reportes/resumen
// ═════════════════════════════════════════════════════════════
describe("RF-11 · Resumen (GET /api/reportes/resumen)", () => {
  // Orden de consultas: ingresos, gastos, imprevistos, ahorros, deudas, fondo
  const simular = ({ ing = 0, gas = 0, imp = 0, aho = 0, deu = 0, cuotas = 0, apo = 0, ret = 0 } = {}) =>
    pool.query
      .mockResolvedValueOnce({ rows: [{ total: ing }] })
      .mockResolvedValueOnce({ rows: [{ total: gas }] })
      .mockResolvedValueOnce({ rows: [{ total: imp }] })
      .mockResolvedValueOnce({ rows: [{ total: aho }] })
      .mockResolvedValueOnce({ rows: [{ total: deu, cuotas }] })
      .mockResolvedValueOnce({ rows: [{ aportes: apo, retiros: ret }] });

  it("consolida todos los módulos en el rango y calcula el balance", async () => {
    simular({ ing: "3000000", gas: "900000", imp: "200000", aho: "300000", deu: "400000", cuotas: "4", apo: "150000", ret: "50000" });

    const res = await request(app).get(`${BASE}/resumen?${RANGO}`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      periodo: { fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30" },
      resumen: {
        ingresos: 3000000,
        gastos: 900000,
        imprevistos: 200000,
        ahorros: 300000,
        pagos_deudas: 400000,
        fondo_emergencia: { aportes: 150000, retiros: 50000, neto: 100000 },
        // 3.000.000 − 900.000 − 200.000 − 300.000 − 400.000 − 150.000 + 50.000
        balance: 1100000,
      },
      deudas: { monto_pagado: 400000, cuotas_pagadas: 4 },
    });
  });

  it("RF-11.6 · sin información registrada todas las secciones salen en 0 (no falla)", async () => {
    simular();
    const res = await request(app).get(`${BASE}/resumen?${RANGO}`).set(auth());
    expect(res.status).toBe(200);
    expect(res.body.resumen).toEqual({
      ingresos: 0, gastos: 0, imprevistos: 0, ahorros: 0, pagos_deudas: 0,
      fondo_emergencia: { aportes: 0, retiros: 0, neto: 0 },
      balance: 0,
    });
  });

});

// ═════════════════════════════════════════════════════════════
//  Reportes por categoría / dependiente / fuente
// ═════════════════════════════════════════════════════════════
describe("RF-11 · Distribuciones por categoría, dependiente y fuente", () => {
  const casos = [
    ["gastos por categoría", "/gastos/categorias", [{ id_categoria: 1, categoria: "Hogar", total: "500000" }]],
  ];

  describe.each(casos)("GET %s", (_n, ruta, filas) => {
    it("devuelve el rango consultado y los datos agregados", async () => {
      pool.query.mockResolvedValue({ rows: filas });
      const res = await request(app).get(`${BASE}${ruta}?${RANGO}`).set(auth());

      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        ok: true,
        periodo: { fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30" },
        datos: filas,
      });
    });

  });

  it("los gastos sin categoría se agrupan como 'Sin categoría' (id 0)", async () => {
    pool.query.mockResolvedValue({ rows: [] });
    await request(app).get(`${BASE}/gastos/categorias?${RANGO}`).set(auth());
    expect(pool.query.mock.calls[0][0]).toMatch(/COALESCE\(c\.nombre, 'Sin categoría'\)/);
    expect(pool.query.mock.calls[0][0]).toMatch(/COALESCE\(c\.id_categoria, 0\)/);
  });

});

// ═════════════════════════════════════════════════════════════
//  Fondo de emergencia
// ═════════════════════════════════════════════════════════════
describe("RF-11 · Fondo de emergencia del rango (GET /api/reportes/fondo-emergencia)", () => {
  it("usuario sin fondo → 404 (el informe completo lo tolera, ver RF-11.5)", async () => {
    pool.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get(`${BASE}/fondo-emergencia?${RANGO}`).set(auth());
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "El usuario no tiene fondo de emergencia" });
  });

});

// ═════════════════════════════════════════════════════════════
//  Estado de ahorros y deudas (sin rango)
// ═════════════════════════════════════════════════════════════
describe("RF-11 · Estado de ahorros (GET /api/reportes/ahorros/estado)", () => {
  it("calcula el cumplimiento por meta y el consolidado", async () => {
    pool.query.mockResolvedValue({
      rows: [
        { id_ahorros: 1, meta: "1000000", monto_acumulado: "250000", total_abonado: "250000", fecha_registro: "2026-10-01", fecha_meta: "2027-01-01", descripcion: "Viaje" },
        { id_ahorros: 2, meta: "500000", monto_acumulado: "500000", total_abonado: "500000", fecha_registro: "2026-09-01", fecha_meta: null, descripcion: null },
      ],
    });

    const res = await request(app).get(`${BASE}/ahorros/estado`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body.datos[0]).toMatchObject({ id_ahorro: 1, meta: 1000000, monto_acumulado: 250000, porcentaje_cumplimiento: 25 });
    expect(res.body.datos[1]).toMatchObject({ id_ahorro: 2, porcentaje_cumplimiento: 100 });
    expect(res.body.resumen).toEqual({
      cantidad_metas: 2, meta_total: 1500000, acumulado_total: 750000, porcentaje_cumplimiento: 50,
    });
    expect(pool.query.mock.calls[0][1]).toEqual([USER_ID]);
  });

});

// ═════════════════════════════════════════════════════════════
//  Ejecución del presupuesto (filtro por período de presupuesto, RF-11.1)
// ═════════════════════════════════════════════════════════════
describe("RF-11.1 · Presupuesto de un período (GET /api/reportes/presupuesto/:id_periodo)", () => {
  const periodoBD = {
    id_periodo: 5, id_presupuesto: 3, fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30", estado: "abierto",
    ingreso_estimado: "3000000", saldo_anterior: "200000",
    monto_gastos: "1200000", monto_deudas: "600000", monto_imprevistos: "450000", monto_ahorros: "300000", monto_emergencia: "450000",
    presupuesto: "Mensual", presupuesto_descripcion: "Plan",
    porcentaje_gastos: "40", porcentaje_deudas: "20", porcentaje_imprevistos: "15", porcentaje_ahorros: "10", porcentaje_emergencia: "15",
  };
  // Orden: período, ingresos, gastos, imprevistos, ahorros, deudas, emergencia
  const simular = (t = {}) =>
    pool.query
      .mockResolvedValueOnce({ rows: [periodoBD] })
      .mockResolvedValueOnce({ rows: [{ total: t.ing ?? 0 }] })
      .mockResolvedValueOnce({ rows: [{ total: t.gas ?? 0 }] })
      .mockResolvedValueOnce({ rows: [{ total: t.imp ?? 0 }] })
      .mockResolvedValueOnce({ rows: [{ total: t.aho ?? 0 }] })
      .mockResolvedValueOnce({ rows: [{ total: t.deu ?? 0 }] })
      .mockResolvedValueOnce({ rows: [{ total: t.eme ?? 0 }] });

  it("compara lo planeado con lo ejecutado por módulo usando las fechas del período", async () => {
    simular({ ing: 2800000, gas: 600000, imp: 45000, aho: 150000, deu: 300000, eme: 225000 });

    const res = await request(app).get(`${BASE}/presupuesto/5`).set(auth());

    expect(res.status).toBe(200);
    expect(res.body.periodo).toEqual({ id_periodo: 5, id_presupuesto: 3, fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30", estado: "abierto" });
    expect(res.body.presupuesto).toEqual({
      nombre: "Mensual", descripcion: "Plan",
      porcentajes: { gastos: 40, deudas: 20, imprevistos: 15, ahorros: 10, emergencia: 15 },
    });
    expect(res.body.ingresos).toEqual({ estimado: 3000000, real: 2800000 });
    expect(res.body.categorias.gastos).toEqual({ planeado: 1200000, ejecutado: 600000, diferencia: 600000, porcentaje_usado: 50 });
    expect(res.body.categorias.imprevistos).toEqual({ planeado: 450000, ejecutado: 45000, diferencia: 405000, porcentaje_usado: 10 });
    expect(res.body.resumen).toEqual({
      total_planeado: 3000000, total_ejecutado: 1320000, diferencia: 1680000, porcentaje_ejecucion: 44,
    });
    // saldo = anterior + ingreso real − ejecutado total = 200.000 + 2.800.000 − 1.320.000
    expect(res.body.saldo).toEqual({ anterior: 200000, disponible: 1680000 });
    // Las sumas usan el rango del período y el usuario
    expect(pool.query.mock.calls[1][1]).toEqual([USER_ID, "2026-11-01", "2026-11-30"]);
  });

  it("período inexistente o de otro usuario → 404", async () => {
    pool.query.mockResolvedValue({ rows: [] });
    const res = await request(app).get(`${BASE}/presupuesto/5`).set(auth());
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, mensaje: "El periodo de presupuesto no existe" });
  });

  it.each(["abc", ])("id_periodo inválido (%s) → 400 sin consultar la BD", async (id) => {
    const res = await request(app).get(`${BASE}/presupuesto/${id}`).set(auth());
    expect(res.status).toBe(400);
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  Evolución temporal
// ═════════════════════════════════════════════════════════════
describe("RF-11 · Evolución temporal (GET /api/reportes/evolucion)", () => {
  it("un rango mayor a 1830 días → 400 (protege la BD) y no consulta", async () => {
    const res = await request(app).get(`${BASE}/evolucion?fecha_inicio=2000-01-01&fecha_fin=2026-11-30`).set(auth());
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ ok: false, mensaje: "El rango de la evolución no puede superar 1830 días" });
    expect(pool.query).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
//  RF-11.4 · Generar el informe no modifica los datos originales
// ═════════════════════════════════════════════════════════════
describe("RF-11.4 · Los reportes son de solo lectura", () => {
  const todos = [
    ...CON_RANGO.map(([n, r]) => [n, `${r}?${RANGO}`]),
    ...ESTADOS.map(([n, r]) => [n, r]),
    ["presupuesto de un período", "/presupuesto/5"],
  ];

  it("los reportes solo se exponen por GET (POST/PUT/DELETE → 404)", async () => {
    for (const metodo of ["post", "put", "delete", "patch"]) {
      const res = await request(app)[metodo](`${BASE}/resumen?${RANGO}`).set(auth());
      expect(res.status).toBe(404);
    }
    expect(pool.query).not.toHaveBeenCalled();
  });
});
