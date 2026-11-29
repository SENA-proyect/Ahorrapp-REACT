/**
 * Comprueba que se detecte un nombre repetido aunque cambien sus espacios y mayúsculas.
 * La lista ficticia ya contiene Mascotas. La prueba intenta registrar MASCOTAS con espacios
 * alrededor y registra el mensaje que intenta mostrar el navegador.
 * Jest espera el aviso de duplicado y verifica que no se llame al servicio de creación.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.rechazar-duplicado.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 rechaza un nombre duplicado aunque cambien los espacios y mayúsculas', async () => {
  const alerta = jest.spyOn(window, 'alert').mockImplementation(() => {});
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: /Agregar Categoría/i }));
  const nombre = screen.getByPlaceholderText('Ej: Ropa, Mascotas...');
  const guardar = screen.getByRole('button', { name: 'Guardar' });
  await usuario.type(nombre, '  MASCOTAS ');
  await usuario.click(guardar);
  expect(alerta).toHaveBeenCalledWith(expect.stringMatching(/Ya existe/));
  expect(api.crearCategoria).not.toHaveBeenCalled();
});
