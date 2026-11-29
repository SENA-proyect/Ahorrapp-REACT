/**
 * Comprueba que la eliminación de un dependiente esté limitada al titular.
 * Supertest envía un DELETE como usuario 7 y la base simulada indica que no borró filas.
 * Jest espera HTTP 404 y revisa que la consulta filtre por el dependiente y su titular.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.eliminar-registro-ajeno.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 impide eliminar un dependiente ajeno', async () => {
  pool.query.mockResolvedValueOnce({ rowCount: 0 });
  await request(app).delete('/api/dependientes/12').set(autorizacion).send(datos).expect(404);
  const [[consulta, parametros]] = pool.query.mock.calls;
  expect(consulta).toMatch(/WHERE id_dependientes = \$\d AND id_usuario = \$\d/i);
  expect(parametros.slice(-2)).toEqual(['12', 7]);
});
