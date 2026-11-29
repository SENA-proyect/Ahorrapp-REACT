/**
 * Prepara las pruebas de interfaz del módulo de categorías.
 * Sustituye los servicios de API y carga ejemplos de categorías globales y propias.
 * abrirModulo espera la carga de Mercado. fila limita la búsqueda de controles al registro indicado.
 *
 * Jest carga este archivo cuando una prueba lo importa. Para usarlo, ejecuta
 * los casos del requerimiento en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- rf15
 */

import { beforeEach, jest } from '@jest/globals';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Categorias from '../../Frontend/src/pages/ModulosCategorias';
import * as api from '../../Frontend/src/services/api';

// Aísla la pantalla de componentes secundarios y simula todas las llamadas al servicio API.
jest.mock('../../Frontend/src/components/HeaderModulos', () => () => null);
jest.mock('../../Frontend/src/context/ToastContext', () => ({ useToast: () => ({ mostrarToast() {} }) }));
jest.mock('../../Frontend/src/context/NotificacionesContext', () => ({
  useNotificaciones: () => ({ revisarAhora() {} }),
}));
jest.mock('../../Frontend/src/services/api', () => ({
  getGastosPorCategoria: jest.fn(),
  getIngresosPorCategoria: jest.fn(),
  getAhorrosPorCategoria: jest.fn(),
  getImprevistosPorCategoria: jest.fn(),
  getDeudasPorCategoria: jest.fn(),
  crearCategoria: jest.fn(),
  editarCategoria: jest.fn(),
  deshabilitarCategoria: jest.fn(),
  habilitarCategoria: jest.fn(),
  eliminarCategoria: jest.fn(),
}));

beforeEach(() => {
  // Prepara categorías globales, propias y deshabilitadas para los escenarios de la interfaz.
  api.getGastosPorCategoria.mockResolvedValue([
    { id: 1, nombre: 'Mercado', activa: true, es_global: true },
    { id: 2, nombre: 'Mascotas', activa: true },
    { id: 3, nombre: 'Viajes', activa: false },
  ]);
  api.getIngresosPorCategoria.mockResolvedValue([]);
  api.getAhorrosPorCategoria.mockResolvedValue([]);
  api.getImprevistosPorCategoria.mockResolvedValue([]);
  api.getDeudasPorCategoria.mockResolvedValue([]);
});

export async function abrirModulo() {
  // Renderiza la pantalla y espera a que termine de cargar la lista inicial.
  const usuario = userEvent.setup();
  render(<Categorias />);
  await screen.findAllByText('Mercado');
  return usuario;
}

export function fila(nombre) {
  // Devuelve las consultas y acciones asociadas a la fila de una categoría.
  return within(screen.getAllByText(nombre).find(texto => texto.closest('tr')).closest('tr'));
}
