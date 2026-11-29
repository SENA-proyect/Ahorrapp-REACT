/**
 * Comprueba que la API exija una sesión para listar las categorías financieras.
 * Supertest envía un GET a la ruta real de Express sin cabecera de autorización.
 * Jest espera HTTP 401 y verifica que no se ejecute ninguna consulta simulada a PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-15/rf15.api.consultar-sin-token.test.cjs
 */

const { app, pool, request } = require('./api.escenario.cjs');

test('RF-15 requiere autenticación para consultar categorías', async () => {
  // Sin token, la ruta debe detenerse antes de consultar PostgreSQL.
  await request(app).get('/api/categorias').expect(401);
  expect(pool.query).not.toHaveBeenCalled();
});
