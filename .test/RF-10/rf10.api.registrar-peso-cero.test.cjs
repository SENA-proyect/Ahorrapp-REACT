/**
 * Comprueba el límite inferior del peso económico.
 * Supertest envía un POST autenticado con peso 0. Los demás datos son válidos.
 * Jest espera HTTP 400 porque el peso mínimo es 1 y verifica que no se consulte PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-peso-cero.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con peso de cero', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Peso_economico: 0 }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
