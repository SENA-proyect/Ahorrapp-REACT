/**
 * Comprueba qué muestra una ruta privada si falta el token y aún existe un perfil guardado.
 * El escenario prepara la sesión ficticia. La prueba borra el token local antes de abrir la ruta.
 * Jest espera el encabezado de la pantalla a la que se redirige al quedar sin sesión.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-16/rf16.web.acceder-sin-token.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirRutaPrivada } from './web.escenario';

test('RF-16 impide abrir una ruta protegida con un perfil sin token', async () => {
  // Sin token válido, la ruta privada debe mostrar la página de inicio de sesión.
  localStorage.removeItem('token');
  abrirRutaPrivada();
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument();
});
