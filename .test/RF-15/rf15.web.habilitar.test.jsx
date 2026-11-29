/**
 * Comprueba que una categoría propia deshabilitada pueda volver a estar activa.
 * El escenario carga a Viajes. La prueba pulsa Habilitar y simula una respuesta correcta.
 * Jest verifica que el servicio reciba el ID 3 y que la fila ya no ofrezca la opción Eliminar.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.habilitar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { abrirModulo, fila } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 habilita una categoría personalizada deshabilitada', async () => {
  api.habilitarCategoria.mockResolvedValue({ ok: true });
  const usuario = await abrirModulo();
  await usuario.click(fila('Viajes').getByRole('button', { name: 'Habilitar' }));
  expect(api.habilitarCategoria).toHaveBeenCalledWith(3);
  expect(fila('Viajes').queryByRole('button', { name: 'Eliminar' })).toBeNull();
});
