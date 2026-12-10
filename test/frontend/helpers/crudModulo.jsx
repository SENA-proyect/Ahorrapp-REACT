/**
 * Fábrica de pruebas CRUD para las páginas de módulo que comparten patrón
 * (listado + modal "Registrar X" + modal "Editar X" + confirmación "¿Eliminar x?"):
 * RF-02 Ingresos y RF-05 Imprevistos. Cada archivo de prueba la invoca con su configuración.
 * NOTA: los vi.mock de contextos/encabezado se declaran en el archivo que la invoca.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { instalarFetch } from "./fetchMock";

const campo = (n) => document.querySelector(`[name="${n}"]`);
const escribir = (n, v) => fireEvent.change(campo(n), { target: { value: v } });
const llenar = (valores) => Object.entries(valores).forEach(([n, v]) => escribir(n, v));
const esc = (t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

export function pruebasCrud(cfg, { mostrarToast, revisarAhora }) {
  const { Pagina, etiqueta, ruta, textos: T } = cfg;
  const LISTA = `/movimientos/${ruta}`;
  let api;

  const montar = (filas = cfg.filas, extra = []) => {
    api = instalarFetch([
      ["GET", LISTA, () => ({ body: filas })],
      ["GET", "/categorias", () => ({ body: { categorias: [{ id: 3, nombre: "Cat", activa: 1 }] } })],
      ["GET", "/dependientes", () => ({ body: [] })],
      ...extra,
    ]);
    return render(<MemoryRouter><Pagina /></MemoryRouter>);
  };
  const abrirRegistro = async (extra) => {
    montar(cfg.filas, extra);
    await screen.findAllByText(cfg.textoFila);
    await userEvent.click(screen.getByRole("button", { name: T.agregar }));
    await screen.findByText(T.tituloModal, { selector: "h4" });
  };
  const registrar = () => userEvent.click(screen.getByRole("button", { name: T.botonRegistrar }));
  const abrirEdicion = async (extra) => {
    montar(cfg.filas, extra);
    await screen.findAllByText(cfg.textoFila);
    await userEvent.click(screen.getAllByRole("button", { name: "Editar" })[0]);
    await screen.findByText(T.tituloEditar);
  };
  const guardar = () => userEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    localStorage.setItem("token", "tok-123");
    localStorage.setItem("usuario", JSON.stringify({ nombre: "Laura" }));
  });

  describe(`${cfg.rf} · Registrar (formulario del modal)`, () => {
    it("el campo monto es obligatorio → 'El monto es obligatorio' y no envía", async () => {
      await abrirRegistro();
      await registrar();
      expect(screen.getByText("El monto es obligatorio")).toBeInTheDocument();
      expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
    });

    it.each(cfg.invalidos)("%s → error y no envía", async (_n, valores, mensaje) => {
      await abrirRegistro();
      llenar({ ...cfg.crearValido, ...valores });
      await registrar();
      expect(screen.getByText(esc(mensaje))).toBeInTheDocument();
      expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
    });

    it("fecha futura → 'La fecha no puede ser futura'", async () => {
      await abrirRegistro();
      llenar({ ...cfg.crearValido, fecha_registro: "2999-01-01" });
      await registrar();
      expect(screen.getByText("La fecha no puede ser futura")).toBeInTheDocument();
      expect(api.llamadas("POST", "/movimientos")).toHaveLength(0);
    });

    it("sin conexión → 'Error al conectar con el servidor'", async () => {
      await abrirRegistro();
      api.fetch.mockImplementationOnce(() => Promise.reject(new Error("offline")));
      llenar(cfg.crearValido);
      await registrar();
      expect(await screen.findByText("Error al conectar con el servidor")).toBeInTheDocument();
    });

  });

  describe(`${cfg.rf} · Eliminar (confirmación)`, () => {
    it("Cancelar no elimina nada", async () => {
      montar();
      await screen.findAllByText(cfg.textoFila);
      await userEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[0]);
      await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));
      expect(screen.queryByText(T.eliminarTitulo)).not.toBeInTheDocument();
      expect(api.llamadas("DELETE", LISTA)).toHaveLength(0);
    });
  });
}
