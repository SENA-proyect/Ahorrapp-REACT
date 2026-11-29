/**
 * Comprueba el límite superior del peso económico.
 * Supertest envía un POST autenticado con peso 6. Los demás datos son válidos.
 * Jest espera HTTP 400 porque el peso máximo es 5 y verifica que no se consulte PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-peso-mayor-al-maximo.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con peso superior a cinco', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Peso_economico: 6 }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
