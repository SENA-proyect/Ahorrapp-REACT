/**
 * RF-07 · Gestionar deudas (frontend web)
 * Archivos bajo prueba:
 *   Frontend/src/pages/ModuloDeudas.jsx              → deudas, cuotas, pagos, edición y eliminación
 *   Frontend/src/components/Modalnuevomovimiento.jsx → formulario "Registrar Deuda" (subtipo Deuda)
 *   Frontend/src/services/api.js                     → abonarDeuda (PATCH /api/movimientos/deudas/:id/abonar)
 * Endpoints (fetch simulado): GET/POST /api/movimientos(/deudas) · PUT/DELETE /api/movimientos/deudas/:id
 *                             PATCH /api/movimientos/deudas/:id/abonar
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { instalarFetch } from "../helpers/fetchMock";

const { mostrarToast, revisarAhora } = vi.hoisted(() => ({ mostrarToast: vi.fn(), revisarAhora: vi.fn() }));
vi.mock("../../../Frontend/src/components/HeaderModulos", () => ({ default: () => null }));
vi.mock("../../../Frontend/src/context/ToastContext", () => ({ useToast: () => ({ mostrarToast }) }));
vi.mock("../../../Frontend/src/context/NotificacionesContext", () => ({ useNotificaciones: () => ({ revisarAhora }) }));

import ModuloDeudas from "../../../Frontend/src/pages/ModuloDeudas";

const DEUDAS = [
  { id: 1, monto: "1200000", fuente: "Banco Andino", descripcion: "Libre inversión", estado: "pendiente", cuotas_total: 12, cuotas_pagadas: 3, fecha_inicio: "2026-01-01T00:00:00.000Z", fecha_fin: "2030-12-31T00:00:00.000Z", id_categoria: 3, categoria: "Cat" },
  { id: 2, monto: "400000", fuente: "Amigo", descripcion: null, estado: "pendiente", cuotas_total: null, cuotas_pagadas: 0, fecha_inicio: null, fecha_fin: "2020-01-01T00:00:00.000Z", id_categoria: null, categoria: null },
  { id: 3, monto: "300000", fuente: "Tienda", descripcion: null, estado: "pagada", cuotas_total: 3, cuotas_pagadas: 3, fecha_inicio: null, fecha_fin: null, id_categoria: null, categoria: null },
];
const L = "/movimientos/deudas";
let api;

const montar = (deudas = DEUDAS, extra = []) => {
  api = instalarFetch([
    ["GET", L, () => ({ body: deudas })],
    ["GET", "/categorias", () => ({ body: { categorias: [{ id: 3, nombre: "Cat", activa: 1 }] } })],
    ["GET", "/dependientes", () => ({ body: [] })],
    ...extra,
  ]);
  return render(<MemoryRouter><ModuloDeudas /></MemoryRouter>);
};
const campo = (n) => document.querySelector(`[name="${n}"]`);
const escribir = (n, v) => fireEvent.change(campo(n), { target: { value: v } });
const inputCuotas = () => document.querySelector('input[placeholder="1"]');
const esc = (t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem("token", "tok-123");
  localStorage.setItem("usuario", JSON.stringify({ nombre: "Laura" }));
});

// ═════════════════════════════════════════════════════════════
describe("RF-07 · Registrar deuda (formulario del modal)", () => {
  const abrir = async (extra) => {
    montar(DEUDAS, extra);
    await screen.findAllByText("Banco Andino");
    await userEvent.click(screen.getByRole("button", { name: /Nueva Deuda/ }));
    await screen.findByText(/Registrar Deuda/, { selector: "h4" });
  };
  const registrar = () => userEvent.click(screen.getByRole("button", { name: "Registrar Deuda" }));

  it("RF-07.2 · monto vacío → 'El monto es obligatorio'", async () => {
    await abrir();
    escribir("fuente", "Banco");
    await registrar();
    expect(screen.getByText("El monto es obligatorio")).toBeInTheDocument();
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

  it.each([
    ["RF-07.1 fuente vacía", { monto: "1000", fuente: "  " }, "La fuente de la deuda es obligatoria"],
    ["RF-07.7 fecha de fin anterior a la de inicio", { monto: "1000", fuente: "Banco", fecha_inicio: "2026-11-10", fecha_fin: "2026-11-09" }, "La fecha de fin no puede ser anterior a la de inicio"],
  ])("%s → error y no envía", async (_n, valores, mensaje) => {
    await abrir();
    Object.entries(valores).forEach(([n, v]) => escribir(n, v));
    await registrar();
    expect(screen.getByText(esc(mensaje))).toBeInTheDocument();
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-07 · Pagar cuotas (modal 'Abonar cuota')", () => {
  const abrirPago = async (indice = 0, extra) => {
    montar(DEUDAS, extra);
    await screen.findAllByText("Banco Andino");
    await userEvent.click(screen.getAllByRole("button", { name: "Abonar" })[indice]);
    await screen.findByText(/Abonar cuota/);
  };
  const confirmar = () => userEvent.click(screen.getByRole("button", { name: "Confirmar pago" }));

  it.each([
    ["RF-07.4 más cuotas de las pendientes (10 > 9)", "10", "Quedan 9 cuota(s) por pagar."],
  ])("%s → error y no llama al servidor", async (_n, valor, mensaje) => {
    await abrirPago();
    fireEvent.change(inputCuotas(), { target: { value: valor } });
    await confirmar();
    expect(screen.getByText(esc(mensaje))).toBeInTheDocument();
    expect(api.llamadas("PATCH", "/abonar")).toHaveLength(0);
  });

  it("OBSERVACIÓN · si el backend rechaza el pago (HTTP 4xx), la web muestra un mensaje genérico", async () => {
    // api.js lanza una excepción en respuestas no-OK; la pantalla la trata como fallo de conexión.
    await abrirPago(0, [["PATCH", `${L}/1/abonar`, () => ({ status: 409, body: { ok: false, mensaje: "Esta deuda ya está pagada" } })]]);
    await confirmar();
    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
    expect(mostrarToast).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-07 · Eliminar deuda (RF-07.10: confirmación previa)", () => {
  it("Cancelar no elimina nada", async () => {
    montar();
    await screen.findAllByText("Banco Andino");
    await userEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByText(/¿Eliminar deuda\?/)).not.toBeInTheDocument();
    expect(api.llamadas("DELETE", L)).toHaveLength(0);
  });
});
