/**
 * Comprueba la limpieza de datos al pulsar Cerrar sesión desde una ruta privada.
 * El escenario guarda un perfil, un token y una preferencia en ambos almacenamientos del navegador.
 * Jest verifica la redirección, que se borren los datos de sesión de ambos almacenamientos
 * y que se conserve la preferencia visual.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-16/rf16.web.cerrar-sesion.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { abrirRutaPrivada } from './web.escenario';

test('RF-16 limpia las credenciales y redirige desde la ruta protegida', async () => {
  // Cierra la sesión desde el área privada y comprueba la redirección al login.
  abrirRutaPrivada();
  await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
  expect(await screen.findByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument();

  for (const storage of [localStorage, sessionStorage]) {
    // Deben borrarse los datos de sesión, mientras se conserva una preferencia no relacionada.
    for (const key of ['user', 'usuario', 'token']) {
      expect(storage.getItem(key)).toBeNull();
    }
    expect(storage.getItem('preferencia')).toBe('oscuro');
  }
});
