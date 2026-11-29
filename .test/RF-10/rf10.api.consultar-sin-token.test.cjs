/**
 * Comprueba que la API exija una sesión para consultar los dependientes.
 * Supertest llama a la ruta real de Express sin enviar la cabecera de autorización.
 * Jest espera un HTTP 401 y comprueba que la consulta simulada de PostgreSQL no se llamó.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.consultar-sin-token.test.cjs
 */

const { app, pool, request } = require('./api.escenario.cjs');

test('RF-10 requiere autenticación antes de consultar los dependientes', async () => {
  // Sin token la ruta debe responder 401 y no intentar consultar la base.
  await request(app).get('/api/dependientes').expect(401);
  expect(pool.query).not.toHaveBeenCalled();
});
