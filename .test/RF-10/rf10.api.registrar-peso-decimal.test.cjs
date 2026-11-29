/**
 * Comprueba que el peso económico deba ser un número entero.
 * Supertest envía un POST autenticado con peso 2.5, que está dentro del rango pero tiene decimales.
 * Jest espera HTTP 400 y verifica que no se consulte PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-peso-decimal.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con peso decimal', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Peso_economico: 2.5 }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
