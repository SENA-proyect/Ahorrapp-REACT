/**
 * Comprueba que la ruta de deshabilitar solo admita categorías propias y modificables.
 * Supertest envía un PATCH autenticado y la base simulada no devuelve una categoría permitida.
 * Jest espera HTTP 403 y verifica una sola consulta con el ID de categoría y el de usuario.
 * La consulta también debe aplicar las condiciones sobre categorías globales y del sistema.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-15/rf15.api.deshabilitar-categoria-protegida.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-15 impide deshabilitar una categoría ajena o del sistema', async () => {
  pool.query.mockResolvedValueOnce({ rows: [] });
  await request(app).patch('/api/categorias/12/deshabilitar').set(autorizacion).expect(403);
  expect(pool.query).toHaveBeenCalledTimes(1);
  expect(pool.query).toHaveBeenCalledWith(
    expect.stringMatching(/id_usuario.*es_global.*sistema/is), ['12', 7]
  );
});
