/**
 * Comprueba que el alta de una categoría recorte los espacios al inicio y al final del nombre.
 * La prueba abre el formulario, escribe Educación con espacios y simula un guardado exitoso.
 * Jest verifica que el servicio reciba el nombre limpio y que se muestre la categoría creada.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.registrar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 registra una categoría nueva y recorta el nombre', async () => {
  api.crearCategoria.mockResolvedValue({ ok: true, id: 4 });
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: /Agregar Categoría/i }));
  const nombre = screen.getByPlaceholderText('Ej: Ropa, Mascotas...');
  const guardar = screen.getByRole('button', { name: 'Guardar' });
  await usuario.type(nombre, '  Educación  ');
  await usuario.click(guardar);
  expect(api.crearCategoria).toHaveBeenCalledWith({ nombre: 'Educación', descripcion: '' });
  expect(await screen.findAllByText('Educación')).not.toHaveLength(0);
});
