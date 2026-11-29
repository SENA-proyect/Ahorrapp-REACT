/**
 * Comprueba que una ruta privada reaccione si se cierra la sesión en otra pestaña.
 * La prueba abre la ruta con sesión, retira el token y simula el evento storage
 * que avisa del cambio. act aplica en React la actualización provocada por el evento.
 * Jest espera que la ruta privada redirija a la pantalla de inicio de sesión.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-16/rf16.web.revalidar-storage.test.jsx
 */

import { expect, test } from '@jest/globals';
import { act, screen } from '@testing-library/react';
import { abrirRutaPrivada } from './web.escenario';

test('RF-16 revalida la sesión con el evento storage', async () => {
  abrirRutaPrivada();
  expect(screen.getByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
  localStorage.removeItem('token');
  act(() => window.dispatchEvent(new StorageEvent('storage', { key: 'token' })));
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument();
});
