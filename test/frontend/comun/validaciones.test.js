/**
 * Validaciones compartidas del frontend (web)
 * Archivo bajo prueba: Frontend/src/utils/validaciones.js
 * Sustenta las reglas de formulario de RF-02, RF-03 (mínimo 50), RF-04, RF-05, RF-06, RF-07 y RF-26.
 * Cada función devuelve un mensaje de error (string) o null si el valor es válido.
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import {
  MONTO_MAXIMO, MONTO_MINIMO_GASTO, LIMITES, hoyISO,
  validarMonto, validarLongitud, validarCuotas, validarOrdenFechas, validarNoFutura, primerError,
} from "../../../Frontend/src/utils/validaciones";

afterEach(() => vi.useRealTimers());

describe("validarMonto", () => {
  it.each([["", null], ])("vacío (%p) → 'El monto es obligatorio'", (v) => {
    expect(validarMonto(v)).toBe("El monto es obligatorio");
  });
  it.each([["abc"], ])("no numérico (%p) → 'debe ser un número válido'", (v) => {
    expect(validarMonto(v)).toBe("El monto debe ser un número válido");
  });
  it.each([[-1], ])("%p → 'debe ser mayor a 0'", (v) => {
    expect(validarMonto(v)).toBe("El monto debe ser mayor a 0");
  });
  it("sobre el máximo → 'no puede superar 1.000.000.000.000'", () => {
    expect(validarMonto(MONTO_MAXIMO + 1)).toBe("El monto no puede superar 1.000.000.000.000");
  });

  describe("mínimo (RF-03.2: gastos desde 50)", () => {
    const gasto = (v) => validarMonto(v, { minimo: MONTO_MINIMO_GASTO });
    it.each([[49], ])("%p → 'debe ser de al menos 50'", (v) => {
      expect(gasto(v)).toBe("El monto debe ser de al menos 50");
    });
  });

});

describe("validarCuotas (RF-07.3)", () => {
  it.each([[2.5], ["abc"], ])("%p → 'debe ser un entero mayor a 0'", (v) => {
    expect(validarCuotas(v)).toBe("El número de cuotas debe ser un entero mayor a 0");
  });
});

describe("validarOrdenFechas (RF-04.5, RF-07.7)", () => {
  const msg = "La fecha fin no puede ser anterior a la de inicio";
  it("fin anterior al inicio → mensaje", () => expect(validarOrdenFechas("2026-11-10", "2026-11-09", msg)).toBe(msg));
});

describe("hoyISO / validarNoFutura", () => {
  it("fecha futura → 'La fecha no puede ser futura'", () => {
    vi.useFakeTimers({ now: new Date(2026, 10, 3), toFake: ["Date"] });
    expect(validarNoFutura("2026-11-04")).toBe("La fecha no puede ser futura");
  });
});

