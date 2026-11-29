/**
 * Prepara las pruebas de API de categorías.
 * Monta la ruta real de Express y crea un token ficticio. Jest sustituye el cliente
 * PostgreSQL que el entorno de desarrollo usa con Supabase y reinicia la simulación
 * antes de cada prueba.
 *
 * Jest carga este archivo cuando una prueba lo importa. Para usarlo, ejecuta
 * los casos del requerimiento en PowerShell desde la raíz del repositorio.
 * npm test --prefix Backend -- rf15
 */

// Evita cargar configuración real y reemplaza la conexión PostgreSQL por mocks.
jest.mock('dotenv', () => ({ config: jest.fn() }));
jest.mock('../../Backend/src/db/connection', () => ({ query: jest.fn(), connect: jest.fn() }));

const express = require('express');
const jwt = require('jsonwebtoken');
const request = require('supertest');
const pool = require('../../Backend/src/db/connection');
const categorias = require('../../Backend/src/routes/categoriasRoutes');

const app = express();
app.use(express.json());
// Monta las rutas reales de categorías en una aplicación de prueba para Supertest.
app.use('/api/categorias', categorias);

const claveJwt = 'clave-exclusiva-de-jest';
// El token representa al usuario 7 para comprobar las reglas de acceso.
const token = jwt.sign({ id: 7, roles: ['usuario'] }, claveJwt);
const autorizacion = { Authorization: 'Bearer ' + token };

beforeEach(() => {
  // Configura la clave del token y limpia las consultas y transacciones simuladas.
  jest.replaceProperty(process, 'env', { ...process.env, JWT_SECRET: claveJwt });
  pool.query.mockReset();
  pool.connect.mockReset();
});

module.exports = { app, autorizacion, pool, request };
