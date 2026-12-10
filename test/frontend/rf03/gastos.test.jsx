/**
 * RF-03 · Gestionar gastos (frontend web)
 * Archivos bajo prueba:
 *   Frontend/src/pages/ModulosGastos.jsx        → listado, edición y eliminación de gastos
 *   Frontend/src/components/Modalnuevomovimiento.jsx → formulario "Registrar Gasto" (subtipo Gasto)
 *   Frontend/src/utils/validaciones.js          → validarMonto (mínimo 50), validarNoFutura
 * Endpoints consumidos (vía fetch simulado):
 *   GET  /api/movimientos/gastos · POST /api/movimientos
 *   PUT  /api/movimientos/gastos/:id · DELETE /api/movimientos/gastos/:id
 * Estrategia: Testing Library + fetch simulado; contextos (toast/notificaciones) y el
 * encabezado de navegación se reemplazan por dobles para aislar el módulo.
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

import ModulosGastos from "../../../Frontend/src/pages/ModulosGastos";
import ModalNuevoMovimiento from "../../../Frontend/src/components/Modalnuevomovimiento";

const GASTOS = [
  { id: 1, monto: "85000", descripcion: "Mercado semanal", fecha: "2026-11-05T00:00:00.000Z", id_categoria: 3, categoria: "Hogar", id_dependientes: 4, dependiente: "Ana" },
  { id: 2, monto: "50000", descripcion: "Transporte", fecha: "2026-11-06T00:00:00.000Z", id_categoria: null, categoria: null, id_dependientes: null },
];
const CATEGORIAS = [{ id: 3, nombre: "Hogar", activa: 1 }, { id: 9, nombre: "Archivada", activa: 0 }];
const DEPENDIENTES = [{ id_dependientes: 4, Nombre: "Ana" }];

let api;
const montar = (gastos = GASTOS, extra = []) => {
  api = instalarFetch([
    ["GET", "/movimientos/gastos", () => ({ body: gastos })],
    ["GET", "/categorias", () => ({ body: { categorias: CATEGORIAS } })],
    ["GET", "/dependientes", () => ({ body: DEPENDIENTES })],
    ...extra,
  ]);
  return render(<MemoryRouter><ModulosGastos /></MemoryRouter>);
};
const campo = (nombre) => document.querySelector(`[name="${nombre}"]`);
const escribir = (nombre, valor) => fireEvent.change(campo(nombre), { target: { value: valor } });

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  localStorage.setItem("token", "tok-123");
  localStorage.setItem("usuario", JSON.stringify({ nombre: "Laura" }));
});

// ═════════════════════════════════════════════════════════════
describe("RF-03 · Registrar gasto (formulario del modal)", () => {
  const abrirModal = async () => {
    montar();
    await screen.findAllByText("Mercado semanal");
    await userEvent.click(screen.getByRole("button", { name: /Agregar Gasto/ }));
    await screen.findByText(/Registrar Gasto/, { selector: "h4" });
  };
  const registrar = () => userEvent.click(screen.getByRole("button", { name: "Registrar Gasto" }));
  const hayError = (texto) => expect(screen.getByText(texto)).toBeInTheDocument();

  it("RF-03.2 · monto vacío → 'El monto es obligatorio' y no envía nada", async () => {
    await abrirModal();
    await registrar();
    hayError("El monto es obligatorio");
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

  it.each([
    ["RF-03.2 monto 49 (menor al mínimo)", "49", "El monto debe ser de al menos 50"],
  ])("%s → error y no envía", async (_n, valor, mensaje) => {
    await abrirModal();
    escribir("monto", valor);
    await registrar();
    expect(screen.getByText(new RegExp(mensaje.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))).toBeInTheDocument();
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

  it("una fecha futura → 'La fecha no puede ser futura'", async () => {
    await abrirModal();
    escribir("monto", "100");
    escribir("fecha_registro", "2999-01-01");
    await registrar();
    hayError("La fecha no puede ser futura");
    expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
  });

  it("registro exitoso: confirma con un aviso, revisa alertas, cierra el modal y recarga el listado", async () => {
    montar(GASTOS, [["POST", "/movimientos", () => ({ status: 201, body: { ok: true } })]]);
    await screen.findAllByText("Mercado semanal");
    await userEvent.click(screen.getByRole("button", { name: /Agregar Gasto/ }));
    escribir("monto", "100");
    await registrar();

    await waitFor(() => expect(mostrarToast).toHaveBeenCalledWith("Gasto registrado correctamente"));
    expect(revisarAhora).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByText(/Registrar Gasto/, { selector: "h4" })).not.toBeInTheDocument());
    await waitFor(() => expect(api.llamadas("GET", "/movimientos/gastos")).toHaveLength(2)); // listado actualizado
  });

  it("si falla la conexión, informa 'Error al conectar con el servidor'", async () => {
    montar();
    await screen.findAllByText("Mercado semanal");
    await userEvent.click(screen.getByRole("button", { name: /Agregar Gasto/ }));
    api.fetch.mockImplementationOnce(() => Promise.reject(new Error("offline")));
    escribir("monto", "100");
    await registrar();
    expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
  });

});

// ═════════════════════════════════════════════════════════════
describe("RF-03 · Eliminar gasto (confirmación)", () => {
  it("Cancelar en la confirmación no elimina nada", async () => {
    montar();
    await screen.findAllByText("Mercado semanal");
    await userEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(screen.queryByText(/¿Eliminar gasto\?/)).not.toBeInTheDocument();
    expect(api.llamadas("DELETE", "/movimientos/gastos")).toHaveLength(0);
  });
});

