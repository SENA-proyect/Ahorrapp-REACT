/**
 * Comprueba cómo se edita el nombre de un dependiente desde la pantalla.
 * El escenario carga a Ana y la próxima respuesta de fetch simula un guardado correcto.
 * La prueba abre el formulario, comprueba su valor inicial y cambia el nombre a Ana María.
 * Jest verifica el nombre actualizado y que la última petición sea un PUT al registro de Ana.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.editar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 edita el registro seleccionado y refleja el cambio', async () => {
  // Simula una actualización exitosa para el dependiente que ya estaba cargado.
  fetch.mockResolvedValueOnce({ ok: true });
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: 'Editar' }));
  const campo = screen.getByPlaceholderText('Nombre del dependiente');
  expect(campo).toHaveValue('Ana');
  await usuario.clear(campo);
  await usuario.type(campo, 'Ana María');
  await usuario.click(screen.getByRole('button', { name: 'Guardar' }));

  // Verifica que cambie en pantalla y que se use PUT con el identificador correcto.
  expect(await screen.findByText('Ana María')).toBeInTheDocument();
  expect(fetch).toHaveBeenLastCalledWith('/api/dependientes/12', expect.objectContaining({
    method: 'PUT', body: expect.stringContaining('Ana María'),
  }));
});
