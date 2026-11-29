/**
 * Comprueba el control de permisos de la ruta administrativa de eliminación.
 * Supertest envía un DELETE con el token ficticio de un usuario sin rol de administrador.
 * Jest espera HTTP 403 y verifica que la API responda antes de consultar PostgreSQL.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.eliminar-como-administrador-sin-rol.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-10 impide que un usuario regular use la eliminación administrativa', async () => {
  // Un usuario común recibe 403 y la ruta administrativa no accede a la base.
  await request(app).delete('/api/dependientes/admin/12').set(autorizacion).expect(403);
  expect(pool.query).not.toHaveBeenCalled();
});
