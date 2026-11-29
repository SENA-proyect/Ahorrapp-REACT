/**
 * Comprueba la eliminación confirmada de una categoría deshabilitada.
 * La prueba pulsa Eliminar para Viajes, simula aceptar el diálogo
 * y prepara una respuesta correcta del servicio.
 * Jest verifica que se envíe el ID 3 y que ya no aparezca Viajes en la pantalla.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.eliminar.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo, fila } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 elimina una categoría deshabilitada al confirmar', async () => {
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  api.eliminarCategoria.mockResolvedValue({ ok: true });
  const usuario = await abrirModulo();
  await usuario.click(fila('Viajes').getByRole('button', { name: 'Eliminar' }));
  expect(api.eliminarCategoria).toHaveBeenCalledWith(3);
  expect(screen.queryAllByText('Viajes')).toHaveLength(0);
});
