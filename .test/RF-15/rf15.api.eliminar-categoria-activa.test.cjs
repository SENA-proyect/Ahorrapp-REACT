/**
 * Comprueba que una categoría activa no se pueda eliminar directamente.
 * La base simulada devuelve una categoría activa cuando la API busca el registro.
 * Supertest envía el DELETE. Jest espera HTTP 409 y verifica que solo se haya consultado su estado.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-15/rf15.api.eliminar-categoria-activa.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-15 rechaza eliminar una categoría activa', async () => {
  // Una categoría activa no se puede eliminar y la API responde con conflicto (409).
  pool.query.mockResolvedValueOnce({ rows: [{ activa: true }] });
  await request(app).delete('/api/categorias/12').set(autorizacion).expect(409);
  expect(pool.query).toHaveBeenCalledTimes(1);
});
