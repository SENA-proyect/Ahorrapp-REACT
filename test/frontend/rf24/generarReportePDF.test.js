/**
 * RF-24 · Exportación nativa de reportes financieros (PDF) — frontend web
 * Archivo bajo prueba: Frontend/src/utils/generarreportepdf.js → generarReportePDF(informe)
 * El PDF se genera en el propio cliente (RF-24.1) con jsPDF. Aquí jsPDF se reemplaza por un
 * doble que registra cada texto escrito, cada página añadida y el nombre del archivo guardado,
 * lo que permite verificar el CONTENIDO del informe sin generar un binario.
 * Cobertura relacionada: test/frontend/rf11 (consulta del informe), test/backend/rf24 (datos del backend).
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

// Doble de jsPDF: todo método de dibujo es un "no-op" encadenable; se registran text/addPage/save
const { docs } = vi.hoisted(() => ({ docs: [] }));
vi.mock("jspdf", () => {
  class FakeJsPDF {
    constructor(opciones) {
      this.opciones = opciones;
      this.textos = [];
      this.paginas = 1;
      this.archivo = null;
      docs.push(this);
      return new Proxy(this, {
        get: (obj, prop) => {
          if (prop in obj) return obj[prop];
          return () => obj; // setFont, setFontSize, rect, line... (encadenables)
        },
      });
    }
    text(t) { this.textos.push(...[].concat(t).map(String)); return this; }
    addPage() { this.paginas += 1; return this; }
    save(nombre) { this.archivo = nombre; }
    getTextWidth(t) { return String(t).length * 2; }
    splitTextToSize(t) { return [String(t)]; }
  }
  return { default: FakeJsPDF, jsPDF: FakeJsPDF };
});

import { generarReportePDF } from "../../../Frontend/src/utils/generarreportepdf";

const ultimo = () => docs[docs.length - 1];
const contenido = () => ultimo().textos.join("\n");

const informeCompleto = () => ({
  periodo: { fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30", id_periodo: 5 },
  resumen: {
    ok: true,
    resumen: { ingresos: 3000000, gastos: 900000, imprevistos: 200000, ahorros: 300000, pagos_deudas: 400000, fondo_emergencia: { aportes: 150000, retiros: 50000, neto: 100000 }, balance: 1100000 },
    deudas: { monto_pagado: 400000, cuotas_pagadas: 4 },
  },
  gastosCategoria: { ok: true, datos: [{ id_categoria: 1, categoria: "Hogar", total: "500000" }, { id_categoria: 2, categoria: "Transporte", total: "400000" }] },
  gastosDependiente: { ok: true, datos: [{ dependiente: "Ana", total: "120000" }] },
  ingresosCategoria: { ok: true, datos: [{ categoria: "Salario", total: "3000000" }] },
  ingresosFuente: { ok: true, datos: [{ fuente: "Empresa SA", total: "3000000" }] },
  ahorros: { ok: true, total_ahorrado: 300000, datos: [{ monto: "300000", meta: "Vacaciones", fecha_registro: "2026-11-10" }] },
  deudas: { ok: true, resumen: { total_pagado: 400000, cuotas_pagadas: 4 }, datos: [{ monto: "100000", cuotas: 1, fuente: "Banco Andino", fecha_registro: "2026-11-05" }] },
  imprevistosCategoria: { ok: true, datos: [{ categoria: "Hogar", total: "200000" }] },
  fondoEmergencia: { ok: true, resumen: { aportes: 150000, retiros: 50000, movimiento_neto: 100000, meta: 5000000 } },
  evolucion: { ok: true, datos: [{ fecha: "2026-11-01", ingresos: 3000000, gastos: 0, imprevistos: 0, ahorros: 0, pagos_deudas: 0, aportes_emergencia: 0, retiros_emergencia: 0, balance: 3000000, balance_acumulado: 3000000 }] },
  estadoAhorros: { ok: true, resumen: { cantidad_metas: 1, meta_total: 1000000, acumulado_total: 300000, porcentaje_cumplimiento: 30 }, datos: [{ id_ahorro: 1, meta_nombre: "Vacaciones", meta: 1000000, monto_acumulado: 300000, porcentaje_cumplimiento: 30 }] },
  estadoDeudas: { ok: true, resumen: { cantidad_deudas: 1, monto_total: 1200000, monto_pagado: 400000, monto_pendiente: 800000, porcentaje_pagado: 33.33 }, datos: [{ id_deuda: 1, fuente: "Banco Andino", monto_total: 1200000, monto_pagado: 400000, monto_pendiente: 800000, cuotas_total: 12, cuotas_pagadas: 4, estado: "pendiente" }] },
  estadoFondoEmergencia: { ok: true, data: { meta: 5000000, saldo_actual: 1250000, porcentaje_meta: 25 } },
  presupuesto: {
    ok: true,
    periodo: { id_periodo: 5, fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30", estado: "abierto" },
    presupuesto: { nombre: "Mensual", descripcion: null, porcentajes: { gastos: 40, deudas: 20, imprevistos: 15, ahorros: 10, emergencia: 15 } },
    ingresos: { estimado: 3000000, real: 2800000 },
    saldo: { anterior: 200000, disponible: 1680000 },
    categorias: {
      gastos: { planeado: 1200000, ejecutado: 600000, diferencia: 600000, porcentaje_usado: 50 },
      deudas: { planeado: 600000, ejecutado: 300000, diferencia: 300000, porcentaje_usado: 50 },
      imprevistos: { planeado: 450000, ejecutado: 45000, diferencia: 405000, porcentaje_usado: 10 },
      ahorros: { planeado: 300000, ejecutado: 150000, diferencia: 150000, porcentaje_usado: 50 },
      emergencia: { planeado: 450000, ejecutado: 225000, diferencia: 225000, porcentaje_usado: 50 },
    },
    resumen: { total_planeado: 3000000, total_ejecutado: 1320000, diferencia: 1680000, porcentaje_ejecucion: 44 },
  },
});

beforeEach(() => {
  docs.length = 0;
  vi.useRealTimers();
});

// ═════════════════════════════════════════════════════════════
describe("RF-24 · Generación del documento", () => {
  it("sin información → lanza 'No existe información para generar el informe.' y no crea documento", async () => {
    await expect(generarReportePDF(null)).rejects.toThrow("No existe información para generar el informe.");
    await expect(generarReportePDF(undefined)).rejects.toThrow("No existe información para generar el informe.");
    expect(docs).toHaveLength(0);
  });
});

// ═════════════════════════════════════════════════════════════
describe("RF-24 · Informes parciales o sin datos (no se interrumpe la generación)", () => {
  it("OBSERVACIÓN · al omitir el presupuesto igual se añade su página: queda una página en blanco (solo pie)", async () => {
    const informe = informeCompleto();
    informe.presupuesto = null;
    await generarReportePDF(informe);
    expect(ultimo().paginas).toBe(9); // 9 páginas aunque solo hay 8 secciones con contenido
    expect(ultimo().textos.filter((t) => t.includes("Página 8"))).toHaveLength(1);
  });

  it("RF-24.6 · sin fondo de emergencia (secciones en null) genera el PDF igualmente", async () => {
    const informe = informeCompleto();
    informe.fondoEmergencia = null;
    informe.estadoFondoEmergencia = null;
    await expect(generarReportePDF(informe)).resolves.toBe(true);
    expect(contenido()).toContain("1. Resumen financiero");
  });

  it.each([
    "fondoEmergencia",
    "presupuesto",
  ])("la sección «%s» en null no rompe la generación", async (clave) => {
    const informe = informeCompleto();
    informe[clave] = null;
    await expect(generarReportePDF(informe)).resolves.toBe(true);
    expect(ultimo().archivo).toMatch(/^AhorrApp_Informe_Financiero_\d{4}-\d{2}-\d{2}\.pdf$/);
  });

  it("todas las secciones en null: se genera igualmente la portada", async () => {
    const informe = { periodo: { fecha_inicio: "2026-11-01", fecha_fin: "2026-11-30" } };
    await expect(generarReportePDF(informe)).resolves.toBe(true);
    expect(contenido()).toContain("Informe financiero");
    expect(contenido()).toContain("Período: 2026-11-01 — 2026-11-30");
  });

});

