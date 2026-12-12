/**
 * RF-06 · Gestionar fondo de emergencia (frontend web)
 * Archivos bajo prueba:
 *   Frontend/src/pages/Modulofondoemergencia.jsx → saldo, meta, aportes, retiros e historial
 *   Frontend/src/services/api.js                 → getFondoEmergencia, crearFondoEmergencia,
 *     actualizarMetaFondoEmergencia, registrarAporteFondo, registrarRetiroFondo, getMovimientosFondoEmergencia
 *   Frontend/src/utils/validaciones.js           → validarMonto, validarLongitud
 * Endpoints (fetch simulado):
 *   GET/POST /api/fondo-emergencia · PUT /api/fondo-emergencia/meta
 *   POST /api/fondo-emergencia/aporte · POST /api/fondo-emergencia/retiro
 *   GET /api/fondo-emergencia/movimientos
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { instalarFetch } from "../helpers/fetchMock";

const { mostrarToast } = vi.hoisted(() => ({ mostrarToast: vi.fn() }));
vi.mock("../../../Frontend/src/components/HeaderModulos", () => ({ default: () => null }));
vi.mock("../../../Frontend/src/context/ToastContext", () => ({ useToast: () => ({ mostrarToast }) }));

import ModuloFondoEmergencia from "../../../Frontend/src/pages/Modulofondoemergencia";

const F = "/fondo-emergencia";
const FONDO = { id_fondo: 11, meta: "5000000", saldo_actual: "1250000", fecha_creacion: "2026-01-10T00:00:00.000Z" };
const MOVS = [
  { id_movimiento_fondo: 2, tipo: "retiro", monto: "50000", fecha_registro: "2026-11-10T00:00:00.000Z", descripcion: "Urgencia médica" },
  { id_movimiento_fondo: 1, tipo: "aporte", monto: "200000", fecha_registro: "2026-11-05T00:00:00.000Z", descripcion: "Prima" },
];
let api;

/** fondo = null simula "el usuario aún no tiene fondo" (el backend responde 404) */
const montar = ({ fondo = FONDO, movs = MOVS, extra = [] } = {}) => {
  api = instalarFetch([
    ["GET", F, () => (fondo ? { body: { ok: true, datos: fondo } } : { status: 404, body: { ok: false, mensaje: "sin fondo" } })],
    ["GET", `${F}/movimientos`, () => ({ body: { ok: true, datos: movs } })],
    ...extra,
  ]);
  return render(<MemoryRouter><ModuloFondoEmergencia /></MemoryRouter>);
};
const entrada = (placeholder) => document.querySelector(`input[placeholder="${placeholder}"]`);
const cambiar = (el, v) => fireEvent.change(el, { target: { value: v } });
const click = (nombre) => userEvent.click(screen.getByRole("button", { name: nombre }));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem("token", "tok-123");
});

// ═════════════════════════════════════════════════════════════
describe("RF-06 · Usuario sin fondo → crear fondo", () => {
  const abrirCrear = async (extra) => {
    montar({ fondo: null, movs: [], extra });
    await userEvent.click(await screen.findByRole("button", { name: "Crear fondo de emergencia" }));
    await screen.findByText(/Crear Fondo de Emergencia/, { selector: "h4" });
  };

  it("RF-06.2 · meta vacía → 'La meta es obligatorio' y no llama al servidor", async () => {
    await abrirCrear();
    await click("Crear");
    expect(screen.getByText("La meta es obligatorio")).toBeInTheDocument();
    expect(api.llamadas("POST", F)).toHaveLength(0);
  });

  it("RF-06.2 · meta negativa → error y no llama al servidor", async () => {
    await abrirCrear();
    cambiar(entrada("Ej: 3000000"), "-5");
    await click("Crear");
    expect(screen.getByText("La meta no puede ser negativo")).toBeInTheDocument();
    expect(api.llamadas("POST", F)).toHaveLength(0);
  });

  it("OBSERVACIÓN · si el backend responde 409 (ya existe), la web muestra un mensaje genérico", async () => {
    await abrirCrear([["POST", F, () => ({ status: 409, body: { ok: false, mensaje: "El usuario ya tiene un fondo de emergencia" } })]]);
    cambiar(entrada("Ej: 3000000"), "1000");
    await click("Crear");
    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-06 · Registrar aporte", () => {
  const abrirAporte = async (extra) => {
    montar({ extra });
    await screen.findByText("Saldo actual");
    await click("+ Aportar");
    await screen.findByText(/Registrar aporte/, { selector: "h4" });
  };

  it.each([["-100"]])("RF-06.3 · monto %s → 'El monto debe ser mayor a 0'", async (valor) => {
    await abrirAporte();
    cambiar(entrada("Ej: 100000"), valor);
    await click("Aportar");
    expect(screen.getByText("El monto debe ser mayor a 0")).toBeInTheDocument();
    expect(api.llamadas("POST", `${F}/aporte`)).toHaveLength(0);
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-06 · Registrar retiro", () => {
  const abrirRetiro = async (extra, opciones = {}) => {
    montar({ extra, ...opciones });
    await screen.findByText("Saldo actual");
    await click("− Retirar");
    await screen.findByText(/Registrar retiro/, { selector: "h4" });
  };

  it("RF-06.4 · retiro mayor al saldo → 'El retiro no puede ser mayor al saldo disponible' sin llamar al servidor", async () => {
    await abrirRetiro();
    cambiar(entrada("Ej: 50000"), "1250001");
    await click("Retirar");
    expect(screen.getByText("El retiro no puede ser mayor al saldo disponible")).toBeInTheDocument();
    expect(api.llamadas("POST", `${F}/retiro`)).toHaveLength(0);
  });

  it("con saldo 0 el botón 'Retirar' está deshabilitado", async () => {
    montar({ fondo: { ...FONDO, saldo_actual: "0" } });
    await screen.findByText("Saldo actual");
    expect(screen.getByRole("button", { name: "− Retirar" })).toBeDisabled();
  });
});
