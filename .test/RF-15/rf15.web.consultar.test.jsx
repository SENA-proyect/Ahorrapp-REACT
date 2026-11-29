/**
 * Comprueba las consultas que realiza la pantalla al cargar las categorías.
 * El escenario abre el componente React y sustituye los servicios de consulta por funciones simuladas.
 * Jest verifica una llamada a cada servicio de gastos, ingresos, ahorros, imprevistos y deudas.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-15/rf15.web.consultar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { abrirModulo } from './web.escenario';
import * as api from '../../Frontend/src/services/api';

test('RF-15 consulta los cinco módulos', async () => {
  // Confirma que la pantalla cargue categorías de los cinco tipos financieros.
  await abrirModulo();
  for (const consulta of [
    api.getGastosPorCategoria, api.getIngresosPorCategoria, api.getAhorrosPorCategoria,
    api.getImprevistosPorCategoria, api.getDeudasPorCategoria,
  ]) {
    expect(consulta).toHaveBeenCalledTimes(1);
  }
});
