/**
 * Comprueba el registro de un dependiente y cómo se determina su titular.
 * La base simulada devuelve un registro con ID 12. Supertest envía un POST con el token
 * del usuario 7 y un ID de usuario diferente en el cuerpo.
 * Jest comprueba el HTTP 201, el ID devuelto y que la inserción use al usuario del token.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar.test.cjs
 */

const { app, autorizacion, datos, pool, request } = require('./api.escenario.cjs');

test('RF-10 crea el registro para el usuario del token y devuelve su identificador', async () => {
  // La respuesta simulada devuelve el registro que insertaría PostgreSQL.
  pool.query.mockResolvedValueOnce({ rows: [{ ...datos, id_dependientes: 12 }] });
  const respuesta = await request(app).post('/api/dependientes').set(autorizacion)
    .send({ ...datos, ID_usuario: 99 }).expect(201);
  expect(respuesta.body).toMatchObject({ ok: true, id_dependientes: 12 });
  // Aunque el cliente envíe otro ID_usuario, la ruta debe usar el del token (7).
  expect(pool.query).toHaveBeenCalledWith(expect.stringMatching(/INSERT INTO dependientes/i),
    [7, 'Ana', 'Hija', 'Estudiante', '2010-05-10', 3]);
});
