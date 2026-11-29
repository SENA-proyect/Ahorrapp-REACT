/**
 * Comprueba que se conserve lo escrito cuando el servidor rechaza una edición.
 * El escenario carga a Ana. La prueba simula un HTTP 400 al guardar, escribe
 * Ana María y registra el aviso que intenta mostrar el navegador.
 * Jest comprueba el aviso, que el formulario conserve Ana María y que la lista aún muestre Ana.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.conservar-edicion-rechazada.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 conserva el formulario si la API rechaza una edición', async () => {
  const alerta = jest.spyOn(window, 'alert').mockImplementation(() => {});
  fetch.mockResolvedValueOnce({
    ok: false,
    status: 400,
    json: async () => ({ error: 'Datos inválidos' }),
  });
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: 'Editar' }));
  const nombre = screen.getByPlaceholderText('Nombre del dependiente');
  await usuario.clear(nombre);
  await usuario.type(nombre, 'Ana María');
  await usuario.click(screen.getByRole('button', { name: 'Guardar' }));

  expect(alerta).toHaveBeenCalledWith('Datos inválidos');
  expect(screen.getByPlaceholderText('Nombre del dependiente')).toHaveValue('Ana María');
  expect(screen.getByText('Ana')).toBeInTheDocument();
});
