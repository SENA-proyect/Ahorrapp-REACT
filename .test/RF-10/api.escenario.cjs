/**
 * Prepara las pruebas de API de dependientes y del reporte de gastos por dependiente.
 * Monta las rutas reales en una aplicación Express de prueba y crea un token ficticio.
 * Jest sustituye el cliente PostgreSQL que el entorno de desarrollo usa con Supabase
 * y reinicia la consulta simulada antes de cada caso.
 *
 * Jest carga este archivo cuando una prueba lo importa. Para usarlo, ejecuta
 * los casos del requerimiento en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- rf10
 */

// Evita cargar configuración real y sustituye PostgreSQL por funciones simuladas.
jest.mock('dotenv', () => ({ config: jest.fn() }));
jest.mock('../../Backend/src/db/connection', () => ({ query: jest.fn(), connect: jest.fn() }));

const express = require('express');
const jwt = require('jsonwebtoken');
const request = require('supertest');
const pool = require('../../Backend/src/db/connection');
const dependientes = require('../../Backend/src/routes/dependientesRoutes');
const reportes = require('../../Backend/src/routes/ReportesRoutes');

const app = express();
app.use(express.json());
// Monta las rutas reales en una aplicación Express que Supertest puede consultar.
app.use('/api/dependientes', dependientes);
app.use('/api/reportes', reportes);

const claveJwt = 'clave-exclusiva-de-jest';
// El token representa al usuario 7, usado para verificar autenticación y titularidad.
const token = jwt.sign({ id: 7, roles: ['usuario'] }, claveJwt);
const autorizacion = { Authorization: 'Bearer ' + token };
const datos = {
  Nombre: 'Ana', Relacion: 'Hija', Ocupacion: 'Estudiante',
  Fecha_nacimiento: '2010-05-10', Peso_economico: 3,
};

beforeEach(() => {
  // Configura la clave que verifica el token y limpia las consultas simuladas.
  jest.replaceProperty(process, 'env', { ...process.env, JWT_SECRET: claveJwt });
  pool.query.mockReset();
});

module.exports = { app, autorizacion, datos, pool, request };
