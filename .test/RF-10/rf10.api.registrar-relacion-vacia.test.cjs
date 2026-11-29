/**
 * Comprueba que la relación con el dependiente sea obligatoria.
 * Supertest envía un POST autenticado con la relación vacía y conserva los demás datos válidos.
 * Jest espera HTTP 400 y verifica que el rechazo ocurra antes de consultar PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-relacion-vacia.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con relación vacía', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Relacion: '' }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
