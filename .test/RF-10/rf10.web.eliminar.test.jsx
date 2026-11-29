/**
 * Comprueba qué ocurre al confirmar la eliminación de un dependiente.
 * El escenario carga a Ana. La prueba simula aceptar la confirmación y una respuesta correcta.
 * Jest verifica que se solicite un DELETE al registro de Ana y espera a que desaparezca de la lista.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.eliminar.test.jsx
 */

import { expect, jest, test } from '@jest/globals';
import { screen, waitFor } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 elimina el dependiente al confirmar', async () => {
  fetch.mockResolvedValueOnce({ ok: true });
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: 'Eliminar' }));
  // Al confirmar, se envía DELETE y el registro desaparece de la pantalla.
  expect(fetch).toHaveBeenLastCalledWith('/api/dependientes/12', expect.objectContaining({
    method: 'DELETE',
  }));
  await waitFor(() => expect(screen.queryByText('Ana')).not.toBeInTheDocument());
});
