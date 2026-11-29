/**
 * Comprueba que la ruta de eliminar solo admita categorías propias y modificables.
 * Supertest envía un DELETE con el token de prueba. La consulta simulada no devuelve filas.
 * Jest espera HTTP 403 y revisa que la única consulta filtre por propietario
 * y contemple las condiciones sobre categorías globales y del sistema.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-15/rf15.api.eliminar-categoria-protegida.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-15 impide eliminar una categoría ajena o del sistema', async () => {
  pool.query.mockResolvedValueOnce({ rows: [] });
  await request(app).delete('/api/categorias/12').set(autorizacion).expect(403);
  expect(pool.query).toHaveBeenCalledTimes(1);
  expect(pool.query).toHaveBeenCalledWith(
    expect.stringMatching(/id_usuario.*es_global.*sistema/is), ['12', 7]
  );
});
