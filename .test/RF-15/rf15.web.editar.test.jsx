/**
 * Comprueba que se pueda cambiar el nombre de una categoría propia.
 * La prueba abre la edición de Mascotas, cambia el campo a Veterinaria y simula
 * que el servicio acepta el guardado.
 * Jest comprueba el ID y los datos enviados al servicio y que aparezca el nuevo nombre.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.editar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo, fila } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 permite editar una categoría personalizada', async () => {
  // Cambia una categoría propia y verifica los datos enviados y el resultado visible.
  api.editarCategoria.mockResolvedValue({ ok: true });
  const usuario = await abrirModulo();
  await usuario.click(fila('Mascotas').getByRole('button', { name: 'Editar' }));
  const nombre = screen.getByDisplayValue('Mascotas');
  await usuario.clear(nombre);
  await usuario.type(nombre, 'Veterinaria');
  await usuario.click(screen.getByRole('button', { name: 'Guardar cambios' }));
  expect(api.editarCategoria).toHaveBeenCalledWith(2, { nombre: 'Veterinaria', descripcion: '' });
  expect(await screen.findAllByText('Veterinaria')).not.toHaveLength(0);
});
