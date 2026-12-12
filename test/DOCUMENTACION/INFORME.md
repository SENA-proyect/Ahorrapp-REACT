# AhorrApp · Informe general de pruebas automatizadas

| | |
|---|---|
| **Proyecto** | AhorrApp |
| **Requisitos probados** | 27: RF-01 a RF-16, RF-19, RF-22, RF-24 a RF-32 (según el trabajo de cada integrante) |
| **Herramientas** | Jest + Supertest (backend) · Vitest + Testing Library + jsdom (frontend web) · scripts de Node y `node:test` (David) |
| **Pruebas Jest / Vitest** | **273** (168 backend + 105 frontend) + 9 de validaciones compartidas |
| **Scripts de David** | 154 verificaciones (143 backend + 11 frontend) |
| **Última ejecución registrada** | Depurados: 2026-11-23 · Manuel: sin fecha · Santiago: 2026-11-30 y 2026-12-01 · David: JSON de integración (RF-10 y RF-15) |

Este informe es **global**: resume el trabajo de los tres integrantes sin entrar en detalle. El detalle de cada requisito (escenarios, resultados esperados y comandos) está en su anexo `RFnn.md`.

---

## 1. Objetivo

Verificar que cada requisito funcional se comporta correctamente cuando las personas usan el sistema de forma imperfecta (campos vacíos, texto donde va un número, fechas incoherentes, acciones repetidas, sesión vencida), además del flujo normal, y dejar un conjunto de pruebas **sustentable**: claro, ejecutable y trazable a cada requisito.

## 2. Organización del trabajo

| Integrante | Requisitos | Pruebas | Forma de incorporación |
|---|---|---|---|
| Yo (depurado) | RF-02, 03, 04, 05, 06, 07, 11, 24 y 26 | 186 (de 1138 originales) | Depuradas: 1–2 por endpoint en backend y al menos 2 por RF en frontend |
| Manuel | RF-01, 08, 14, 22, 29 y 32 | 38 | Sin recorte; solo se reubicaron |
| Santiago | RF-09, 12, 13, 25, 27, 28, 30 y 31 | 49 | Sin recorte; solo se reubicaron y se ajustaron rutas de importación |
| David | RF-10, 15, 16 y 19 | 154 verificaciones | Sin cambios; documentación creada porque no entregó |

