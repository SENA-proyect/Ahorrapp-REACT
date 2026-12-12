/**
 * RF-04 · Gestionar ahorros (frontend web)
 * Archivos bajo prueba:
 *   Frontend/src/pages/ModuloAhorros.jsx             → metas, progreso, abonos, edición y eliminación
 *   Frontend/src/components/Modalnuevomovimiento.jsx → formulario "Registrar Ahorro" (subtipo Ahorro)
 *   Frontend/src/services/api.js                     → abonarAhorro (PATCH /api/movimientos/ahorros/:id/abonar)
 * Endpoints (fetch simulado): GET/POST /api/movimientos(/ahorros) · PUT/DELETE /api/movimientos/ahorros/:id
 *                             PATCH /api/movimientos/ahorros/:id/abonar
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

import ModuloAhorros from "../../../Frontend/src/pages/ModuloAhorros";

const AHORROS = [
  { id: 1, monto: "1000000", monto_acumulado: "400000", meta: "Vacaciones", descripcion: "Viaje", fecha: "2026-10-01T00:00:00.000Z", fecha_meta: "2027-06-30T00:00:00.000Z", id_categoria: 3, categoria: "Cat" },
  { id: 2, monto: "500000", monto_acumulado: "500000", meta: "Celular nuevo", descripcion: null, fecha: "2026-09-01T00:00:00.000Z", fecha_meta: null, id_categoria: null, categoria: null },
];
const L = "/movimientos/ahorros";
let api;

const montar = (ahorros = AHORROS, extra = []) => {
  api = instalarFetch([
    ["GET", L, () => ({ body: ahorros })],
    ["GET", "/categorias", () => ({ body: { categorias: [{ id: 3, nombre: "Cat", activa: 1 }] } })],
    ["GET", "/dependientes", () => ({ body: [] })],
    ...extra,
  ]);
  return render(<MemoryRouter><ModuloAhorros /></MemoryRouter>);
};
const campo = (n) => document.querySelector(`[name="${n}"]`);
const escribir = (n, v) => fireEvent.change(campo(n), { target: { value: v } });
const inputAbono = () => document.querySelector('input[placeholder="0.00"]');
const esc = (t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem("token", "tok-123");
  localStorage.setItem("usuario", JSON.stringify({ nombre: "Laura" }));
});

// ═════════════════════════════════════════════════════════════
describe("RF-04 · Crear meta (formulario del modal)", () => {
  const abrir = async (extra) => {
    montar(AHORROS, extra);
    await screen.findAllByText("Vacaciones");
    await userEvent.click(screen.getByRole("button", { name: /Nuevo Ahorro/ }));
    await screen.findByText(/Registrar Ahorro/, { selector: "h4" });
  };
  const registrar = () => userEvent.click(screen.getByRole("button", { name: "Registrar Ahorro" }));

  it("RF-04.1 · monto objetivo vacío → 'El monto es obligatorio'", async () => {
    await abrir();
    escribir("meta", "Moto");
    await registrar();
    expect(screen.getByText("El monto es obligatorio")).toBeInTheDocument();
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

  it.each([
    ["nombre de meta vacío", { monto: "1000", meta: "   " }, "El nombre de la meta es obligatorio"],
    ["RF-04.5 fecha meta anterior a la de registro", { monto: "1000", meta: "Moto", fecha_registro: "2999-03-10", fecha_meta: "2999-03-01" }, "La fecha meta no puede ser anterior a la de registro"],
  ])("%s → error y no envía", async (_n, valores, mensaje) => {
    await abrir();
    Object.entries(valores).forEach(([n, v]) => escribir(n, v));
    await registrar();
    expect(screen.getByText(esc(mensaje))).toBeInTheDocument();
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-04 · Registrar abono (modal 'Abonar al ahorro')", () => {
  const abrirAbono = async (extra) => {
    montar(AHORROS, extra);
    await screen.findAllByText("Vacaciones");
    await userEvent.click(screen.getAllByRole("button", { name: "Abonar" })[0]);
    await screen.findByText(/Abonar al ahorro/);
  };
  const confirmar = () => userEvent.click(screen.getByRole("button", { name: "Confirmar abono" }));

  it.each([
    ["RF-04.2 negativo", "-50", "El monto del abono debe ser mayor a 0"],
    ["RF-04.3 mayor al cupo disponible", "600001", "El abono no puede superar el cupo disponible ($600.000)"],
  ])("%s → error y no llama al servidor", async (_n, valor, mensaje) => {
    await abrirAbono();
    fireEvent.change(inputAbono(), { target: { value: valor } });
    await confirmar();
    expect(screen.getByText(esc(mensaje))).toBeInTheDocument();
    expect(api.llamadas("PATCH", "/abonar")).toHaveLength(0);
  });

  it("OBSERVACIÓN · si el backend rechaza el abono (HTTP 400), la web muestra un mensaje genérico", async () => {
    // api.js lanza una excepción en respuestas no-OK y la pantalla la captura como error de conexión:
    // el motivo del backend ("La meta de ahorro ya fue alcanzada", etc.) no llega al usuario.
    await abrirAbono([["PATCH", `${L}/1/abonar`, () => ({ status: 400, body: { ok: false, mensaje: "La meta de ahorro ya fue alcanzada" } })]]);
    fireEvent.change(inputAbono(), { target: { value: "100" } });
    await confirmar();
    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
    expect(mostrarToast).not.toHaveBeenCalled();
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-04 · Eliminar meta (confirmación)", () => {
  it("Cancelar no elimina nada", async () => {
    montar();
    await screen.findAllByText("Vacaciones");
    await userEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByText(/¿Eliminar ahorro\?/)).not.toBeInTheDocument();
    expect(api.llamadas("DELETE", L)).toHaveLength(0);
  });
});
