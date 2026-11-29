/**
 * Comprueba el registro de un dependiente desde el formulario.
 * El escenario carga la lista y simula un guardado con ID 13. La prueba escribe el nombre
 * con espacios, selecciona la relación y el peso, asigna la fecha y pulsa Guardar.
 * Jest comprueba que aparezca Mateo y revisa el método POST y los datos enviados en JSON.
 *
 * Ejecuta este comando en PowerShell desde la raíz del repositorio.
 * npm test --prefix Frontend -- --runTestsByPath ../.test/RF-10/rf10.web.registrar.test.jsx
 */

import { expect, test } from '@jest/globals';
import { fireEvent, screen } from '@testing-library/react';
import { abrirModulo } from './web.escenario';

test('RF-10 registra un dependiente con los datos del formulario', async () => {
  // La segunda respuesta simulada corresponde al guardado del nuevo dependiente.
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ id_dependientes: 13 }) });
  const usuario = await abrirModulo();
  await usuario.click(screen.getByRole('button', { name: /Agregar Dependiente/i }));
  await usuario.type(screen.getByPlaceholderText('Nombre del dependiente'), '  Mateo  ');
  await usuario.selectOptions(screen.getAllByRole('combobox')[0], 'Hijo');
  await usuario.selectOptions(screen.getAllByRole('combobox')[1], '5');
  fireEvent.change(document.querySelector('input[name="Fecha_nacimiento"]'), {
    target: { value: '2012-05-10' },
  });
  await usuario.click(screen.getByRole('button', { name: 'Guardar' }));

  // Comprueba tanto el resultado visible como el método y los datos enviados a la API.
  expect(await screen.findByText('Mateo')).toBeInTheDocument();
  const [url, peticion] = fetch.mock.calls[1];
  expect(url).toBe('/api/dependientes');
  expect(peticion.method).toBe('POST');
  expect(JSON.parse(peticion.body)).toEqual({
    Nombre: 'Mateo', Relacion: 'Hijo', Ocupacion: '',
    Fecha_nacimiento: '2012-05-10', Peso_economico: 5,
  });
});
