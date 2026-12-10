/**
 * RF-26 · Gestionar presupuestos y períodos presupuestales (frontend web)
 * Archivos bajo prueba:
 *   Frontend/src/pages/ModulosPresupuestos.jsx → perfiles (crear/editar/activar/eliminar) y período (abrir/ajustar/cerrar)
 *   Frontend/src/services/api.js               → getPerfilesPrespuesto, crearPerfil, editarPerfil, eliminarPerfil,
 *                                                activarPerfil, getPeriodoActivo, abrirPeriodo, cerrarPeriodo, ajustarIngresoPeriodo
 * Endpoints (fetch simulado):
 *   GET/POST /api/presupuestos · PUT/DELETE /api/presupuestos/:id · PUT /api/presupuestos/:id/activar
 *   GET /api/presupuestos/periodos/activo · POST /periodos/abrir · PUT /periodos/cerrar · PATCH /periodos/ajustar-ingreso
 * Nota: la página muestra errores de activar/eliminar/cambiar perfil con window.alert (se espía en las pruebas).
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { instalarFetch } from "../helpers/fetchMock";

vi.mock("../../../Frontend/src/components/HeaderModulos", () => ({ default: () => null }));

import ModulosPresupuestos from "../../../Frontend/src/pages/ModulosPresupuestos";

const P = "/presupuestos";
const PERFIL_ACTIVO = { ID_presupuesto: 1, Nombre: "Mensual", Descripcion: "Plan base", Activo: true, Dia_corte: 15, Porcentaje_gastos: 40, Porcentaje_deudas: 20, Porcentaje_imprevistos: 15, Porcentaje_ahorros: 10, Porcentaje_emergencia: 15 };
const PERFIL_OTRO = { ID_presupuesto: 2, Nombre: "Austero", Descripcion: null, Activo: false, Dia_corte: 1, Porcentaje_gastos: 30, Porcentaje_deudas: 30, Porcentaje_imprevistos: 10, Porcentaje_ahorros: 20, Porcentaje_emergencia: 10 };
const PERIODO = {
  ID_periodo: 50, perfil_nombre: "Mensual", Fecha_inicio: "2026-11-01", Fecha_fin: "2026-11-30", Estado: "abierto",
  Ingreso_estimado: 3000000, Ingreso_real: 2800000, Saldo_anterior: 200000,
  Monto_gastos: 1200000, Monto_deudas: 600000, Monto_imprevistos: 450000, Monto_ahorros: 300000, Monto_emergencia: 450000,
  ejecucion: { gastos: { presupuestado: 1200000, ejecutado: 900000, disponible: 300000 }, deudas: { presupuestado: 600000, ejecutado: 0, disponible: 600000 }, imprevistos: { presupuestado: 450000, ejecutado: 0, disponible: 450000 }, ahorros: { presupuestado: 300000, ejecutado: 0, disponible: 300000 } },
};
let api;

/** periodo = null simula "sin período abierto" */
const montar = ({ perfiles = [PERFIL_ACTIVO, PERFIL_OTRO], periodo = PERIODO, extra = [] } = {}) => {
  api = instalarFetch([
    ["GET", P, () => ({ body: { ok: true, data: perfiles } })],
    ["GET", `${P}/periodos/activo`, () => ({ body: { ok: true, data: periodo } })],
    ...extra,
  ]);
  return render(<MemoryRouter><ModulosPresupuestos /></MemoryRouter>);
};
const campo = (n) => document.querySelector(`input[type="number"][name="${n}"]`);
const campoTexto = (n) => document.querySelector(`input[type="text"][name="${n}"]`);
const cambiar = (el, v) => fireEvent.change(el, { target: { value: v } });
const click = (nombre) => userEvent.click(screen.getByRole("button", { name: nombre }));

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem("token", "tok-123");
  localStorage.setItem("usuario", JSON.stringify({ nombre: "Laura" }));
  vi.spyOn(window, "alert").mockImplementation(() => {});
});