Todo vive en la misma rama, bajo `test/` (ver [README.md](README.md#cómo-ejecutar)), y los cambios de ubicación están listados en [README.md · Cambios de consolidación](README.md#cambios-de-consolidación).

## 3. Criterios

- **RF depurados.** Backend: de 1 a 2 pruebas por endpoint y al menos 4–5 por RF, priorizando error humano (campo vacío, texto en un monto, fecha mal escrita, recurso ajeno, acción repetida). La autenticación se consolidó en una prueba por RF. Frontend: al menos 2 por RF con uso incorrecto de la pantalla. Lo retirado está en [DESCARTADAS.md](DESCARTADAS.md).
- **RF de Manuel y Santiago.** Se conservaron tal cual las pruebas y los resultados que reportaron; solo se adaptó la documentación a la plantilla común.
- **RF de David.** Pruebas de integración y de controladores con scripts de Node (HTTP real y PostgreSQL temporal en la mayoría); se documentaron a partir de su lectura.

## 4. Resumen cuantitativo

| RF | Nombre | Autor | Backend | Frontend | Total | Enfoque |
|---|---|---|:---:|:---:|:---:|---|
| [RF-01](RF01.md) | Registro de usuarios | Manuel | 8 | 2 | **10** | Registro: correo repetido, campos faltantes y tipos inválidos |
| [RF-02](RF02.md) | Gestionar ingresos | Yo (depurado) | 12 | 5 | **17** | Ingresos con montos, fechas y fuentes indebidos |
| [RF-03](RF03.md) | Gestionar gastos | Yo (depurado) | 13 | 6 | **19** | Gastos: monto mínimo, causa obligatoria y fechas |
| [RF-04](RF04.md) | Gestionar ahorros | Yo (depurado) | 17 | 7 | **24** | Ahorros: metas, abonos y retiros mayores al saldo |
| [RF-05](RF05.md) | Gestionar imprevistos | Yo (depurado) | 14 | 6 | **20** | Imprevistos: causa, monto y fechas |
| [RF-06](RF06.md) | Gestionar fondo de emergencia | Yo (depurado) | 13 | 6 | **19** | Fondo de emergencia: retiros y reglas de saldo |
| [RF-07](RF07.md) | Gestionar deudas | Yo (depurado) | 17 | 6 | **23** | Deudas: cuotas y abonos mayores al restante |
| [RF-08](RF08.md) | Gestionar usuarios | Manuel | 4 | 1 | **5** | Permisos por rol en la gestión de usuarios |
| [RF-09](RF09.md) | Iniciar sesión | Santiago | 2 | 2 | **4** | Inicio de sesión válido y contraseña incorrecta |
| [RF-10](RF10.md) | Gestionar dependientes | David | 30 | — | **30** | Dependientes: validación, aislamiento entre cuentas y efecto sobre gastos |
| [RF-11](RF11.md) | Generar reportes financieros | Yo (depurado) | 15 | 6 | **21** | Reportes con rangos de fechas y datos vacíos |
| [RF-12](RF12.md) | Alertas y presupuesto | Santiago | 1 | 1 | **2** | Consulta de presupuesto y preferencias de alerta |
| [RF-13](RF13.md) | Notificaciones | Santiago | 2 | 2 | **4** | Contador y marcado de notificaciones como leídas |
| [RF-14](RF14.md) | Recuperar contraseña | Manuel | 5 | 3 | **8** | Recuperación con código de seis dígitos, vencido y token |
| [RF-15](RF15.md) | Gestionar categorías | David | 96 | — | **96** | Categorías: duplicados, protección de globales y uso en movimientos |
| [RF-16](RF16.md) | Cerrar sesión | David | — | 11 | **11** | Cierre de sesión: almacenamiento, atrás, recarga y otra pestaña |
| [RF-19](RF19.md) | Sincronización de movimientos desde la app móvil | David | 17 | — | **17** | Reintentos idempotentes, concurrencia y fallos a mitad de operación |
| [RF-22](RF22.md) | Consistencia de datos entre plataformas | Manuel | 1 | 1 | **2** | Consistencia de movimientos por usuario entre plataformas |
| [RF-24](RF24.md) | Exportación nativa de reportes financieros (PDF) | Yo (depurado) | 7 | 6 | **13** | Exportación PDF: datos ausentes, sesión y secciones vacías |
| [RF-25](RF25.md) | Calendario financiero (móvil) | Santiago | 1 | — | **1** | Calendario: consulta de movimientos (móvil) |
| [RF-26](RF26.md) | Gestionar presupuestos y períodos presupuestales | Yo (depurado) | 23 | 7 | **30** | Presupuestos: períodos, porcentajes y fechas |
| [RF-27](RF27.md) | Panel de control (Dashboard) | Santiago | 1 | 1 | **2** | Resumen financiero del panel y sus totales |
| [RF-28](RF28.md) | Mis movimientos e historial | Santiago | 1 | 6 | **7** | Historial de acciones y listado de movimientos |
| [RF-29](RF29.md) | Noticias e indicadores de mercado | Manuel | 4 | 2 | **6** | Noticias, paginación y TRM con respaldo |
| [RF-30](RF30.md) | Gestionar mi cuenta | Santiago | 2 | 3 | **5** | Edición de perfil, contraseñas y desactivación de cuenta |
| [RF-31](RF31.md) | Panel de administración | Santiago | 1 | 23 | **24** | Panel de administración y rutas por rol |
| [RF-32](RF32.md) | Inicio de sesión con Google | Manuel | 4 | 3 | **7** | Inicio con Google: token inválido y correo no verificado |
| | **Jest / Vitest** | | **168** | **105** | **273** | |
| | **Scripts de David** | | **143** | **11** | **154** | |

Las 9 pruebas de `test/frontend/comun/validaciones.test.js` (de 64) no se suman por RF. En los RF depurados la suite pasó de 1138 a 186 pruebas (−83.7 %).

## 5. Pruebas realizadas

Por tipo de capa:

- **Backend (Jest + Supertest).** Se monta la aplicación Express o la ruta del RF con la base de datos simulada y un JWT firmado, y se comprueba código HTTP, mensaje y que no se toque la base cuando la entrada es inválida.
- **Frontend (Vitest + Testing Library).** Se renderiza la pantalla con la API simulada y se simula el uso con errores de digitación, formularios vacíos, cancelaciones y sesión vencida.
- **Integración (David).** HTTP real con PostgreSQL temporal para dependientes, categorías e idempotencia móvil; `node:test` para el cierre de sesión.

Los escenarios de cada RF están en su anexo (columna «Tipo de caso»).

## 6. Tipos de situación cubiertos

**RF depurados** (RF-02, 03, 04, 05, 06, 07, 11, 24 y 26):

Cantidad de pruebas finales por tipo de situación y por RF:

| Tipo de error humano | RF-02 | RF-03 | RF-04 | RF-05 | RF-06 | RF-07 | RF-11 | RF-24 | RF-26 | Total |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Campo omitido o en blanco | 3 | 2 | 4 | 3 | 1 | 3 | 1 | 1 | 4 | **22** |
| Carácter indebido (texto en campo numérico) | 2 | 3 | 1 | 2 | 2 | 2 | 1 | · | · | **13** |
| Valor fuera de rango o regla de negocio | 1 | 2 | 6 | 1 | 6 | 3 | 3 | · | 4 | **26** |
| Fecha o día mal digitado / incoherente | 3 | 3 | 3 | 3 | · | 3 | 6 | · | 3 | **24** |
| Acción repetida o fuera de turno | · | · | 1 | · | 1 | 1 | · | · | 7 | **10** |
| Recurso ajeno, inexistente o sin crear | 2 | 3 | 2 | 2 | 4 | 2 | 2 | 2 | 3 | **22** |
| Sesión vencida / token manipulado | 2 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | **10** |
| Sin conexión | 1 | 1 | · | 1 | · | · | · | · | · | **3** |
| Usuario se arrepiente | 1 | 1 | 1 | 1 | · | 1 | · | · | · | **5** |
| _Flujo normal (línea base)_ | 2 | 3 | 5 | 6 | 4 | 7 | 7 | 9 | 8 | _51_ |

**RF de Manuel, Santiago y David** (clasificados en la consolidación a partir del escenario de cada prueba):

| Tipo de situación | Manuel | Santiago | David (verificaciones) |
|---|:---:|:---:|:---:|
| Acción repetida o fuera de turno | 3 | · | 24 |
| Campo omitido o en blanco | 1 | · | 12 |
| Carácter indebido (texto en campo numérico) | · | · | 24 |
| Dato mal digitado (formato o valor incorrecto) | 4 | 4 | · |
| Estado vacío (sin datos) | 2 | 5 | · |
| Fallo del servicio o de la conexión | 4 | 3 | · |
| Fecha o día mal digitado / incoherente | · | · | 1 |
| Recurso ajeno, inexistente o sin crear | · | · | 47 |
| Sesión vencida / token manipulado | 2 | 1 | 8 |
| Uso sin permisos (rol insuficiente) | 4 | 2 | · |
| Usuario se arrepiente | · | 1 | 1 |
| Valor fuera de rango o regla de negocio | · | · | 3 |
| Flujo normal (línea base) | 18 | 33 | 32 |

## 7. Resultados

| Concepto | Estado |
|---|---|
| RF depurados: pruebas conservadas sin cambios (178) | Aprobadas el 2026-11-23 |
| RF depurados: 8 pruebas de autenticación consolidadas | ⏳ por ejecutar |
| RF-02 a RF-07 (backend) | Requiere corregir [E-01](ERRORES.md#e-01) |
| Manuel (38 pruebas) | ✅ aprobadas, según su registro |
| Santiago (49 pruebas) | ✅ aprobadas, según su registro; RF-09, 12 y 25 declaran casos que no tienen código ([E-07](ERRORES.md#e-07), [E-08](ERRORES.md#e-08), [E-09](ERRORES.md#e-09)) |
| David: RF-10 (30) y RF-15 integración (46) | ✅ 76 de 76 según `rf10-rf15-integration-results.json` |
| David: RF-15 controladores (50), RF-16 (11) y RF-19 (17) | ⏳ sin resultado registrado |

> **Importante.** En esta consolidación **no se ejecutó ninguna prueba**: no se dispone del código de `Backend/` ni de `Frontend/`. Los estados «aprobadas» son los que reportó cada integrante. Tras unir la rama debe correrse la suite completa y actualizar esta sección.

## 8. Errores encontrados

Once hallazgos y dos catálogos (errores esperados y errores del desarrollo de pruebas): ver [ERRORES.md](ERRORES.md).

| ID | Severidad | Resumen |
|---|---|---|
| [E-01](ERRORES.md#e-01) | Alta | `getMovimientos` exportada pero no definida: el backend no arranca |
| [E-02](ERRORES.md#e-02) | Media | Período con `fecha_fin = fecha_inicio` (RF-26.5) |
| [E-11](ERRORES.md#e-11) | Media | Coma faltante en `SQL/supabase.sql` |
| [E-03](ERRORES.md#e-03) | Baja | La web oculta el motivo de los rechazos 4xx del backend |
| [E-04](ERRORES.md#e-04) | Baja | PDF con página en blanco y secciones sin leyenda |
| [E-05](ERRORES.md#e-05) | Baja | Cuotas «obligatorias» en el RF pero opcionales en el sistema |
| [E-07](ERRORES.md#e-07) a [E-10](ERRORES.md#e-10) | Baja | Documentación sin código (RF-09, 12, 25) y pruebas de David fuera de Jest/Vitest |
| [E-06](ERRORES.md#e-06) | Informativa | Reglas que solo se validan en la web |

## 9. Cómo ejecutar

```
# Backend (desde Backend/)
npx jest                 # todas las suites
npx jest rf03            # un RF

# Frontend (desde Frontend/)
npx vitest run                      # todas las suites
npx vitest run test/frontend/rf03   # un RF
```

Los scripts de David y la ejecución de una sola prueba se explican en el [README.md](README.md#ejecutar-una-prueba-individual).

## 10. Limitaciones

1. **Base de datos y red simuladas** en casi todas las pruebas Jest/Vitest: se verifica la lógica y el comportamiento de las pantallas, no consultas reales (salvo los scripts de David).
2. **App móvil fuera de alcance.** Las pruebas de Flutter del RF-25 no venían en el material.
3. **Sin reejecución.** Ver la nota de la sección 7.
4. **Solapamientos.** `Login.jsx`, `Mismovimientos.jsx` y `PanelUsuarios.jsx` se prueban desde dos RF con mocks distintos (RF-01/09/32, RF-22/28, RF-08/31); es cobertura complementaria, no conflicto.
5. **Versiones.** El documento de Santiago cita Jest `^29.7.0`; el resto, `^30.5.2`. Verificar el `package.json` de la rama unificada.
6. **Nombres de RF de David** (10, 15, 16, 19) inferidos de sus pruebas; falta confirmar con el documento de requisitos.

## 11. Mensajes clave para la sustentación

1. Hay pruebas para 27 requisitos, repartidas entre tres integrantes y reunidas en una sola estructura y una sola documentación.
2. Los RF depurados pasaron de 1138 a 186 pruebas sin perder los riesgos principales; los demás se mantienen completos.
3. Cada prueba responde a una situación concreta de uso (columna «Tipo de caso» de cada anexo).
4. Once hallazgos con origen y guía de corrección; incluso los de consolidación (documentación sin código, SQL con coma faltante).
5. Se dice con claridad qué está comprobado (resultados reportados) y qué falta por ejecutar.
