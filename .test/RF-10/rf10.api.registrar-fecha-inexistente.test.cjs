/**
 * Comprueba que el registro rechace una fecha de nacimiento inexistente.
 * Supertest envía un POST con el token de prueba y cambia la fecha válida por el 30 de febrero.
 * Jest espera HTTP 400 y verifica que la ruta rechace la solicitud antes de consultar PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar-fecha-inexistente.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 rechaza registrar un dependiente con fecha inexistente', async () => {
  await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, Fecha_nacimiento: '2024-02-30' }).expect(400);
  expect(pool.query).not.toHaveBeenCalled();
});
