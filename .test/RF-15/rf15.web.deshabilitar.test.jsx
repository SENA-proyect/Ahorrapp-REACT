/**
 * Comprueba que una categoría propia pueda pasar de activa a deshabilitada.
 * La prueba hace clic en Deshabilitar para Mascotas, simula aceptar el diálogo
 * y prepara una respuesta correcta del servicio.
 * Jest verifica que se envíe el ID 2 y que la categoría muestre el botón Habilitar.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.deshabilitar.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { abrirModulo, fila } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 deshabilita una categoría personalizada activa', async () => {
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  api.deshabilitarCategoria.mockResolvedValue({ ok: true });
  const usuario = await abrirModulo();
  await usuario.click(fila('Mascotas').getByRole('button', { name: 'Deshabilitar' }));
  expect(api.deshabilitarCategoria).toHaveBeenCalledWith(2);
  expect(fila('Mascotas').getByRole('button', { name: 'Habilitar' })).toBeInTheDocument();
});
