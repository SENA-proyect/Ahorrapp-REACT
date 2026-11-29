/**
 * Comprueba la estructura HTML de la tarjeta móvil de una categoría deshabilitada.
 * La prueba busca el artículo que contiene Viajes y limita las comprobaciones a esa tarjeta.
 * Jest revisa que estén los botones Habilitar y Eliminar y que no haya celdas de tabla dentro.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.tarjeta-deshabilitada.test.jsx
 */

import { expect, test } from '@jest/globals';
import { screen, within } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-15 renderiza las acciones de la tarjeta móvil sin celdas de tabla', async () => {
  await abrirModulo();
  const tarjeta = screen.getAllByRole('article').find(elemento => within(elemento).queryByText('Viajes'));
  expect(tarjeta).toBeInTheDocument();
  const acciones = within(tarjeta);
  expect(acciones.getByRole('button', { name: 'Habilitar' })).toBeInTheDocument();
  expect(acciones.getByRole('button', { name: 'Eliminar' })).toBeInTheDocument();
  expect(tarjeta.querySelector('td')).toBeNull();
});
