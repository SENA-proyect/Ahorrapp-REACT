/**
 * Comprueba que la edición de un dependiente esté limitada al titular.
 * Supertest envía un PUT con datos válidos y el token ficticio del usuario 7.
 * La base simulada devuelve cero filas modificadas. Jest espera HTTP 404 y revisa
 * que el filtro de la consulta use tanto el ID del registro como el del usuario.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.editar-registro-ajeno.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 impide editar un dependiente ajeno', async () => {
  pool.query.mockResolvedValueOnce({ rowCount: 0 });
  await request(app).put('/api/dependientes/12').set(autorizacion).send(datos).expect(404);
  const [[consulta, parametros]] = pool.query.mock.calls;
  expect(consulta).toMatch(/WHERE id_dependientes = \$\d AND id_usuario = \$\d/i);
  expect(parametros.slice(-2)).toEqual(['12', 7]);
});
