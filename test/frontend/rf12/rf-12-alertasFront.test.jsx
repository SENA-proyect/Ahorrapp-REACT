// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PreferenciasNotificacion from '../../../Frontend/src/components/Preferenciasnotificaciones';
import * as api from '../../../Frontend/src/services/api';

// 1. Simulamos la API
vi.mock('../../../Frontend/src/services/api');

// 2. Simulamos el Toast para que no falle el componente
vi.mock('../../../Frontend/src/context/ToastContext', () => ({
  useToast: () => ({ mostrarToast: vi.fn() }),
}));

describe('RF-12: Alertas y Presupuesto (Frontend)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // 3. Simulamos la respuesta de la API
    api.getPreferenciasNotificacion.mockResolvedValue([
      { tipo: 'alerta_presupuesto', activa: true },
      { tipo: 'sistema', activa: true }
    ]);
  });

  it('debe permitir cambiar el estado de una preferencia y guardarla', async () => {
    api.actualizarPreferenciasNotificacion.mockResolvedValueOnce({ ok: true });

    const { container } = render(<PreferenciasNotificacion />);

    // 4. Esperamos a que cargue la info de la API
    await waitFor(() => {
      expect(screen.getByText('🔔 Preferencias de notificación')).toBeInTheDocument();
    });

    // 5. Buscamos los switches usando el rol que definiste (role="switch")
    const switches = screen.getAllByRole('switch');
    expect(switches.length).toBeGreaterThan(0);

    // 6. Hacemos clic en el primer switch para cambiarlo
    fireEvent.click(switches[0]);

    // 7. Buscamos el botón de guardar usando su texto
    const btnGuardar = screen.getByRole('button', { name: /Guardar cambios/i });
    fireEvent.click(btnGuardar);

    // 8. Verificamos que la API fue llamada
    await waitFor(() => {
      expect(api.actualizarPreferenciasNotificacion).toHaveBeenCalled();
    });
    
    // Evidencia en consola para la captura de pantalla
    console.log("✅ RF-12: Prueba de preferencias ejecutada con éxito.");
  });
});