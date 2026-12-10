import { describe, it, expect, beforeAll, afterEach, vi } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { JSDOM } from 'jsdom';

// 1. Importamos los componentes directamente (Vitest maneja el JSX/ESM automáticamente)
import { AuthProvider, useAuth } from '../../../Frontend/src/context/AuthContext';
import { ProtectedRoute } from '../../../Frontend/src/components/ProtectedRoute';
import Header from '../../../Frontend/src/components/HeaderModulos';
import PanelAdmin from '../../../Frontend/src/pages/PanelAdmin';

// 2. Mockeamos los módulos externos (lo que esbuild hacía con los plugins)
vi.mock('../../../Frontend/src/context/NotificacionesContext', () => ({
  useNotificaciones: () => ({ noLeidasCount: 0 })
}));

vi.mock('../../../Frontend/src/services/api', () => ({
  getUsuariosPanelAdmin: vi.fn().mockResolvedValue({ totalUsuarios: 0 }),
  getDependientesPanelAdmin: vi.fn().mockResolvedValue({ totalDependientes: 0 }),
  getHistorial: vi.fn().mockResolvedValue([])
}));

let dom, root, auth, navigate;

// Componente "sonda" para capturar el estado de autenticación y el router
function Probe() {
  auth = useAuth();
  navigate = useNavigate();
  return null;
}

async function mount({ seed = true, admin = false } = {}) {
  // Vitest ya nos da document, window, localStorage, etc.
  // Solo limpiamos el DOM y la sesión antes de montar
  document.body.innerHTML = '<div id="root"></div>';
  
  if (seed) {
    localStorage.setItem('token', 'test-token');
    localStorage.setItem('user', JSON.stringify({ id: 7, roles: ['admin'] }));
    localStorage.setItem('usuario', localStorage.getItem('user'));
  } else {
    localStorage.clear();
  }

  root = createRoot(document.getElementById('root'));
  
  await act(async () => {
    root.render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/private', '/private']}>
          <Probe />
          <Routes>
            <Route path="/private" element={
              <ProtectedRoute>
                {admin ? <PanelAdmin /> : <div><Header />CONTENIDO PRIVADO</div>}
              </ProtectedRoute>
            } />
            <Route path="/Login" element={<div>INICIAR SESIÓN</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );
  });
}

function expectLogin() {
  expect(document.body.textContent).toContain('INICIAR SESIÓN');
  expect(document.body.textContent).not.toContain('CONTENIDO PRIVADO');
  expect(auth.isAuthenticated).toBe(false);
}

describe('RF-16: Seguridad y Sesión', () => {
  afterEach(async () => {
  if (root) await act(async () => root.unmount());
  document.body.innerHTML = ''; // Limpiamos el DOM entre pruebas
  root = null;
});

  it('Cerrar sesión limpia ambas memorias y bloquea volver atrás', async () => {
    await mount();
    for (const key of ['token', 'user', 'usuario']) sessionStorage.setItem(key, 'old');
    localStorage.setItem('theme', 'dark');
    
    await act(async () => auth.logout());
    expectLogin();
    
    for (const storage of [localStorage, sessionStorage]) {
      for (const key of ['token', 'user', 'usuario']) expect(storage.getItem(key)).toBeNull();
    }
    expect(localStorage.getItem('theme')).toBe('dark');
    
    await act(async () => navigate(-1));
    expectLogin();
  });

  it('Recargar después de cerrar sesión pide autenticar de nuevo', async () => {
    await mount();
    await act(async () => auth.logout());
    await act(async () => root.unmount());
    root = createRoot(document.getElementById('root'));
    
    await act(async () => {
      root.render(
        <AuthProvider>
          <MemoryRouter initialEntries={['/private']}>
            <Probe />
            <Routes>
              <Route path="/private" element={<ProtectedRoute>CONTENIDO PRIVADO</ProtectedRoute>} />
              <Route path="/Login" element={<div>INICIAR SESIÓN</div>} />
            </Routes>
          </MemoryRouter>
        </AuthProvider>
      );
    });
    expectLogin();
  });

  it('Cerrar sesión en otra pestaña bloquea la pestaña abierta', async () => {
    await mount();
    localStorage.removeItem('token');
    await act(async () => window.dispatchEvent(new window.StorageEvent('storage', { key: 'token' })));
    expectLogin();
  });

  for (const event of ['pageshow', 'focus']) {
    it(`Regresar mediante ${event} revalida la sesión`, async () => {
      await mount();
      localStorage.clear();
      await act(async () => window.dispatchEvent(new window.Event(event)));
      expectLogin();
    });
  }

  it('Un perfil sin token no permite acceder', async () => {
    await mount();
    localStorage.removeItem('token');
    await act(async () => window.dispatchEvent(new window.Event('pageshow')));
    expectLogin();
    expect(localStorage.getItem('user')).toBeNull();
  });

  it('Los datos corruptos se eliminan sin recuperar la sesión', async () => {
    await mount();
    localStorage.setItem('user', '{invalid');
    await act(async () => window.dispatchEvent(new window.Event('focus')));
    expectLogin();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('La ruta protegida rechaza una entrada sin sesión', async () => {
    await mount({ seed: false });
    expectLogin();
  });

  for (const admin of [false, true]) {
    it(`Botón de cierre en ${admin ? 'administrador' : 'encabezado'}`, async () => {
      await mount({ admin });
      const button = [...document.querySelectorAll('button')].find(b => /Cerrar sesi[oó]n/i.test(b.textContent));
      expect(button).toBeDefined();
      await act(async () => button.click());
      expectLogin();
    });
  }

  it('Una sesión válida se conserva al reabrir', async () => {
    await mount();
    expect(auth.isAuthenticated).toBe(true);
    expect(document.body.textContent).toContain('CONTENIDO PRIVADO');
  });
});