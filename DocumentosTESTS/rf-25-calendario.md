# RF-25: Calendario Financiero — Backend (Jest) y Móvil (Flutter)

| | |
|---|---|
| **Requerimiento** | RF-25 · Calendario Financiero |
| **Fecha de ejecución** | 2026-12-01 |
| **Resultado global** | **6 de 6 pruebas aprobadas** (1 backend + 5 móvil) |

---

## 1. Resumen

Se verificó que el backend exponga correctamente los movimientos financieros para que el frontend pueda renderizarlos en el calendario, y que la pantalla móvil `CalendarioScreen` los muestre.

| Operación | Endpoint / Pantalla | Pruebas | Aprobadas |
|---|---|:---:|:---:|
| Consultar movimientos | `GET /api/movimientos` | 1 | 1 |
| **Total Backend** | | **1** | **1** |
| Pantalla Calendario (Flutter) | `CalendarioScreen` | 5 | 5 |
| **Total Móvil** | | **5** | **5** |

---

## 2. Requerimiento verificado

> **RF-25: Calendario.** El sistema deberá mostrar en un calendario los movimientos del usuario, marcando cada día con un color según el tipo de movimiento (ingreso, gasto, imprevisto, etc.).

---

## 3. Casos de prueba y resultados

### 3.1 Backend

| ID | Caso | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-CAL-01 | Obtener movimientos para el calendario | 200; devuelve un arreglo con los tipos y fechas de los movimientos | ✅ (22 ms) |

### 3.2 Móvil (Flutter)

Archivo: `test/screens/calendario_screen_test.dart`. Se inyecta `cargarMovimientos` para no depender del backend y se inicializa el locale con `initializeDateFormatting('es_ES')`.

| ID | Caso | Resultado esperado | Resultado |
|---|---|---|:---:|
| CP-CAL-02 | Indicador de carga | Muestra `CircularProgressIndicator` mientras el `Future` no termina | ✅ |
| CP-CAL-03 | Calendario tras cargar | Muestra el título "Calendario", el `TableCalendar` y "Actividad del mes" | ✅ |
| CP-CAL-04 | Leyenda de colores | Muestra los seis tipos de movimiento | ✅ |
| CP-CAL-05 | Resumen mensual | Muestra "1 ingresos, 1 gastos, 1 ahorros, 1 imprevistos" | ✅ |
| CP-CAL-06 | Sin movimientos | Muestra el calendario con el resumen en cero | ✅ |

---

## 4. Registro de Errores y Soluciones

| ID | Descripción | Causa Raíz | Solución Aplicada | Estado |
|---|---|---|---|---|
| ERR-CAL-01 | Error al validar el rol del usuario (backend). | El middleware requería un rol específico, pero el calendario es para todos los usuarios. | Se ajustó el token simulado para incluir el rol `user`. | Resuelto |
| ERR-CAL-02 | `No named parameter with the name 'cargarMovimientos'` y `The getter 'cargarMovimientos' isn't defined for the type 'CalendarioScreen'`. | El constructor seguía siendo `const CalendarioScreen({super.key});` y la clase no tenía el campo que usa `_cargarMovimientos()`. | Se agregó `typedef CargarMovimientos`, el campo opcional `final CargarMovimientos? cargarMovimientos` y el parámetro nombrado `this.cargarMovimientos` en el constructor. | Resuelto |
| ERR-CAL-03 | `Couldn't resolve the package 'ahorrapp_movil'` al importar con `package:`. | El paquete no se resolvía desde el test (nombre de import distinto al del `pubspec.yaml` y `pub get` sin completarse con éxito). | Se usó import relativo: `import '../../lib/screens/calendario/calendario_screen.dart';`. | Resuelto |
| ERR-CAL-04 | `Found 0 widgets with type "TableCalendar<dynamic>"` (también con `TableCalendar<String>`). | `find.byType` compara el tipo genérico exacto y `TableCalendar<T>` se infiere con otro `T`. | Se reemplazó por `find.byWidgetPredicate((widget) => widget is TableCalendar)`, que ignora el genérico. | Resuelto |

---

## 5. Evidencia de ejecución

**Backend (Jest)**

```text
 PASS  tests/rf-25-calendario.test.js
  RF-25: Calendario Financiero (Movil)
    √ Debería devolver los movimientos para el calendario (22 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.859 s, estimated 6 s
Ran all test suites matching /rf-25/i.
```

**Móvil (Flutter)**

```text
00:02 +5: All tests passed!
```

---

## 6. Observaciones y limitaciones

- **Alcance backend:** La prueba valida que el endpoint devuelve los datos correctos. El renderizado visual del calendario (colores y cuadrícula) no está cubierto en esta prueba automatizada de backend.
- **Alcance móvil:** Las pruebas de Flutter usan una función falsa en lugar de los servicios reales, por lo que no validan la integración con el backend. Tampoco verifican el color exacto de cada punto del calendario.
- **Sin cobertura:** El camino de error de `cargarMovimientos` (cuando lanza una excepción) no tiene prueba en esta iteración.