/**
 * Prepara las pruebas de cierre de sesión y navegación desde rutas privadas.
 * Inicia cada caso con datos ficticios en los dos almacenamientos del navegador.
 * abrirRutaPrivada monta el proveedor y la protección reales en un router de prueba.
 *
 * Jest carga este archivo cuando una prueba lo importa. Para usarlo, ejecuta
 * los casos del requerimiento en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- rf16
 */

import { beforeEach } from '@jest/globals';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from '../../Frontend/src/context/AuthContext';
import { ProtectedRoute } from '../../Frontend/src/components/ProtectedRoute';

function AreaPrivada() {
  // Componente mínimo que expone la acción de cerrar sesión del contexto de autenticación.
  const { logout } = useAuth();
  return <button onClick={logout}>Cerrar sesión</button>;
}

export function abrirRutaPrivada() {
  // Simula una navegación a una ruta protegida y define la pantalla de inicio de sesión.
  render(
    <MemoryRouter initialEntries={['/privado']}>
      <AuthProvider>
        <Routes>
          <Route path="/privado" element={<ProtectedRoute><AreaPrivada /></ProtectedRoute>} />
          <Route path="/Login" element={<h1>Iniciar sesión</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  // Prepara credenciales y una preferencia para comprobar qué datos limpia el cierre de sesión.
  localStorage.clear();
  sessionStorage.clear();
  for (const storage of [localStorage, sessionStorage]) {
    storage.setItem('user', JSON.stringify({ id: 7 }));
    storage.setItem('usuario', 'perfil anterior');
    storage.setItem('token', 'token-de-prueba');
    storage.setItem('preferencia', 'oscuro');
  }
});
