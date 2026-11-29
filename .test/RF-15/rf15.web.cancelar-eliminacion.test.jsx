/**
 * Comprueba que se conserve una categoría cuando la persona cancela su eliminación.
 * El escenario carga a Viajes como deshabilitada. La prueba hace clic en Eliminar
 * y simula elegir Cancelar en el diálogo.
 * Jest comprueba que el servicio de eliminación no recibió llamadas y que la acción sigue visible.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.cancelar-eliminacion.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { abrirModulo, fila } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 conserva una categoría al cancelar su eliminación', async () => {
  jest.spyOn(window, 'confirm').mockReturnValue(false);
  const usuario = await abrirModulo();
  await usuario.click(fila('Viajes').getByRole('button', { name: 'Eliminar' }));
  expect(api.eliminarCategoria).not.toHaveBeenCalled();
  expect(fila('Viajes').getByRole('button', { name: 'Eliminar' })).toBeInTheDocument();
});
