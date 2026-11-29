/**
 * Comprueba que se revise la sesión cuando la página vuelve a mostrarse.
 * La prueba abre la ruta con sesión, retira el token y emite el evento pageshow.
 * act aplica en React la actualización provocada por el evento. Jest espera la redirección.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-16/rf16.web.revalidar-pageshow.test.jsx
 */

import { expect, test } from '@jest/globals';
import { act, screen } from '@testing-library/react';
import { abrirRutaPrivada } from './web.escenario';

test('RF-16 revalida la sesión con el evento pageshow', async () => {
  abrirRutaPrivada();
  expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
  localStorage.removeItem('token');
  act(() => window.dispatchEvent(new Event('pageshow')));
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument();
});
