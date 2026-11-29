/**
 * Comprueba qué ocurre al cancelar la eliminación de un dependiente.
 * El escenario carga a Ana y sustituye fetch. La prueba simula pulsar Cancelar
 * en la confirmación que aparece al hacer clic en Eliminar.
 * Jest verifica que Ana siga visible y que fetch solo registre la consulta inicial.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.cancelar-eliminacion.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 conserva el dependiente al cancelar su eliminación', async () => {
  jest.spyOn(window, 'confirm').mockReturnValue(false);
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: 'Eliminar' }));
  // Al cancelar, no debe enviarse una petición y el dependiente debe seguir visible.
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Ana')).toBeInTheDocument();
});