// ═════════════════════════════════════════════════════════════
describe("RF-26 · Crear perfil", () => {
  const abrirCrear = async (extra) => {
    montar({ extra });
    await screen.findByText("Austero");
    await click(/Nuevo perfil/);
    await screen.findByText(/Nuevo perfil de presupuesto/, { selector: "h4" });
  };
  const guardar = () => click("Guardar perfil");

  it("RF-26.1 · si los porcentajes no suman 100, muestra el aviso y deshabilita 'Guardar perfil'", async () => {
    await abrirCrear();
    cambiar(campo("gastos"), "50");
    expect(screen.getByText(/110\.0% — debe ser 100%/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Guardar perfil" })).toBeDisabled();
  });

  it("RF-26.4 · el día de corte se limita a 1–31 mientras se escribe", async () => {
    await abrirCrear();
    cambiar(campo("dia_corte"), "45");
    expect(campo("dia_corte")).toHaveValue(31);
    cambiar(campo("dia_corte"), "0");
    expect(campo("dia_corte")).toHaveValue(1);
  });

  it("el nombre es obligatorio → 'El nombre del perfil es obligatorio' y no envía", async () => {
    await abrirCrear();
    await guardar();
    expect(screen.getByText("El nombre del perfil es obligatorio")).toBeInTheDocument();
    expect(api.llamadas("POST", P)).toHaveLength(0);
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-26 · Activar perfil", () => {
  it("con un período abierto pide confirmar 'cerrar período y cambiar' antes de activar", async () => {
    montar({ extra: [["PUT", `${P}/2/activar`, () => ({ body: { ok: true } })], ["PUT", `${P}/periodos/cerrar`, () => ({ body: { ok: true } })]] });
    await screen.findByText("Austero");
    await userEvent.click(screen.getByRole("button", { name: "Activar" }));

    expect(await screen.findByText(/¿Cambiar de perfil\?/)).toBeInTheDocument();
    expect(api.llamadas("PUT", `${P}/2/activar`)).toHaveLength(0); // aún no cambia

    await click("Cerrar período y cambiar");
    await waitFor(() => expect(api.llamadas("PUT", `${P}/periodos/cerrar`)).toHaveLength(1));
    await waitFor(() => expect(api.llamadas("PUT", `${P}/2/activar`)).toHaveLength(1));
    // Orden: primero se cierra el período y luego se activa el perfil
    const ordenes = api.registro.filter((r) => r.metodo === "PUT").map((r) => r.url);
    expect(ordenes.findIndex((u) => u.includes("/cerrar"))).toBeLessThan(ordenes.findIndex((u) => u.includes("/activar")));
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-26 · Abrir período", () => {
  const abrirModal = async (extra) => {
    montar({ periodo: null, extra });
    await screen.findByText("Sin período activo");
    await userEvent.click(screen.getAllByRole("button", { name: "Abrir período" })[0]);
    await screen.findByText(/Abrir nuevo período/, { selector: "h4" });
  };
  const ingreso = () => document.querySelector('input[placeholder="Ej: 3000000"]');
  const confirmar = () => userEvent.click(screen.getAllByRole("button", { name: "Abrir período" }).pop());

  it.each([
    ["vacío", "", "El ingreso estimado es obligatorio"],
    ["negativo", "-1", "El ingreso estimado no puede ser negativo"],
  ])("ingreso estimado %s → error y no llama al servidor", async (_n, valor, mensaje) => {
    await abrirModal();
    cambiar(ingreso(), valor);
    await confirmar();
    expect(screen.getByText(new RegExp(mensaje))).toBeInTheDocument();
    expect(api.llamadas("POST", `${P}/periodos/abrir`)).toHaveLength(0);
  });

  it("OBSERVACIÓN · si el backend responde 409 (ya hay período abierto), la web muestra un mensaje genérico", async () => {
    await abrirModal([["POST", `${P}/periodos/abrir`, () => ({ status: 409, body: { ok: false, mensaje: "Ya tienes un período abierto." } })]]);
    cambiar(ingreso(), "1000");
    await confirmar();
    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
  });
});

