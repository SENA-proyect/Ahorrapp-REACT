# Pruebas Jest web de AhorrApp asignadas a David Barrera

Cada requerimiento tiene una carpeta y cada caso Jest tiene su propio archivo. Los archivos `*.escenario.*` comparten datos ficticios, funciones simuladas y código de preparación. Las guías enlazan cada caso con su archivo y su resultado esperado. Cada guía incluye los fallos reproducidos para su requerimiento, con la causa, la corrección y el resultado esperado.

El entorno de desarrollo de AhorrApp usa Supabase como servicio de base de datos PostgreSQL. En el despliegue de AhorrApp en AWS se utilizó PostgreSQL instalado en el propio servidor Linux. La batería habitual de Jest se ejecuta localmente con los servicios de la interfaz y las consultas a PostgreSQL simulados.

## Resultados de la última ejecución

La ejecución del 29 de noviembre de 2026 registró **38 pruebas aprobadas en 38 archivos**, con 21 casos de interfaz y 17 de API.

| Requisito | Interfaz web | API | Total |
| --- | ---: | ---: | ---: |
| [RF-10 · Dependientes económicos](RF-10/RF-10.md) | 7 | 12 | **19** |
| [RF-15 · Categorías financieras](RF-15/RF-15.md) | 10 | 5 | **15** |
| [RF-16 · Cerrar sesión](RF-16/RF-16.md) | 4 | — | **4** |
| **Total** | **21** | **17** | **38** |

La ejecución inicial de esta revisión pasó 28 casos en cinco archivos. Separar las operaciones agrupadas hizo explícitos los casos de consulta, protección, alta, confirmación y cambio de estado. También se incorporaron tres pruebas que reproducen defectos de la aplicación.

En la revisión del 29 de noviembre se reprodujeron los cinco fallos históricos y pasaron seis verificaciones adicionales con Jest, Chrome y una instancia PostgreSQL local temporal. Las guías de cada requerimiento registran los escenarios y los resultados de esa revisión. Las 38 pruebas de las tablas son los casos que ejecutan los comandos habituales del repositorio.

RF-18, RF-19, RF-20 y RF-21 quedan fuera del alcance web. La API de sincronización de RF-19 da soporte al cliente móvil.

## Ejecutar Jest desde la raíz

```powershell
npm ci --prefix Frontend
npm ci --prefix Backend
npm test --prefix Frontend
npm test --prefix Backend
```

Para ejecutar un caso por separado, usa la ruta del archivo indicada en la guía. Por ejemplo:

```powershell
npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.registrar.test.jsx
npm test --prefix Backend -- --runTestsByPath ../.test/RF-10/rf10.api.registrar.test.cjs
```

Testing Library interactúa con los componentes React en jsdom. Supertest ejercita las rutas reales de Express con PostgreSQL simulado. Estas pruebas no sustituyen una validación contra PostgreSQL real ni una revisión manual en navegador. La matriz de cumplimiento de la rama de Juan aporta contexto funcional, pero no demuestra por sí sola que exista cobertura Jest para un requisito.
