/**
 * Comprueba que el módulo muestre la lista y envíe el token al consultarla.
 * El escenario carga el componente React con un token ficticio y una respuesta de fetch con Ana.
 * Jest verifica que Ana aparezca y que la petición use la URL y cabecera de autorización esperadas.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.consultar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 muestra los dependientes y consulta la lista con el token', async () => {
  await abrirModulo();
  expect(screen.getByText('Ana')).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledWith('/api/dependientes', expect.objectContaining({
    headers: { Authorization: 'Bearer token-de-prueba' },
  }));
});
