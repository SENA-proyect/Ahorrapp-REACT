/**
 * Comprueba que el nombre del dependiente sea obligatorio.
 * Supertest envía un POST autenticado con un espacio como nombre y conserva los demás datos válidos.
 * Jest espera HTTP 400 y verifica que la ruta responda antes de consultar PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-nombre-vacio.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con nombre en blanco', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Nombre: ' ' }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
