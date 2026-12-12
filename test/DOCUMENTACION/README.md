# AhorrApp · Pruebas automatizadas de requisitos funcionales

Índice de la documentación global de pruebas de AhorrApp: **27 requisitos funcionales** probados por cuatro integrantes (Jest en backend, Vitest en frontend web y, en el caso de David, scripts de Node). 


## Resultados

| RF | Nombre | Autor | Backend | Frontend | Total | Tipo de prueba |
|---|---|---|:---:|:---:|:---:|---|
| [RF-01](RF01.md) | Registro de usuarios | Manuel | 8 | 2 | **10** | Jest / Vitest |
| [RF-02](RF02.md) | Gestionar ingresos | Yo (depurado) | 12 | 5 | **17** | Jest / Vitest |
| [RF-03](RF03.md) | Gestionar gastos | Yo (depurado) | 13 | 6 | **19** | Jest / Vitest |
| [RF-04](RF04.md) | Gestionar ahorros | Yo (depurado) | 17 | 7 | **24** | Jest / Vitest |
| [RF-05](RF05.md) | Gestionar imprevistos | Yo (depurado) | 14 | 6 | **20** | Jest / Vitest |
| [RF-06](RF06.md) | Gestionar fondo de emergencia | Yo (depurado) | 13 | 6 | **19** | Jest / Vitest |
| [RF-07](RF07.md) | Gestionar deudas | Yo (depurado) | 17 | 6 | **23** | Jest / Vitest |
| [RF-08](RF08.md) | Gestionar usuarios | Manuel | 4 | 1 | **5** | Jest / Vitest |
| [RF-09](RF09.md) | Iniciar sesión | Santiago | 2 | 2 | **4** | Jest / Vitest |
| [RF-10](RF10.md) | Gestionar dependientes | David | 30 | — | **30** | Scripts Node (verificaciones) |
| [RF-11](RF11.md) | Generar reportes financieros | Yo (depurado) | 15 | 6 | **21** | Jest / Vitest |
| [RF-12](RF12.md) | Alertas y presupuesto | Santiago | 1 | 1 | **2** | Jest / Vitest |
| [RF-13](RF13.md) | Notificaciones | Santiago | 2 | 2 | **4** | Jest / Vitest |
| [RF-14](RF14.md) | Recuperar contraseña | Manuel | 5 | 3 | **8** | Jest / Vitest |
| [RF-15](RF15.md) | Gestionar categorías | David | 96 | — | **96** | Scripts Node (verificaciones) |
| [RF-16](RF16.md) | Cerrar sesión | David | — | 11 | **11** | Scripts Node (verificaciones) |
| [RF-19](RF19.md) | Sincronización de movimientos desde la app móvil | David | 17 | — | **17** | Scripts Node (verificaciones) |
| [RF-22](RF22.md) | Consistencia de datos entre plataformas | Manuel | 1 | 1 | **2** | Jest / Vitest |
| [RF-24](RF24.md) | Exportación nativa de reportes financieros (PDF) | Yo (depurado) | 7 | 6 | **13** | Jest / Vitest |
| [RF-25](RF25.md) | Calendario financiero (móvil) | Santiago | 1 | — | **1** | Jest / Vitest |
| [RF-26](RF26.md) | Gestionar presupuestos y períodos presupuestales | Yo (depurado) | 23 | 7 | **30** | Jest / Vitest |
| [RF-27](RF27.md) | Panel de control (Dashboard) | Santiago | 1 | 1 | **2** | Jest / Vitest |
| [RF-28](RF28.md) | Mis movimientos e historial | Santiago | 1 | 6 | **7** | Jest / Vitest |
| [RF-29](RF29.md) | Noticias e indicadores de mercado | Manuel | 4 | 2 | **6** | Jest / Vitest |
| [RF-30](RF30.md) | Gestionar mi cuenta | Santiago | 2 | 3 | **5** | Jest / Vitest |
| [RF-31](RF31.md) | Panel de administración | Santiago | 1 | 23 | **24** | Jest / Vitest |
| [RF-32](RF32.md) | Inicio de sesión con Google | Manuel | 4 | 3 | **7** | Jest / Vitest |
| | **Jest / Vitest** | | **168** | **105** | **273** | |
| | **Scripts de David** | | **143** | **11** | **154** | node / node:test |

Además, `test/frontend/comun/validaciones.test.js` (9 pruebas, antes 64) cubre las validaciones compartidas del formulario y no se suma por RF. Las filas de David con «—» no tienen pruebas en esa capa; sus 143 verificaciones de backend son: RF-10 = 30, RF-15 = 46 (integración) + 50 (controladores) y RF-19 = 17.

