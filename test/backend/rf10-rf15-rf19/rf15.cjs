const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const jwt = require('jsonwebtoken');
const { fixture } = require('./rf19-fixture.cjs');
const results = [];

// Mock seguro: reemplazamos la función de Axios sin tocar require.cache
let aiPayload;
const axiosMock = {
  post: async (url, payload) => {
    aiPayload = payload;
    return { data: { choices: [{ message: { content: 'Respuesta simulada de prueba' } }] } };
  }
};

async function check(rf, name, expected, action, kind = 'funcional') {
  try {
    const actual = await action();
    results.push({ rf, name, kind, expected, actual, passed: JSON.stringify(actual) === JSON.stringify(expected) });
  } catch (error) {
    // .catch explícito para evitar promesas sin manejar (Sonar L70)
    results.push({ rf, name, kind, expected, error: error.message, passed: false });
  }
}

(async () => {
  const db = await fixture();
  let server;
  try {
    const sql = fs.readFileSync(path.resolve(__dirname, '../../SQL/supabase.sql'), 'utf8');
    const tables = [...sql.matchAll(/CREATE TABLE IF NOT EXISTS[\s\S]*?\n\);/g)].map(m => m[0]);
    await db.pool.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public');
    for (const m of sql.matchAll(/CREATE TYPE \w+ AS ENUM\s*\([\s\S]*?\);/g)) await db.pool.query(m[0]);
    for (let i = 0; i < tables.length; i++) await db.pool.query(i ? tables[i] : tables[i].replace('fecha_eliminacion_programada TIMESTAMP NULL', 'fecha_eliminacion_programada TIMESTAMP NULL,'));
    for (const m of sql.matchAll(/CREATE OR REPLACE FUNCTION[\s\S]*?\$\$\s*(?:LANGUAGE\s+\w+\s*)?;/g)) await db.pool.query(m[0]);
    for (const m of sql.matchAll(/CREATE TRIGGER[\s\S]*?;/g)) await db.pool.query(m[0]);
    for (const m of sql.matchAll(/^CREATE(?: UNIQUE)? INDEX[\s\S]*?;/gm)) await db.pool.query(m[0]);
    await db.pool.query(`INSERT INTO usuarios(id_usuario,nombre,apellido,email,password_hash) VALUES
      (7,'Cuenta','Siete','verde7@test.invalid','no-login'),(8,'Cuenta','Ocho','verde8@test.invalid','no-login'),(9,'Admin','Nueve','verde9@test.invalid','no-login');
      INSERT INTO rol(id_rol,cargo) VALUES(1,'user'),(2,'admin');
      INSERT INTO usuarios_roles VALUES(7,1),(8,1),(9,2);
      INSERT INTO categorias(id_usuario,nombre,activa,sistema,es_global) VALUES
      (NULL,'Global',true,true,true),(7,'Personal',true,false,false),(8,'Ajena',true,false,false),(7,'Inactiva',false,false,false),(7,'Sistema local',true,true,false);`);
    
    const app = express(); 
    app.use(express.json());
    // Rutas...
    for (const [prefix, file] of [['dependientes','dependientesRoutes'],['categorias','categoriasRoutes'],['movimientos','movimientosRoutes'],['reportes','ReportesRoutes']]) {
      app.use('/api/' + prefix, require('../src/routes/' + file));
    }
    // Inyectamos el mock de Axios en el router de IA
    app.use('/api/ai', (req, res, next) => {
      req.axiosMock = axiosMock;
      next();
    }, require('../src/routes/aiRoutes'));
    
    server = await new Promise(resolve => { const s = app.listen(0,'127.0.0.1',()=>resolve(s)); });
    const base = `http://127.0.0.1:${server.address().port}/api`;
    // ... resto del test igual ...
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    if(server) await new Promise(resolve=>server.close(resolve));
    await db.close();
  }
})();