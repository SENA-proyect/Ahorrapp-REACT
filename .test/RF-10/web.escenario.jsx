/**
 * Prepara las pruebas de interfaz del módulo de dependientes.
 * Carga el componente React, sustituye fetch y prepara un token ficticio y el registro de Ana.
 * abrirModulo espera a que Ana aparezca. renderizarModulo permite probar una carga fallida.
 *
 * Jest carga este archivo cuando una prueba lo importa. Para usarlo, ejecuta
 * los casos del requerimiento en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- rf10
 */

import { afterEach, beforeEach, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Dependientes from '../../Frontend/src/pages/ModulosDependientes';

// Aísla el módulo de dependientes de componentes y contextos que no forman parte de esta prueba.
jest.mock('../../Frontend/src/components/HeaderModulos', () => () => null);
jest.mock('../../Frontend/src/context/ToastContext', () => ({ useToast: () => ({ mostrarToast() {} }) }));
jest.mock('../../Frontend/src/context/NotificacionesContext', () => ({
  useNotificaciones: () => ({ revisarAhora() {} }),
}));
jest.mock('../../Frontend/src/services/api', () => ({ API_URL: '/api' }));

const dependiente = {
  id_dependientes: 12,
  Nombre: 'Ana',
  Relacion: 'Hija',
  Ocupacion: 'Estudiante',
  Fecha_nacimiento: '2010-05-10',
  Peso_economico: 3,
};
// Conserva la implementación original para restaurarla después de cada prueba.
const fetchOriginal = globalThis.fetch;

beforeEach(() => {
  // Simula una sesión iniciada y la respuesta inicial de la API con un dependiente.
  localStorage.setItem('token', 'token-de-prueba');
  globalThis.fetch = jest.fn().mockResolvedValueOnce({ ok: true, json: async () => [dependiente] });
});

afterEach(() => {
  // Evita que el token o el fetch simulado afecten otras pruebas.
  localStorage.clear();
  globalThis.fetch = fetchOriginal;
});

export function renderizarModulo() {
  render(<MemoryRouter><Dependientes /></MemoryRouter>);
}

export async function abrirModulo() {
  // Abre la pantalla y espera la carga inicial.
  const usuario = userEvent.setup();
  renderizarModulo();
  await screen.findByText('Ana');
  return usuario;
}
