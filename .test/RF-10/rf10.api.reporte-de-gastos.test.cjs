/**
 * Comprueba la consulta del reporte de gastos agrupados por dependiente.
 * Supertest envía el periodo y el token. PostgreSQL simulado devuelve un grupo de ejemplo.
 * Jest espera HTTP 200 con ese periodo y grupo, y revisa que la consulta calcule la suma,
 * agrupe por dependiente y reciba el usuario y las fechas indicados.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.reporte-de-gastos.test.cjs
 */

const { app, autorizacion, pool, request } = require('./api.escenario.cjs');

test('RF-10 solicita el total de gastos agrupado por dependiente y limitado al titular', async () => {
  // Comprueba el resultado y que la consulta agrupe gastos solo del usuario autenticado.
  const grupo = { id_dependiente: 12, dependiente: 'Ana', total: '200' };
  pool.query.mockResolvedValueOnce({ rows: [grupo] });
  const periodo = { fecha_inicio: '2026-10-01', fecha_fin: '2026-10-31' };
  const respuesta = await request(app).get('/api/reportes/gastos/dependientes')
    .set(autorizacion).query(periodo).expect(200);
  expect(respuesta.body).toEqual({ ok: true, periodo, datos: [grupo] });
  expect(pool.query).toHaveBeenCalledWith(
    expect.stringMatching(/SUM\(g\.monto\).*WHERE m\.id_usuario = \$1.*GROUP BY\s+d\.id_dependientes/is),
    [7, periodo.fecha_inicio, periodo.fecha_fin]
  );
});
