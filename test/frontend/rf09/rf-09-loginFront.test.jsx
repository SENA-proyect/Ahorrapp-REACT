// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../../../Frontend/src/pages/Login';
import * as api from '../../../Frontend/src/services/api';
import { useAuth } from '../../../Frontend/src/context/AuthContext';

vi.mock('../../../Frontend/src/services/api');
vi.mock('../../../Frontend/src/context/AuthContext', () => ({ useAuth: vi.fn() }));

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

describe('RF-09: Iniciar Sesión', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAuth.mockReturnValue({ login: vi.fn() });
  });

  it('debe mostrar error si el correo es inválido', async () => {
    const { container } = render(<MemoryRouter><Login /></MemoryRouter>);
    
    fireEvent.change(document.getElementById('login-email'), { target: { value: 'correo-invalido' } });
    fireEvent.change(document.getElementById('login-password'), { target: { value: 'Password123!' } });
    
    // Forzamos el submit directo del formulario para saltar la validación nativa
    fireEvent.submit(container.querySelector('form'));

    await waitFor(() => {
      expect(screen.getByText('Ingresa un correo electrónico válido')).toBeInTheDocument();
    });
  });

  it('debe llamar a la API y guardar el token si el login es exitoso', async () => {
    api.loginUser.mockResolvedValueOnce({ ok: true, token: 'token-falso', usuario: { id: 1 } });
    
    const { container } = render(<MemoryRouter><Login /></MemoryRouter>);

    fireEvent.change(document.getElementById('login-email'), { target: { value: 'test@test.com' } });
    fireEvent.change(document.getElementById('login-password'), { target: { value: 'Password123!' } });
    
    fireEvent.submit(container.querySelector('form'));

    await waitFor(() => {
      expect(api.loginUser).toHaveBeenCalledWith({ Email: 'test@test.com', Password_hash: 'Password123!' });
    });
  });
});