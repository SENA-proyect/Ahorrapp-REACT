/**
 * Comprueba que el alta de una categoría exija un nombre con contenido.
 * Supertest envía un POST autenticado con un espacio como nombre.
 * Jest espera HTTP 400 y verifica que la API rechace el nombre antes de abrir la conexión simulada.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-15/rf15.api.registrar-nombre-vacio.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-15 rechaza el nombre vacío antes de iniciar una transacción', async () => {
  // Un nombre en blanco se rechaza antes de abrir una transacción de base de datos.
  await request(app).post('/api/categorias').set(autorizacion).send({ nombre: ' ' }).expect(400);
  expect(pool.connect).not.toHaveBeenCalled();
});