Última ejecución registrada: RF depurados, 2026-11-23 (suite original; el backend de RF-02 a RF-07 requiere corregir [E-01](ERRORES.md#e-01)); Manuel, sin fecha; Santiago, 2026-11-30 y 2026-12-01; David, solo el JSON de integración de RF-10 y RF-15. Nada se volvió a ejecutar en esta consolidación (no se dispone del código de `Backend/` ni `Frontend/`).

## Cómo ejecutar

```
# Backend (desde Backend/)
npx jest              # todas las suites
npx jest rf03         # un RF

# Frontend (desde Frontend/)
npx vitest run                      # todas las suites
npx vitest run test/frontend/rf03   # un RF
```

Los scripts de David (RF-10, RF-15, RF-16 y RF-19) **no corren con Jest ni Vitest**; ver [Scripts de David](#scripts-de-david).

Estructura (las pruebas viven fuera de `Backend/` y `Frontend/`, en `test/`):

```
test/
├── backend/        rf01 … rf32       (Jest + Supertest)
│                   rf10-rf15-rf19/   (scripts Node de David)
├── frontend/       rf01 … rf32, comun/, helpers/   (Vitest + Testing Library)
│                   rf16/             (node:test de David)
├── _descartadas/   pruebas_descartadas_backend.js · pruebas_descartadas_frontend.jsx
└── DOCUMENTACION/  README.md · INFORME.md · ERRORES.md · DESCARTADAS.md · RF01.md … RF32.md
```

## Ejecutar una prueba individual

Cada fila de la tabla ejecuta **una sola prueba**. El filtro `-t "texto"` hace que Jest/Vitest corran solo las pruebas cuyo nombre coincide con ese texto (admite expresiones regulares; los caracteres especiales de los nombres se reemplazaron por `.` para que el comando se pueda copiar tal cual).

| Capa | Ejecutar desde | Plantilla |
|---|---|---|
| Backend (Jest) | `Backend/` | `npx jest rfNN -t "texto del nombre"` |
| Frontend (Vitest) | `Frontend/` | `npx vitest run test/frontend/rfNN -t "texto del nombre"` |

Otras formas de ejecutar:

| Qué ejecutar | Comando |
|---|---|
| Todo un RF del backend | `npx jest rf02` |
| Todo un RF del frontend | `npx vitest run test/frontend/rf02` |
| Un archivo concreto | `npx jest ingresos` · `npx vitest run test/frontend/rf02/ingresos.test.jsx` |
| Ver el nombre de cada prueba que corre | `npx jest rf02 --verbose` · `npx vitest run test/frontend/rf02 --reporter=verbose` |

Los comandos funcionan igual en PowerShell, CMD y Bash. Si una prueba no se ejecuta ("no tests found"), revisa que estás en la carpeta correcta y que copiaste el comando completo.

### Tabla de pruebas de los RF depurados (195)

| RF | Capa | ID | Qué hace | Comando |
|---|---|---|---|---|
| RF-02 · Gestionar ingresos | Backend | B-02-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf02 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-02 · Gestionar ingresos | Backend | B-02-02 | [POST] crea el ingreso con datos completos → 201 y transacción confirmada | `npx jest rf02 -t "crea el ingreso con datos completos → 201 y transacción confirmada"` |
| RF-02 · Gestionar ingresos | Backend | B-02-03 | [POST] monto vacío → 400 sin abrir conexión a la BD | `npx jest rf02 -t "monto vacío"` |
| RF-02 · Gestionar ingresos | Backend | B-02-04 | [POST] monto no numérico → 400 sin abrir conexión a la BD | `npx jest rf02 -t "monto no numérico"` |
| RF-02 · Gestionar ingresos | Backend | B-02-05 | [POST] fecha con formato incorrecto → 400 sin abrir conexión a la BD | `npx jest rf02 -t "fecha con formato incorrecto"` |
| RF-02 · Gestionar ingresos | Backend | B-02-06 | [GET] devuelve el listado y filtra por el usuario del token | `npx jest rf02 -t "devuelve el listado y filtra por el usuario del token"` |
| RF-02 · Gestionar ingresos | Backend | B-02-07 | [PUT] ingreso inexistente o de otro usuario → 404 y no recalcula | `npx jest rf02 -t "ingreso inexistente o de otro usuario → 404 y no recalcula"` |
| RF-02 · Gestionar ingresos | Backend | B-02-08 | [PUT] monto ausente → 400 sin consultar la BD | `npx jest rf02 -t "monto ausente → 400 sin consultar la BD"` |
| RF-02 · Gestionar ingresos | Backend | B-02-09 | [PUT] fecha inválida → 400 sin consultar la BD | `npx jest rf02 -t "fecha inválida → 400 sin consultar la BD"` |
| RF-02 · Gestionar ingresos | Backend | B-02-10 | [DELETE] elimina un ingreso propio → 200, borra en orden y confirma la transacción | `npx jest rf02 -t "elimina un ingreso propio → 200, borra en orden y confirma la transacción"` |
| RF-02 · Gestionar ingresos | Backend | B-02-11 | [DELETE] ingreso inexistente o de otro usuario → 404, ROLLBACK y sin DELETE | `npx jest rf02 -t "ingreso inexistente o de otro usuario → 404, ROLLBACK y sin DELETE"` |
| RF-02 · Gestionar ingresos | Backend | B-02-12 | [DELETE] id de ruta inválido (abc) → 400 sin abrir conexión | `npx jest rf02 -t "id de ruta inválido .abc. → 400 sin abrir conexión"` |
| RF-02 · Gestionar ingresos | Frontend | F-02-01 | Registrar: el campo monto es obligatorio → 'El monto es obligatorio' y no envía | `npx vitest run test/frontend/rf02 -t "el campo monto es obligatorio → 'El monto es obligatorio' y no envía"` |
| RF-02 · Gestionar ingresos | Frontend | F-02-02 | Registrar: monto negativo → error y no envía | `npx vitest run test/frontend/rf02 -t "RF-02.1 monto negativo → error y no envía"` |
| RF-02 · Gestionar ingresos | Frontend | F-02-03 | Registrar: fecha futura → 'La fecha no puede ser futura' | `npx vitest run test/frontend/rf02 -t "fecha futura → 'La fecha no puede ser futura'"` |
| RF-02 · Gestionar ingresos | Frontend | F-02-04 | Registrar: sin conexión → 'Error al conectar con el servidor' | `npx vitest run test/frontend/rf02 -t "sin conexión → 'Error al conectar con el servidor'"` |
| RF-02 · Gestionar ingresos | Frontend | F-02-05 | Eliminar: Cancelar no elimina nada | `npx vitest run test/frontend/rf02 -t "Cancelar no elimina nada"` |
| RF-03 · Gestionar gastos | Backend | B-03-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf03 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-03 · Gestionar gastos | Backend | B-03-02 | [POST] crea el gasto con datos completos → 201 y transacción confirmada | `npx jest rf03 -t "crea el gasto con datos completos → 201 y transacción confirmada"` |
| RF-03 · Gestionar gastos | Backend | B-03-03 | [POST] el mínimo de 50 NO se exige en el backend (solo en el formulario web) | `npx jest rf03 -t "RF-03.2 · el mínimo de 50 NO se exige en el backend .solo en el formulario web."` |
| RF-03 · Gestionar gastos | Backend | B-03-04 | [POST] monto vacío → 400 sin abrir conexión a la BD | `npx jest rf03 -t "monto vacío"` |
| RF-03 · Gestionar gastos | Backend | B-03-05 | [POST] monto no numérico → 400 sin abrir conexión a la BD | `npx jest rf03 -t "RF-03.1 · validaciones → 400 sin abrir conexión a la BD monto no numérico"` |
| RF-03 · Gestionar gastos | Backend | B-03-06 | [POST] categoría inexistente (FK 23503) → 400 con ROLLBACK | `npx jest rf03 -t "RF-03.3 · categoría inexistente .FK 23503. → 400 con ROLLBACK"` |
| RF-03 · Gestionar gastos | Backend | B-03-07 | [GET] devuelve el listado del usuario ordenado por fecha descendente | `npx jest rf03 -t "devuelve el listado del usuario ordenado por fecha descendente"` |
| RF-03 · Gestionar gastos | Backend | B-03-08 | [PUT] gasto inexistente o de otro usuario → 404 y no evalúa el umbral | `npx jest rf03 -t "gasto inexistente o de otro usuario → 404 y no evalúa el umbral"` |
| RF-03 · Gestionar gastos | Backend | B-03-09 | [PUT] monto no numérico → 400 sin consultar la BD | `npx jest rf03 -t "monto no numérico → 400 sin consultar la BD"` |
| RF-03 · Gestionar gastos | Backend | B-03-10 | [PUT] fecha inválida → 400 sin consultar la BD | `npx jest rf03 -t "fecha inválida → 400 sin consultar la BD"` |
| RF-03 · Gestionar gastos | Backend | B-03-11 | [DELETE] gasto propio → 200; borra gastos → salida → movimientos y confirma | `npx jest rf03 -t "gasto propio → 200; borra gastos → salida → movimientos y confirma"` |
| RF-03 · Gestionar gastos | Backend | B-03-12 | [DELETE] gasto inexistente o de otro usuario → 404, ROLLBACK y no borra nada | `npx jest rf03 -t "gasto inexistente o de otro usuario → 404, ROLLBACK y no borra nada"` |
| RF-03 · Gestionar gastos | Backend | B-03-13 | [DELETE] id de ruta inválido (abc) → 400 sin abrir conexión | `npx jest rf03 -t "id de ruta inválido .abc. → 400 sin abrir conexión"` |
| RF-03 · Gestionar gastos | Frontend | F-03-01 | Registrar gasto: monto vacío → 'El monto es obligatorio' y no envía nada | `npx vitest run test/frontend/rf03 -t "RF-03.2 · monto vacío → 'El monto es obligatorio' y no envía nada"` |
| RF-03 · Gestionar gastos | Frontend | F-03-02 | Registrar gasto: monto 49 (menor al mínimo) → error y no envía | `npx vitest run test/frontend/rf03 -t "RF-03.2 monto 49 .menor al mínimo. → error y no envía"` |
| RF-03 · Gestionar gastos | Frontend | F-03-03 | Registrar gasto: una fecha futura → 'La fecha no puede ser futura' | `npx vitest run test/frontend/rf03 -t "una fecha futura → 'La fecha no puede ser futura'"` |
| RF-03 · Gestionar gastos | Frontend | F-03-04 | Registrar gasto: registro exitoso: confirma con un aviso, revisa alertas, cierra el modal y recarga el listado | `npx vitest run test/frontend/rf03 -t "registro exitoso: confirma con un aviso, revisa alertas, cierra el modal y recarga el listado"` |
| RF-03 · Gestionar gastos | Frontend | F-03-05 | Registrar gasto: si falla la conexión, informa 'Error al conectar con el servidor' | `npx vitest run test/frontend/rf03 -t "si falla la conexión, informa 'Error al conectar con el servidor'"` |
| RF-03 · Gestionar gastos | Frontend | F-03-06 | Eliminar gasto: Cancelar en la confirmación no elimina nada | `npx vitest run test/frontend/rf03 -t "Cancelar en la confirmación no elimina nada"` |
| RF-04 · Gestionar ahorros | Backend | B-04-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf04 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-04 · Gestionar ahorros | Backend | B-04-02 | [POST] crea la meta con datos completos → 201 y transacción confirmada | `npx jest rf04 -t "crea la meta con datos completos → 201 y transacción confirmada"` |
| RF-04 · Gestionar ahorros | Backend | B-04-03 | [POST] monto objetivo vacío → 400 sin abrir conexión a la BD | `npx jest rf04 -t "RF-04.1 monto objetivo vacío"` |
| RF-04 · Gestionar ahorros | Backend | B-04-04 | [POST] nombre de meta solo espacios → 400 sin abrir conexión a la BD | `npx jest rf04 -t "nombre de meta solo espacios"` |
| RF-04 · Gestionar ahorros | Backend | B-04-05 | [POST] fecha meta inválida → 400 sin abrir conexión a la BD | `npx jest rf04 -t "fecha meta inválida"` |
| RF-04 · Gestionar ahorros | Backend | B-04-06 | [GET] devuelve las metas del usuario con su monto acumulado | `npx jest rf04 -t "devuelve las metas del usuario con su monto acumulado"` |
| RF-04 · Gestionar ahorros | Backend | B-04-07 | [PUT] el nuevo monto objetivo no puede ser menor al acumulado → 400 | `npx jest rf04 -t "RF-04.1 · el nuevo monto objetivo no puede ser menor al acumulado → 400"` |
| RF-04 · Gestionar ahorros | Backend | B-04-08 | [PUT] fecha meta anterior a fecha de registro → 400 sin consultar la BD | `npx jest rf04 -t "RF-04.5 fecha meta anterior a fecha de registro → 400 sin consultar la BD"` |
| RF-04 · Gestionar ahorros | Backend | B-04-09 | [DELETE] meta propia → 200; borra ahorros → entrada → movimientos y recalcula umbral | `npx jest rf04 -t "meta propia → 200; borra ahorros → entrada → movimientos y recalcula umbral"` |
| RF-04 · Gestionar ahorros | Backend | B-04-10 | [DELETE] meta inexistente o de otro usuario → 404 y ROLLBACK | `npx jest rf04 -t "RF-04 · Eliminar meta .DELETE /api/movimientos/ahorros/:id. meta inexistente o de otro usuario → 404 y ROLLBACK"` |
| RF-04 · Gestionar ahorros | Backend | B-04-11 | [PATCH] abono válido → 200, registra el abono y recalcula el acumulado | `npx jest rf04 -t "RF-04.6 · abono válido → 200, registra el abono y recalcula el acumulado"` |
| RF-04 · Gestionar ahorros | Backend | B-04-12 | [PATCH] abono mayor al monto restante → 400 con el máximo permitido y ROLLBACK | `npx jest rf04 -t "RF-04.3 · abono mayor al monto restante → 400 con el máximo permitido y ROLLBACK"` |
| RF-04 · Gestionar ahorros | Backend | B-04-13 | [PATCH] meta ya alcanzada → 400 y no registra el abono | `npx jest rf04 -t "RF-04.4 · meta ya alcanzada → 400 y no registra el abono"` |
| RF-04 · Gestionar ahorros | Backend | B-04-14 | [PATCH] meta inexistente o de otro usuario → 404 y ROLLBACK | `npx jest rf04 -t "RF-04 · Registrar abono .PATCH /api/movimientos/ahorros/:id/abonar. meta inexistente o de otro usuario → 404 y ROLLBACK"` |
| RF-04 · Gestionar ahorros | Backend | B-04-15 | [PATCH] monto negativo → 400 sin abrir conexión | `npx jest rf04 -t "RF-04.2 monto negativo → 400 sin abrir conexión"` |
| RF-04 · Gestionar ahorros | Backend | B-04-16 | [PATCH] monto no numérico → 400 sin abrir conexión | `npx jest rf04 -t "monto no numérico → 400 sin abrir conexión"` |
| RF-04 · Gestionar ahorros | Backend | B-04-17 | [GET] devuelve los abonos del usuario, del más reciente al más antiguo | `npx jest rf04 -t "devuelve los abonos del usuario, del más reciente al más antiguo"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-01 | Crear meta: monto objetivo vacío → 'El monto es obligatorio' | `npx vitest run test/frontend/rf04 -t "RF-04.1 · monto objetivo vacío → 'El monto es obligatorio'"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-02 | Crear meta: nombre de meta vacío → error y no envía | `npx vitest run test/frontend/rf04 -t "nombre de meta vacío → error y no envía"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-03 | Crear meta: fecha meta anterior a la de registro → error y no envía | `npx vitest run test/frontend/rf04 -t "RF-04.5 fecha meta anterior a la de registro → error y no envía"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-04 | Registrar abono: negativo → error y no llama al servidor | `npx vitest run test/frontend/rf04 -t "RF-04.2 negativo → error y no llama al servidor"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-05 | Registrar abono: mayor al cupo disponible → error y no llama al servidor | `npx vitest run test/frontend/rf04 -t "RF-04.3 mayor al cupo disponible → error y no llama al servidor"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-06 | Registrar abono: OBSERVACIÓN: si el backend rechaza el abono (HTTP 400), la web muestra un mensaje genérico | `npx vitest run test/frontend/rf04 -t "OBSERVACIÓN · si el backend rechaza el abono .HTTP 400., la web muestra un mensaje genérico"` |
| RF-04 · Gestionar ahorros | Frontend | F-04-07 | Eliminar meta: Cancelar no elimina nada | `npx vitest run test/frontend/rf04 -t "Cancelar no elimina nada"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf05 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-02 | [POST] crea el imprevisto con datos completos → 201 y transacción confirmada | `npx jest rf05 -t "crea el imprevisto con datos completos → 201 y transacción confirmada"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-03 | [POST] monto vacío → 400 sin abrir conexión a la BD | `npx jest rf05 -t "monto vacío"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-04 | [POST] monto no numérico → 400 sin abrir conexión a la BD | `npx jest rf05 -t "RF-05.1 · validaciones → 400 sin abrir conexión a la BD monto no numérico"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-05 | [POST] fecha con formato incorrecto → 400 sin abrir conexión a la BD | `npx jest rf05 -t "fecha con formato incorrecto"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-06 | [POST] registrar un imprevisto no toca las tablas de ahorros | `npx jest rf05 -t "RF-05.5 · registrar un imprevisto no toca las tablas de ahorros"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-07 | [GET] devuelve el listado del usuario con categoría y dependiente | `npx jest rf05 -t "devuelve el listado del usuario con categoría y dependiente"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-08 | [PUT] imprevisto inexistente o de otro usuario → 404 y no reevalúa | `npx jest rf05 -t "imprevisto inexistente o de otro usuario → 404 y no reevalúa"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-09 | [PUT] monto no numérico → 400 sin consultar la BD | `npx jest rf05 -t "monto no numérico → 400 sin consultar la BD"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-10 | [PUT] fecha inválida → 400 sin consultar la BD | `npx jest rf05 -t "fecha inválida → 400 sin consultar la BD"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-11 | [DELETE] imprevisto propio → 200; borra imprevistos → salida → movimientos | `npx jest rf05 -t "imprevisto propio → 200; borra imprevistos → salida → movimientos"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-12 | [DELETE] imprevisto inexistente o de otro usuario → 404, ROLLBACK y sin borrados | `npx jest rf05 -t "imprevisto inexistente o de otro usuario → 404, ROLLBACK y sin borrados"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-13 | verificarUmbralImprevistos (umbral del 85 %): consumo del 85 % → crea la alerta de presupuesto | `npx jest rf05 -t "consumo del 85 % → crea la alerta de presupuesto"` |
| RF-05 · Gestionar imprevistos | Backend | B-05-14 | verificarUmbralImprevistos (umbral del 85 %): consumo del 84,9 % → no alerta | `npx jest rf05 -t "consumo del 84,9 % → no alerta"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-01 | Registrar: el campo monto es obligatorio → 'El monto es obligatorio' y no envía | `npx vitest run test/frontend/rf05 -t "el campo monto es obligatorio → 'El monto es obligatorio' y no envía"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-02 | Registrar: monto negativo → error y no envía | `npx vitest run test/frontend/rf05 -t "RF-05.1 monto negativo → error y no envía"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-03 | Registrar: causa vacía → error y no envía | `npx vitest run test/frontend/rf05 -t "causa vacía → error y no envía"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-04 | Registrar: fecha futura → 'La fecha no puede ser futura' | `npx vitest run test/frontend/rf05 -t "fecha futura → 'La fecha no puede ser futura'"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-05 | Registrar: sin conexión → 'Error al conectar con el servidor' | `npx vitest run test/frontend/rf05 -t "sin conexión → 'Error al conectar con el servidor'"` |
| RF-05 · Gestionar imprevistos | Frontend | F-05-06 | Eliminar: Cancelar no elimina nada | `npx vitest run test/frontend/rf05 -t "Cancelar no elimina nada"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf06 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-02 | [GET] devuelve la meta y el saldo calculado a partir de los movimientos (RF-06.5) | `npx jest rf06 -t "devuelve la meta y el saldo calculado a partir de los movimientos .RF-06.5."` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-03 | [GET] usuario sin fondo → 404 con mensaje claro | `npx jest rf06 -t "usuario sin fondo → 404 con mensaje claro"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-04 | [POST] meta negativa → 400 sin consultar la BD | `npx jest rf06 -t "RF-06.2 meta negativa → 400 sin consultar la BD"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-05 | [POST] meta no numérica → 400 sin consultar la BD | `npx jest rf06 -t "meta no numérica → 400 sin consultar la BD"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-06 | [POST] el usuario ya tiene fondo (UNIQUE 23505) → 409 | `npx jest rf06 -t "RF-06.1 · el usuario ya tiene fondo .UNIQUE 23505. → 409"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-07 | [PUT] meta vacía → 400 sin consultar la BD | `npx jest rf06 -t "meta vacía → 400 sin consultar la BD"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-08 | [POST] aporte válido → 201, registra el movimiento 'aporte' y confirma | `npx jest rf06 -t "RF-06.3 · aporte válido → 201, registra el movimiento 'aporte' y confirma"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-09 | [POST] monto negativo → 400 sin abrir conexión | `npx jest rf06 -t "RF-06.3 monto negativo → 400 sin abrir conexión"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-10 | [POST] monto no numérico → 400 sin abrir conexión | `npx jest rf06 -t "monto no numérico → 400 sin abrir conexión"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-11 | [POST] retiro mayor al saldo → 400, ROLLBACK y no registra nada | `npx jest rf06 -t "RF-06.4 · retiro mayor al saldo → 400, ROLLBACK y no registra nada"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-12 | [POST] fondo sin saldo (0) → cualquier retiro se rechaza | `npx jest rf06 -t "fondo sin saldo .0. → cualquier retiro se rechaza"` |
| RF-06 · Gestionar fondo de emergencia | Backend | B-06-13 | [GET] devuelve aportes y retiros del usuario, del más reciente al más antiguo | `npx jest rf06 -t "devuelve aportes y retiros del usuario, del más reciente al más antiguo"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-01 | Usuario sin fondo → crear fondo: meta vacía → 'La meta es obligatorio' y no llama al servidor | `npx vitest run test/frontend/rf06 -t "RF-06.2 · meta vacía → 'La meta es obligatorio' y no llama al servidor"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-02 | Usuario sin fondo → crear fondo: meta negativa → error y no llama al servidor | `npx vitest run test/frontend/rf06 -t "RF-06.2 · meta negativa → error y no llama al servidor"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-03 | Usuario sin fondo → crear fondo: OBSERVACIÓN: si el backend responde 409 (ya existe), la web muestra un mensaje genérico → crear fondo | `npx vitest run test/frontend/rf06 -t "OBSERVACIÓN · si el backend responde 409 .ya existe., la web muestra un mensaje genérico"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-04 | Registrar aporte: monto -100 → 'El monto debe ser mayor a 0' | `npx vitest run test/frontend/rf06 -t "RF-06.3 · monto -100 → 'El monto debe ser mayor a 0'"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-05 | Registrar retiro: retiro mayor al saldo → 'El retiro no puede ser mayor al saldo disponible' sin llamar al servidor | `npx vitest run test/frontend/rf06 -t "RF-06.4 · retiro mayor al saldo → 'El retiro no puede ser mayor al saldo disponible' sin llamar al servidor"` |
| RF-06 · Gestionar fondo de emergencia | Frontend | F-06-06 | Registrar retiro: con saldo 0 el botón 'Retirar' está deshabilitado | `npx vitest run test/frontend/rf06 -t "con saldo 0 el botón 'Retirar' está deshabilitado"` |
| RF-07 · Gestionar deudas | Backend | B-07-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf07 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-07 · Gestionar deudas | Backend | B-07-02 | [POST] crea la deuda con datos completos → 201 y transacción confirmada | `npx jest rf07 -t "crea la deuda con datos completos → 201 y transacción confirmada"` |
| RF-07 · Gestionar deudas | Backend | B-07-03 | [POST] fuente solo espacios → 400 sin abrir conexión a la BD | `npx jest rf07 -t "RF-07.1 fuente solo espacios"` |
| RF-07 · Gestionar deudas | Backend | B-07-04 | [POST] cuotas no numéricas → 400 sin abrir conexión a la BD | `npx jest rf07 -t "RF-07.3 cuotas no numéricas"` |
| RF-07 · Gestionar deudas | Backend | B-07-05 | [POST] fecha de inicio inválida → 400 sin abrir conexión a la BD | `npx jest rf07 -t "fecha de inicio inválida"` |
| RF-07 · Gestionar deudas | Backend | B-07-06 | [GET] devuelve las deudas del usuario con cuotas y estado | `npx jest rf07 -t "devuelve las deudas del usuario con cuotas y estado"` |
| RF-07 · Gestionar deudas | Backend | B-07-07 | [PUT] cuotas pagadas mayores al total → 400 sin actualizar | `npx jest rf07 -t "RF-07.4 · cuotas pagadas mayores al total → 400 sin actualizar"` |
| RF-07 · Gestionar deudas | Backend | B-07-08 | [PUT] deuda inexistente o de otro usuario → 404 | `npx jest rf07 -t "RF-07 · Modificar deuda .PUT /api/movimientos/deudas/:id. deuda inexistente o de otro usuario → 404"` |
| RF-07 · Gestionar deudas | Backend | B-07-09 | [PUT] fecha de fin anterior a la de inicio → 400 sin consultar la BD | `npx jest rf07 -t "RF-07.7 fecha de fin anterior a la de inicio → 400 sin consultar la BD"` |
| RF-07 · Gestionar deudas | Backend | B-07-10 | [DELETE] deuda propia → 200; borra deudas → salida → movimientos y recalcula el umbral | `npx jest rf07 -t "deuda propia → 200; borra deudas → salida → movimientos y recalcula el umbral"` |
| RF-07 · Gestionar deudas | Backend | B-07-11 | [DELETE] deuda inexistente o de otro usuario → 404, ROLLBACK y sin borrados | `npx jest rf07 -t "deuda inexistente o de otro usuario → 404, ROLLBACK y sin borrados"` |
| RF-07 · Gestionar deudas | Backend | B-07-12 | [PATCH] una cuota = monto ÷ cuotas totales; actualiza cuotas pagadas | `npx jest rf07 -t "RF-07.8 · una cuota = monto ÷ cuotas totales; actualiza cuotas pagadas"` |
| RF-07 · Gestionar deudas | Backend | B-07-13 | [PATCH] deuda ya pagada → 409 y no registra el pago | `npx jest rf07 -t "RF-07.6 · deuda ya pagada → 409 y no registra el pago"` |
| RF-07 · Gestionar deudas | Backend | B-07-14 | [PATCH] pagar más cuotas de las que quedan → 400 indicando las pendientes | `npx jest rf07 -t "RF-07.4 · pagar más cuotas de las que quedan → 400 indicando las pendientes"` |
| RF-07 · Gestionar deudas | Backend | B-07-15 | [PATCH] cuotas = 0 (menos de una cuota) → 400 sin abrir conexión | `npx jest rf07 -t "RF-07.5 cuotas = 0 .menos de una cuota. → 400 sin abrir conexión"` |
| RF-07 · Gestionar deudas | Backend | B-07-16 | [PATCH] cuotas no numéricas → 400 sin abrir conexión | `npx jest rf07 -t "cuotas no numéricas → 400 sin abrir conexión"` |
| RF-07 · Gestionar deudas | Backend | B-07-17 | [GET] devuelve los pagos del usuario, del más reciente al más antiguo | `npx jest rf07 -t "devuelve los pagos del usuario, del más reciente al más antiguo"` |
| RF-07 · Gestionar deudas | Frontend | F-07-01 | Registrar deuda: monto vacío → 'El monto es obligatorio' | `npx vitest run test/frontend/rf07 -t "RF-07.2 · monto vacío → 'El monto es obligatorio'"` |
| RF-07 · Gestionar deudas | Frontend | F-07-02 | Registrar deuda: fuente vacía → error y no envía | `npx vitest run test/frontend/rf07 -t "RF-07.1 fuente vacía → error y no envía"` |
| RF-07 · Gestionar deudas | Frontend | F-07-03 | Registrar deuda: fecha de fin anterior a la de inicio → error y no envía | `npx vitest run test/frontend/rf07 -t "RF-07.7 fecha de fin anterior a la de inicio → error y no envía"` |
| RF-07 · Gestionar deudas | Frontend | F-07-04 | Pagar cuotas: más cuotas de las pendientes (10 > 9) → error y no llama al servidor | `npx vitest run test/frontend/rf07 -t "RF-07.4 más cuotas de las pendientes .10 > 9. → error y no llama al servidor"` |
| RF-07 · Gestionar deudas | Frontend | F-07-05 | Pagar cuotas: OBSERVACIÓN: si el backend rechaza el pago (HTTP 4xx), la web muestra un mensaje genérico | `npx vitest run test/frontend/rf07 -t "OBSERVACIÓN · si el backend rechaza el pago .HTTP 4xx., la web muestra un mensaje genérico"` |
| RF-07 · Gestionar deudas | Frontend | F-07-06 | Eliminar deuda: Cancelar no elimina nada | `npx vitest run test/frontend/rf07 -t "Cancelar no elimina nada"` |
| RF-11 · Generar reportes financieros | Backend | B-11-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf11 -t "sesión vencida o token manipulado: todos los reportes responden 401 sin consultar la BD"` |
| RF-11 · Generar reportes financieros | Backend | B-11-02 | [GET] sin parámetros → 400 sin consultar la BD | `npx jest rf11 -t "sin parámetros → 400 sin consultar la BD"` |
| RF-11 · Generar reportes financieros | Backend | B-11-03 | [GET] formato incorrecto (DD/MM/AAAA) → 400 sin consultar la BD | `npx jest rf11 -t "formato incorrecto .DD/MM/AAAA. → 400 sin consultar la BD"` |
| RF-11 · Generar reportes financieros | Backend | B-11-04 | [GET] inicio posterior al fin → 400 sin consultar la BD | `npx jest rf11 -t "inicio posterior al fin → 400 sin consultar la BD"` |
| RF-11 · Generar reportes financieros | Backend | B-11-05 | [GET] consolida todos los módulos en el rango y calcula el balance | `npx jest rf11 -t "consolida todos los módulos en el rango y calcula el balance"` |
| RF-11 · Generar reportes financieros | Backend | B-11-06 | [GET] sin información registrada todas las secciones salen en 0 (no falla) | `npx jest rf11 -t "RF-11.6 · sin información registrada todas las secciones salen en 0 .no falla."` |
| RF-11 · Generar reportes financieros | Backend | B-11-07 | [GET] devuelve el rango consultado y los datos agregados | `npx jest rf11 -t "devuelve el rango consultado y los datos agregados"` |
| RF-11 · Generar reportes financieros | Backend | B-11-08 | Distribuciones por categoría, dependiente y fuente: los gastos sin categoría se agrupan como 'Sin categoría' (id 0) | `npx jest rf11 -t "los gastos sin categoría se agrupan como 'Sin categoría' .id 0."` |
| RF-11 · Generar reportes financieros | Backend | B-11-09 | [GET] usuario sin fondo → 404 (el informe completo lo tolera, ver RF-11.5) | `npx jest rf11 -t "usuario sin fondo → 404 .el informe completo lo tolera, ver RF-11.5."` |
| RF-11 · Generar reportes financieros | Backend | B-11-10 | [GET] calcula el cumplimiento por meta y el consolidado | `npx jest rf11 -t "calcula el cumplimiento por meta y el consolidado"` |
| RF-11 · Generar reportes financieros | Backend | B-11-11 | [GET] compara lo planeado con lo ejecutado por módulo usando las fechas del período | `npx jest rf11 -t "compara lo planeado con lo ejecutado por módulo usando las fechas del período"` |
| RF-11 · Generar reportes financieros | Backend | B-11-12 | [GET] período inexistente o de otro usuario → 404 | `npx jest rf11 -t "período inexistente o de otro usuario → 404"` |
| RF-11 · Generar reportes financieros | Backend | B-11-13 | [GET] id_periodo inválido (abc) → 400 sin consultar la BD | `npx jest rf11 -t "id_periodo inválido .abc. → 400 sin consultar la BD"` |
| RF-11 · Generar reportes financieros | Backend | B-11-14 | [GET] un rango mayor a 1830 días → 400 (protege la BD) y no consulta | `npx jest rf11 -t "un rango mayor a 1830 días → 400 .protege la BD. y no consulta"` |
| RF-11 · Generar reportes financieros | Backend | B-11-15 | Los reportes son de solo lectura: los reportes solo se exponen por GET (POST/PUT/DELETE → 404) | `npx jest rf11 -t "los reportes solo se exponen por GET .POST/PUT/DELETE → 404."` |
| RF-11 · Generar reportes financieros | Frontend | F-11-01 | obtenerInformeCompleto: si una sección falla (fondo sin crear → 404), esa sección queda null y el resto se genera | `npx vitest run test/frontend/rf11 -t "RF-11.5 · si una sección falla .fondo sin crear → 404., esa sección queda null y el resto se genera"` |
| RF-11 · Generar reportes financieros | Frontend | F-11-02 | Página de reportes: sin fechas → pide seleccionar inicio y fin y no consulta nada | `npx vitest run test/frontend/rf11 -t "RF-11.2 · sin fechas → pide seleccionar inicio y fin y no consulta nada"` |
| RF-11 · Generar reportes financieros | Frontend | F-11-03 | Página de reportes: fecha de inicio posterior a la de fin → error y no consulta | `npx vitest run test/frontend/rf11 -t "RF-11.2 · fecha de inicio posterior a la de fin → error y no consulta"` |
| RF-11 · Generar reportes financieros | Frontend | F-11-04 | Página de reportes: rango mayor a 5 años (1830 días) → error y no consulta | `npx vitest run test/frontend/rf11 -t "rango mayor a 5 años .1830 días. → error y no consulta"` |
| RF-11 · Generar reportes financieros | Frontend | F-11-05 | Página de reportes: aunque falte el fondo de emergencia, el informe se muestra | `npx vitest run test/frontend/rf11 -t "RF-11.5 · aunque falte el fondo de emergencia, el informe se muestra"` |
| RF-11 · Generar reportes financieros | Frontend | F-11-06 | Página de reportes: 'Descargar PDF' está deshabilitado hasta consultar el informe | `npx vitest run test/frontend/rf11 -t "'Descargar PDF' está deshabilitado hasta consultar el informe"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-01 | Cada sección del PDF recibe los datos que necesita del backend: sección «portada y resumen» (GET /resumen) → 200 con los campos espe… | `npx jest rf24 -t "sección «portada y resumen» .GET /resumen. → 200 con los campos esperados"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-02 | Cada sección del PDF recibe los datos que necesita del backend: sección «evolución» (GET /evolucion) → 200 con los campos esperados | `npx jest rf24 -t "sección «evolución» .GET /evolucion. → 200 con los campos esperados"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-03 | Cada sección del PDF recibe los datos que necesita del backend: sección «presupuesto» (GET /presupuesto/:id_periodo) → incluye plane… | `npx jest rf24 -t "sección «presupuesto» .GET /presupuesto/:id_periodo. → incluye planeado, ejecutado y saldo"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-04 | RF-24.5 / RF-24.6 · Secciones sin datos no rompen el informe: usuario sin fondo de emergencia: el reporte del rango responde 404 con… | `npx jest rf24 -t "usuario sin fondo de emergencia: el reporte del rango responde 404 controlado .el PDF lo marca como no disponible."` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-05 | RF-24.5 / RF-24.6 · Secciones sin datos no rompen el informe: un fallo de una sección es independiente: otra sección sigue respondiendo | `npx jest rf24 -t "un fallo de una sección es independiente: otra sección sigue respondiendo"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-06 | Precondiciones: sin sesión (token ausente) ningún dato se entrega → 401 | `npx jest rf24 -t "sin sesión .token ausente. ningún dato se entrega → 401"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Backend | B-24-07 | Precondiciones: RF-24 · el backend no almacena nada al generar el reporte (solo lecturas) | `npx jest rf24 -t "RF-24 · el backend no almacena nada al generar el reporte .solo lecturas."` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-01 | Generación del documento: sin información → lanza 'No existe información para generar el informe.' y no crea documento | `npx vitest run test/frontend/rf24 -t "sin información → lanza 'No existe información para generar el informe.' y no crea documento"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-02 | Informes parciales o sin datos: OBSERVACIÓN: al omitir el presupuesto igual se añade su página: queda una página en blanco (solo pie) | `npx vitest run test/frontend/rf24 -t "OBSERVACIÓN · al omitir el presupuesto igual se añade su página: queda una página en blanco .solo pie."` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-03 | Informes parciales o sin datos: sin fondo de emergencia (secciones en null) genera el PDF igualmente | `npx vitest run test/frontend/rf24 -t "RF-24.6 · sin fondo de emergencia .secciones en null. genera el PDF igualmente"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-04 | Informes parciales o sin datos: la sección «fondoEmergencia» en null no rompe la generación | `npx vitest run test/frontend/rf24 -t "la sección «fondoEmergencia» en null no rompe la generación"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-05 | Informes parciales o sin datos: la sección «presupuesto» en null no rompe la generación | `npx vitest run test/frontend/rf24 -t "la sección «presupuesto» en null no rompe la generación"` |
| RF-24 · Exportación nativa de reportes financieros (PDF) | Frontend | F-24-06 | Informes parciales o sin datos: todas las secciones en null: se genera igualmente la portada | `npx vitest run test/frontend/rf24 -t "todas las secciones en null: se genera igualmente la portada"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-01 | Token ausente o falso en todas las rutas: responde 401 sin tocar la BD | `npx jest rf26 -t "sesión vencida o token manipulado: todas las rutas responden 401 sin tocar la BD"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-02 | [POST] crea el perfil con datos válidos → 201, inactivo y asociado al usuario | `npx jest rf26 -t "crea el perfil con datos válidos → 201, inactivo y asociado al usuario"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-03 | [POST] día 32 → 400 sin consultar la BD | `npx jest rf26 -t "día 32 → 400 sin consultar la BD"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-04 | [POST] suma 99 → 400 con la suma actual en el mensaje | `npx jest rf26 -t "suma 99 → 400 con la suma actual en el mensaje"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-05 | [POST] nombre solo espacios → 400 | `npx jest rf26 -t "nombre solo espacios → 400"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-06 | Consultar perfiles: GET / lista solo los perfiles del usuario, el activo primero | `npx jest rf26 -t "GET / lista solo los perfiles del usuario, el activo primero"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-07 | [PUT] cambiar solo un porcentaje rompe la suma del perfil resultante → 400 | `npx jest rf26 -t "RF-26.1 · cambiar solo un porcentaje rompe la suma del perfil resultante → 400"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-08 | [PUT] con un período abierto asociado → 409 y no actualiza | `npx jest rf26 -t "con un período abierto asociado → 409 y no actualiza"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-09 | [DELETE] perfil activo → 409 y no lo elimina | `npx jest rf26 -t "perfil activo → 409 y no lo elimina"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-10 | [PUT] desactiva todos los perfiles del usuario y activa solo el elegido (transacción) | `npx jest rf26 -t "RF-26.3 · desactiva todos los perfiles del usuario y activa solo el elegido .transacción."` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-11 | [PUT] con un período abierto → 409 y no cambia el perfil activo | `npx jest rf26 -t "con un período abierto → 409 y no cambia el perfil activo"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-12 | [POST] calcula los montos por módulo según los porcentajes del perfil | `npx jest rf26 -t "RF-26.7 · calcula los montos por módulo según los porcentajes del perfil"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-13 | [POST] DEFECTO: RF-26.5 abrir el 30-nov con corte 1 debe dar fecha_fin posterior al inicio → `it.failing`: aprobada mie… | `npx jest rf26 -t "DEFECTO · RF-26.5 abrir el 30-nov con corte 1 debe dar fecha_fin posterior al inicio"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-14 | [POST] sin perfil activo → 400 y no inserta | `npx jest rf26 -t "RF-26.6 · sin perfil activo → 400 y no inserta"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-15 | [POST] ya existe un período abierto → 409 y no inserta | `npx jest rf26 -t "ya existe un período abierto → 409 y no inserta"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-16 | [POST] ingreso estimado vacío → 400 sin consultar la BD | `npx jest rf26 -t "ingreso estimado vacío → 400 sin consultar la BD"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-17 | [PUT] cierra el período: fija el ingreso real con los ingresos del rango y lo marca 'cerrado' | `npx jest rf26 -t "cierra el período: fija el ingreso real con los ingresos del rango y lo marca 'cerrado'"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-18 | [PUT] sin período abierto → 404 y no actualiza | `npx jest rf26 -t "sin período abierto → 404 y no actualiza"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-19 | [GET] por defecto pagina 1 con 10 registros (offset 0) | `npx jest rf26 -t "RF-26.8 · por defecto pagina 1 con 10 registros .offset 0."` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-20 | [GET] devuelve el período con la ejecución por módulo (presupuestado, ejecutado, disponible) | `npx jest rf26 -t "devuelve el período con la ejecución por módulo .presupuestado, ejecutado, disponible."` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-21 | [PATCH] sin período activo → 404 y no actualiza | `npx jest rf26 -t "sin período activo → 404 y no actualiza"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-22 | [PATCH] ingreso negativo → 400 sin consultar la BD | `npx jest rf26 -t "ingreso negativo → 400 sin consultar la BD"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Backend | B-26-23 | [PATCH] recalcula el ingreso real sumando los ingresos dentro del rango del período abierto | `npx jest rf26 -t "recalcula el ingreso real sumando los ingresos dentro del rango del período abierto"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-01 | Crear perfil: si los porcentajes no suman 100, muestra el aviso y deshabilita 'Guardar perfil' | `npx vitest run test/frontend/rf26 -t "RF-26.1 · si los porcentajes no suman 100, muestra el aviso y deshabilita 'Guardar perfil'"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-02 | Crear perfil: el día de corte se limita a 1–31 mientras se escribe | `npx vitest run test/frontend/rf26 -t "RF-26.4 · el día de corte se limita a 1–31 mientras se escribe"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-03 | Crear perfil: el nombre es obligatorio → 'El nombre del perfil es obligatorio' y no envía | `npx vitest run test/frontend/rf26 -t "el nombre es obligatorio → 'El nombre del perfil es obligatorio' y no envía"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-04 | Activar perfil: con un período abierto pide confirmar 'cerrar período y cambiar' antes de activar | `npx vitest run test/frontend/rf26 -t "con un período abierto pide confirmar 'cerrar período y cambiar' antes de activar"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-05 | Abrir período: ingreso estimado vacío → error y no llama al servidor | `npx vitest run test/frontend/rf26 -t "ingreso estimado vacío → error y no llama al servidor"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-06 | Abrir período: ingreso estimado negativo → error y no llama al servidor | `npx vitest run test/frontend/rf26 -t "ingreso estimado negativo → error y no llama al servidor"` |
| RF-26 · Gestionar presupuestos y períodos presupuestales | Frontend | F-26-07 | Abrir período: OBSERVACIÓN: si el backend responde 409 (ya hay período abierto), la web muestra un mensaje genérico | `npx vitest run test/frontend/rf26 -t "OBSERVACIÓN · si el backend responde 409 .ya hay período abierto., la web muestra un mensaje genérico"` |
| Común · Validaciones compartidas | Frontend | F-CO-01 | validarMonto: vacío () → 'El monto es obligatorio' | `npx vitest run test/frontend/comun -t "vacío .. → 'El monto es obligatorio'"` |
| Común · Validaciones compartidas | Frontend | F-CO-02 | validarMonto: no numérico (abc) → 'debe ser un número válido' | `npx vitest run test/frontend/comun -t "no numérico .abc. → 'debe ser un número válido'"` |
| Común · Validaciones compartidas | Frontend | F-CO-03 | validarMonto: -1 → 'debe ser mayor a 0' | `npx vitest run test/frontend/comun -t "-1 → 'debe ser mayor a 0'"` |
| Común · Validaciones compartidas | Frontend | F-CO-04 | validarMonto: sobre el máximo → 'no puede superar 1.000.000.000.000' | `npx vitest run test/frontend/comun -t "sobre el máximo → 'no puede superar 1.000.000.000.000'"` |
| Común · Validaciones compartidas | Frontend | F-CO-05 | mínimo (RF-03.2: gastos desde 50): 49 → 'debe ser de al menos 50' | `npx vitest run test/frontend/comun -t "49 → 'debe ser de al menos 50'"` |
| Común · Validaciones compartidas | Frontend | F-CO-06 | validarCuotas (RF-07.3): 2.5 → 'debe ser un entero mayor a 0' | `npx vitest run test/frontend/comun -t "2.5 → 'debe ser un entero mayor a 0'"` |
| Común · Validaciones compartidas | Frontend | F-CO-07 | validarCuotas (RF-07.3): abc → 'debe ser un entero mayor a 0' | `npx vitest run test/frontend/comun -t "abc → 'debe ser un entero mayor a 0'"` |
| Común · Validaciones compartidas | Frontend | F-CO-08 | validarOrdenFechas (RF-04.5, RF-07.7): fin anterior al inicio → mensaje | `npx vitest run test/frontend/comun -t "fin anterior al inicio → mensaje"` |
| Común · Validaciones compartidas | Frontend | F-CO-09 | hoyISO / validarNoFutura: fecha futura → 'La fecha no puede ser futura' | `npx vitest run test/frontend/comun -t "fecha futura → 'La fecha no puede ser futura'"` |

### Tabla de pruebas de Manuel y Santiago (87)

Mismo formato. Estas pruebas se incorporaron sin recorte; el filtro `-t` usa el título de cada prueba. En los RF-01 y RF-32 el archivo `Login.test.jsx` es compartido: el comando incluye su ruta para no mezclar ambos RF.

| RF | Capa | ID | Qué hace | Comando |
|---|---|---|---|---|
| RF-01 · Registro de usuarios | Backend | B-01-01 | Registrar datos válidos | `npx jest rf01 -t "crea la cuenta. cifra la contraseña y asigna el rol user"` |
| RF-01 · Registro de usuarios | Backend | B-01-02 | Correo ya registrado | `npx jest rf01 -t "rechaza un correo ya registrado sin crear otro usuario"` |
| RF-01 · Registro de usuarios | Backend | B-01-03 | Correo vacío | `npx jest rf01 -t "rechaza el registro sin correo antes de consultar la base de datos"` |
| RF-01 · Registro de usuarios | Backend | B-01-04 | Contraseña vacía | `npx jest rf01 -t "rechaza el registro sin contraseña antes de consultar la base de datos"` |
| RF-01 · Registro de usuarios | Backend | B-01-05 | Correo con tipo incorrecto | `npx jest rf01 -t "rechaza el registro correo de tipo inválido antes de consultar la base de datos"` |
| RF-01 · Registro de usuarios | Backend | B-01-06 | Contraseña con tipo incorrecto | `npx jest rf01 -t "rechaza el registro contraseña de tipo inválido antes de consultar la base de datos"` |
| RF-01 · Registro de usuarios | Backend | B-01-07 | Nombre con tipo incorrecto | `npx jest rf01 -t "rechaza el registro nombre de tipo inválido antes de consultar la base de datos"` |
| RF-01 · Registro de usuarios | Backend | B-01-08 | Error de base de datos | `npx jest rf01 -t "responde con error del servidor si falla la base de datos"` |
| RF-01 · Registro de usuarios | Frontend | F-01-01 | Contraseña débil | `npx vitest run test/frontend/rf01/Login.test.jsx -t "valida la contraseña antes de enviar el registro"` |
| RF-01 · Registro de usuarios | Frontend | F-01-02 | Datos válidos | `npx vitest run test/frontend/rf01/Login.test.jsx -t "envía los datos de registro válidos y vuelve al formulario de acceso"` |
| RF-08 · Gestionar usuarios | Backend | B-08-01 | Usuario normal consulta el panel | `npx jest rf08 -t "impide que un usuario normal consulte el panel de usuarios"` |
| RF-08 · Gestionar usuarios | Backend | B-08-02 | Administrador consulta usuarios | `npx jest rf08 -t "permite a un administrador listar usuarios activos con sus roles"` |
| RF-08 · Gestionar usuarios | Backend | B-08-03 | Administrador intenta cambiar un rol | `npx jest rf08 -t "reserva los cambios de rol al superusuario"` |
| RF-08 · Gestionar usuarios | Backend | B-08-04 | Superusuario asigna un rol existente | `npx jest rf08 -t "permite al superusuario asignar un rol existente"` |
| RF-08 · Gestionar usuarios | Frontend | F-08-01 | Superusuario edita nombre y rol | `npx vitest run test/frontend/rf08/PanelUsuarios.test.jsx -t "lista usuarios y permite al superusuario editar datos y rol"` |
| RF-09 · Iniciar sesión | Backend | B-09-01 | Inicio de sesión con credenciales válidas. | `npx jest rf09 -t "Debería devolver un token JWT con credenciales válidas"` |
| RF-09 · Iniciar sesión | Backend | B-09-02 | Inicio de sesión con contraseña incorrecta. | `npx jest rf09 -t "Debería fallar con contraseña incorrecta"` |
| RF-09 · Iniciar sesión | Frontend | F-09-01 | Envío del formulario con correo electrónico inválido. | `npx vitest run test/frontend/rf09/rf-09-loginFront.test.jsx -t "debe mostrar error si el correo es inválido"` |
| RF-09 · Iniciar sesión | Frontend | F-09-02 | Inicio de sesión exitoso. | `npx vitest run test/frontend/rf09/rf-09-loginFront.test.jsx -t "debe llamar a la API y guardar el token si el login es exitoso"` |
| RF-12 · Alertas y presupuesto | Backend | B-12-01 | Consultar presupuesto con token válido. | `npx jest rf12 -t "Debería consultar el presupuesto y devolver 200"` |
| RF-12 · Alertas y presupuesto | Frontend | F-12-01 | Cambiar y guardar una preferencia. | `npx vitest run test/frontend/rf12/rf-12-alertasFront.test.jsx -t "debe permitir cambiar el estado de una preferencia y guardarla"` |
| RF-13 · Notificaciones | Backend | B-13-01 | Obtener el contador de notificaciones no leídas. | `npx jest rf13 -t "Debería obtener el contador de no leídas"` |
| RF-13 · Notificaciones | Backend | B-13-02 | Marcar todas las notificaciones como leídas. | `npx jest rf13 -t "Debería marcar todas como leídas"` |
| RF-13 · Notificaciones | Frontend | F-13-01 | Renderizar el historial de notificaciones. | `npx vitest run test/frontend/rf13/rf-13-notificacionesFront.test.jsx -t "debe mostrar las notificaciones obtenidas de la API"` |
| RF-13 · Notificaciones | Frontend | F-13-02 | Marcar una notificación como leída individualmente. | `npx vitest run test/frontend/rf13/rf-13-notificacionesFront.test.jsx -t "debe llamar a la API al hacer clic en marcar como leída"` |
| RF-14 · Recuperar contraseña | Backend | B-14-01 | Correo no registrado | `npx jest rf14 -t "devuelve el mismo mensaje si el correo no está registrado"` |
| RF-14 · Recuperar contraseña | Backend | B-14-02 | Correo registrado | `npx jest rf14 -t "envía un código de seis dígitos y almacena solo su hash"` |
| RF-14 · Recuperar contraseña | Backend | B-14-03 | Código válido | `npx jest rf14 -t "verifica el código una vez y devuelve un token de recuperación"` |
| RF-14 · Recuperar contraseña | Backend | B-14-04 | Código vencido | `npx jest rf14 -t "rechaza códigos vencidos"` |
| RF-14 · Recuperar contraseña | Backend | B-14-05 | Token vigente cambia contraseña | `npx jest rf14 -t "actualiza la contraseña solo con un token de recuperación vigente"` |
| RF-14 · Recuperar contraseña | Frontend | F-14-01 | Correo con formato inválido | `npx vitest run test/frontend/rf14/RecuperarContrasena.test.jsx -t "no permite solicitar el código con un correo inválido"` |
| RF-14 · Recuperar contraseña | Frontend | F-14-02 | Flujo completo con datos válidos | `npx vitest run test/frontend/rf14/RecuperarContrasena.test.jsx -t "completa solicitud. verificación del código y cambio de contraseña"` |
| RF-14 · Recuperar contraseña | Frontend | F-14-03 | Backend rechaza el código | `npx vitest run test/frontend/rf14/RecuperarContrasena.test.jsx -t "muestra el error del servidor si el código no se puede verificar"` |
| RF-22 · Consistencia de datos entre plataformas | Backend | B-22-01 | Crear y luego consultar un movimiento | `npx jest rf22 -t "escribe y consulta los movimientos bajo el mismo usuario autenticado"` |
| RF-22 · Consistencia de datos entre plataformas | Frontend | F-22-01 | Mostrar movimientos con fechas distintas | `npx vitest run test/frontend/rf22/Mismovimientos.test.jsx -t "muestra movimientos de la cuenta en orden de fecha descendente"` |
| RF-25 · Calendario financiero (móvil) | Backend | B-25-01 | Obtener movimientos para el calendario | `npx jest rf25 -t "Debería devolver los movimientos para el calendario"` |
| RF-27 · Panel de control (Dashboard) | Backend | B-27-01 | Consultar el resumen financiero del Dashboard. | `npx jest rf27 -t "Debería obtener el resumen financiero"` |
| RF-27 · Panel de control (Dashboard) | Frontend | F-27-01 | Renderizar los totales financieros en la interfaz. | `npx vitest run test/frontend/rf27/rf-27-dashboardFront.test.jsx -t "debe mostrar los totales financieros tras cargar los datos"` |
| RF-28 · Mis movimientos e historial | Backend | B-28-01 | Consultar historial con token válido. | `npx jest rf28 -t "Debería obtener el historial de acciones propio"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-01 | Renderizar el componente PanelHistorial. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe mostrar las acciones registradas"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-02 | Manejar una lista de historial vacía. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe avisar cuando no hay historial"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-03 | Manejar errores de la API. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe mostrar un error si la API falla"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-04 | Abrir y cerrar el modal de información. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe abrir y cerrar el modal de información"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-05 | Renderizar el componente MisMovimientos. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe mostrar los movimientos del usuario. el más reciente primero"` |
| RF-28 · Mis movimientos e historial | Frontend | F-28-06 | Manejar una lista de movimientos vacía. | `npx vitest run test/frontend/rf28/rf-28-historialFront.test.jsx -t "debe avisar cuando no hay movimientos"` |
| RF-29 · Noticias e indicadores de mercado | Backend | B-29-01 | Consultar noticias en español, página y categoría | `npx jest rf29 -t "consulta noticias en español. pagina y filtra artículos incompletos"` |
| RF-29 · Noticias e indicadores de mercado | Backend | B-29-02 | Consultar TRM con cotización disponible | `npx jest rf29 -t "entrega la cotización USD.COP de Finnhub cuando está disponible"` |
| RF-29 · Noticias e indicadores de mercado | Backend | B-29-03 | Proveedor no entrega TRM | `npx jest rf29 -t "usa la TRM de respaldo cuando el servicio externo no la devuelve"` |
| RF-29 · Noticias e indicadores de mercado | Backend | B-29-04 | Consultar noticias sin token | `npx jest rf29 -t "requiere autenticación para consultar noticias"` |
| RF-29 · Noticias e indicadores de mercado | Frontend | F-29-01 | Listar, filtrar categoría y cambiar de página | `npx vitest run test/frontend/rf29/Noticias.test.jsx -t "lista noticias. filtra por categoría y pagina resultados"` |
| RF-29 · Noticias e indicadores de mercado | Frontend | F-29-02 | API de noticias falla y luego responde | `npx vitest run test/frontend/rf29/Noticias.test.jsx -t "muestra una opción de reintento cuando falla la API"` |
| RF-30 · Gestionar mi cuenta | Backend | B-30-01 | Actualizar perfil con datos válidos. | `npx jest rf30 -t "Debería actualizar los datos del perfil"` |
| RF-30 · Gestionar mi cuenta | Backend | B-30-02 | Desactivar la propia cuenta. | `npx jest rf30 -t "Debería desactivar la cuenta"` |
| RF-30 · Gestionar mi cuenta | Frontend | F-30-01 | Validar un correo electrónico inválido. | `npx vitest run test/frontend/rf30/rf-30-cuentaFront.test.jsx -t "debe mostrar error si el correo es inválido"` |
| RF-30 · Gestionar mi cuenta | Frontend | F-30-02 | Guardar el perfil correctamente. | `npx vitest run test/frontend/rf30/rf-30-cuentaFront.test.jsx -t "debe guardar los datos y mostrar mensaje de éxito"` |
| RF-30 · Gestionar mi cuenta | Frontend | F-30-03 | Validar contraseñas nuevas que no coinciden. | `npx vitest run test/frontend/rf30/rf-30-cuentaFront.test.jsx -t "debe mostrar error si las contraseñas nuevas no coinciden"` |
| RF-31 · Panel de administración | Backend | B-31-01 | Consultar usuarios con un token de administrador | `npx jest rf31 -t "Debería obtener la lista de usuarios en el panel"` |
| RF-31 · Panel de administración | Frontend | F-31-01 | Mostrar las métricas del panel | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe mostrar el total de usuarios y de dependientes"` |
| RF-31 · Panel de administración | Frontend | F-31-02 | Mostrar la actividad reciente | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe mostrar la actividad reciente"` |
| RF-31 · Panel de administración | Frontend | F-31-03 | Consultar el panel sin actividad registrada | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe avisar cuando no hay actividad registrada"` |
| RF-31 · Panel de administración | Frontend | F-31-04 | Mostrar los enlaces a otros paneles | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe mostrar los enlaces a los otros paneles"` |
| RF-31 · Panel de administración | Frontend | F-31-05 | Listar los usuarios | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe listar los usuarios con su correo y rol"` |
| RF-31 · Panel de administración | Frontend | F-31-06 | Gestionar un error de consulta | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "RF.31.3. Panel de Usuarios .Frontend. debe mostrar el mensaje del backend si la consulta falla"` |
| RF-31 · Panel de administración | Frontend | F-31-07 | Consultar el listado sin usuarios | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe avisar cuando no hay usuarios"` |
| RF-31 · Panel de administración | Frontend | F-31-08 | Abrir el modal de edición | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe abrir el modal de edición con los datos del usuario"` |
| RF-31 · Panel de administración | Frontend | F-31-09 | Verificar el selector de rol para un administrador | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "un admin no debe ver el selector de rol en el modal"` |
| RF-31 · Panel de administración | Frontend | F-31-10 | Verificar el selector de rol para un superusuario | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "un superuser sí debe ver el selector de rol en el modal"` |
| RF-31 · Panel de administración | Frontend | F-31-11 | Eliminar un usuario | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe eliminar el usuario cuando el admin confirma"` |
| RF-31 · Panel de administración | Frontend | F-31-12 | Listar dependientes | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe listar los dependientes con sus datos"` |
| RF-31 · Panel de administración | Frontend | F-31-13 | Eliminar un dependiente | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe eliminar el dependiente cuando el admin confirma"` |
| RF-31 · Panel de administración | Frontend | F-31-14 | Cancelar la eliminación de un dependiente | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "no debe eliminar si el admin cancela la confirmación"` |
| RF-31 · Panel de administración | Frontend | F-31-15 | Gestionar un error de consulta | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "RF.31.4. Panel de Dependientes .Frontend. debe mostrar el mensaje del backend si la consulta falla"` |
| RF-31 · Panel de administración | Frontend | F-31-16 | Mostrar los movimientos del administrador | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe mostrar los movimientos del administrador"` |
| RF-31 · Panel de administración | Frontend | F-31-17 | Consultar movimientos sin registros | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe avisar cuando no hay movimientos"` |
| RF-31 · Panel de administración | Frontend | F-31-18 | Verificar el estado de carga de la sesión | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe mostrar .Cargando.... mientras se verifica la sesión"` |
| RF-31 · Panel de administración | Frontend | F-31-19 | Acceder sin sesión iniciada | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe redirigir al login si no hay sesión"` |
| RF-31 · Panel de administración | Frontend | F-31-20 | Acceder con un usuario de rol user | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe rechazar a un usuario con rol user"` |
| RF-31 · Panel de administración | Frontend | F-31-21 | Acceder con un usuario de rol admin | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe permitir el acceso a un admin"` |
| RF-31 · Panel de administración | Frontend | F-31-22 | Acceder con un usuario de rol superuser | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe permitir el acceso a un superuser aunque la ruta pida solo admin"` |
| RF-31 · Panel de administración | Frontend | F-31-23 | Acceder a una ruta que no exige roles específicos | `npx vitest run test/frontend/rf31/rf-31-adminFront.test.jsx -t "debe permitir el acceso a cualquier usuario con sesión si la ruta no exige roles"` |
| RF-32 · Inicio de sesión con Google | Backend | B-32-01 | Solicitud sin credencial Google | `npx jest rf32 -t "rechaza credenciales de Google ausentes"` |
| RF-32 · Inicio de sesión con Google | Backend | B-32-02 | ID token inválido | `npx jest rf32 -t "rechaza un ID token de Google inválido"` |
| RF-32 · Inicio de sesión con Google | Backend | B-32-03 | Cuenta nueva con identidad verificada | `npx jest rf32 -t "crea la cuenta nueva con rol user y devuelve un JWT de sesión"` |
| RF-32 · Inicio de sesión con Google | Backend | B-32-04 | Correo no verificado por Google | `npx jest rf32 -t "no permite iniciar sesión si Google no verificó el correo"` |
| RF-32 · Inicio de sesión con Google | Frontend | F-32-01 | Autenticación Google exitosa | `npx vitest run test/frontend/rf01/Login.test.jsx -t "guarda la sesión y navega al dashboard cuando Google autentica"` |
| RF-32 · Inicio de sesión con Google | Frontend | F-32-02 | Servicio envía ID token | `npx vitest run test/frontend/rf32/api.google.test.js -t "sends Google.s ID token to the backend authentication endpoint"` |
| RF-32 · Inicio de sesión con Google | Frontend | F-32-03 | Backend devuelve error | `npx vitest run test/frontend/rf32/api.google.test.js -t "surfaces authentication errors returned by the backend"` |

### Scripts de David

Los RF-10, RF-15 y RF-19 se prueban con **scripts de Node** (`.cjs`) y RF-16 con el ejecutor nativo `node:test`. No admiten el filtro `-t` de Jest (los scripts se ejecutan completos), y dependen de su ubicación: usan rutas relativas a `Backend/tests/` y `Frontend/tests/`. Antes de ejecutarlos se copian a esas carpetas (PowerShell, desde la raíz del repositorio):

```
Copy-Item test\backend\rf10-rf15-rf19\* Backend\tests\
Copy-Item test\frontend\rf16\rf16.test.js Frontend\tests\
```

Requieren la dependencia de desarrollo `embedded-postgres` (RF-10, RF-15 integración y RF-19). Ver [E-10](ERRORES.md#e-10).

| RF | Capa | Qué hace | Ejecutar desde | Comando |
|---|---|---|---|---|
| RF-10 · Gestionar dependientes | Backend | Integración HTTP + PostgreSQL temporal: 30 verificaciones; escribe `rf10-rf15-integration-results.json` | `Backend/` | `node tests/rf10-rf15-integration.cjs` |
| RF-15 · Gestionar categorías | Backend | Integración (46 verificaciones; mismo script que RF-10) | `Backend/` | `node tests/rf10-rf15-integration.cjs` |
| RF-15 · Gestionar categorías | Backend | Controladores reales con BD simulada: 50 verificaciones | `Backend/` | `node tests/rf15.cjs` |
| RF-19 · Sincronización de movimientos | Backend | Idempotencia con PostgreSQL temporal: 17 verificaciones | `Backend/` | `node tests/rf19.cjs` |
| RF-16 · Cerrar sesión | Frontend | Las 11 pruebas completas | `Frontend/` | `node --test tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Cerrar sesión limpia el almacenamiento y bloquea volver atrás | `Frontend/` | `node --test --test-name-pattern="Cerrar sesión limpia" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Recargar después de cerrar sesión pide autenticar de nuevo | `Frontend/` | `node --test --test-name-pattern="Recargar después" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Cerrar sesión en otra pestaña bloquea la pestaña abierta | `Frontend/` | `node --test --test-name-pattern="otra pestaña" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Regresar con pageshow o focus revalida la sesión (2 variantes) | `Frontend/` | `node --test --test-name-pattern="Regresar mediante" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Perfil sin token no permite acceder | `Frontend/` | `node --test --test-name-pattern="perfil sin token" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Datos de sesión corruptos se eliminan sin recuperar la sesión | `Frontend/` | `node --test --test-name-pattern="datos corruptos" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Ruta protegida rechaza la entrada sin sesión | `Frontend/` | `node --test --test-name-pattern="ruta protegida rechaza" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Botón «Cerrar sesión» en encabezado y administrador (2 variantes) | `Frontend/` | `node --test --test-name-pattern="Botón de cierre" tests/rf16.test.js` |
| RF-16 · Cerrar sesión | Frontend | Una sesión válida se conserva al reabrir | `Frontend/` | `node --test --test-name-pattern="sesión válida" tests/rf16.test.js` |

## Hallazgos

Ver [ERRORES.md](ERRORES.md): E-01 (alta, bloqueante), E-02 (media), E-11 (media), E-03 a E-05 y E-07 a E-10 (baja) y E-06 (informativa), con origen y guía de corrección; Parte C reúne los errores que el equipo documentó al construir sus pruebas.
