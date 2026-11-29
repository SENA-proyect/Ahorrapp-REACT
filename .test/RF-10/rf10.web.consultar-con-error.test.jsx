/**
 * Comprueba cómo se muestra un fallo al consultar dependientes.
 * La prueba reemplaza la respuesta inicial de fetch por un HTTP 500 y abre el módulo.
 * Jest espera el aviso de carga fallida y comprueba que la pantalla no anuncie una lista vacía.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.consultar-con-error.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { renderizarModulo } from './web.escenario';

test('RF-10 avisa si la API no puede consultar los dependientes', async () => {
  fetch.mockReset().mockResolvedValueOnce({
    ok: false,
    status: 500,
    json: async () => ({ error: 'Error al obtener dependientes' }),
  });
  renderizarModulo();

  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los dependientes');
  expect(screen.queryByText(/No hay dependientes registrados/)).not.toBeInTheDocument();
});
