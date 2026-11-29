/**
 * Comprueba qué acciones se muestran para una categoría global frente a una propia.
 * El escenario abre la vista con Mercado como categoría global y Mascotas como propia.
 * Jest verifica que Mercado carezca de botones para editar, deshabilitar o eliminar
 * y que Mascotas sí muestre el botón Editar.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.proteger-categoria-global.test.jsx
 */

import { expect, test } from '@jest/globals';
import { abrirModulo, fila } from './web.escenario';

test('RF-15 oculta las acciones de una categoría global', async () => {
  await abrirModulo();
  expect(fila('Mercado').queryByRole('button', { name: /Editar|Deshabilitar|Eliminar/ })).toBeNull();
  expect(fila('Mascotas').getByRole('button', { name: 'Editar' })).toBeInTheDocument();
});
