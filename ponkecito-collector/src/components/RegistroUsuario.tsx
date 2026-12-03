// src/components/RegistroUsuario.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePokemon, Usuario } from '../context/PokemonContext';

export const RegistroUsuario: React.FC = () => {
  const { entrenadores, entrenadorActivo, registrarEntrenador, seleccionarEntrenador } = usePokemon();
  const navigate = useNavigate();

  // Estados locales del formulario
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [tipoDoc, setTipoDoc] = useState('CC');
  const [dni, setDni] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [correo, setCorreo] = useState('');
  const [datosPersonales, setDatosPersonales] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!datosPersonales) {
      alert('Debes aceptar las políticas de privacidad.');
      return;
    }

    const nuevo: Usuario = {
      id: Date.now(),
      nombreCompleto: `${nombre} ${apellido}`,
      documento: { tipo: tipoDoc, numero: dni },
      fechaNacimiento,
      correo,
      datosPersonales,
      fechaRegistro: new Date().toLocaleDateString()
    };

    registrarEntrenador(nuevo);
    navigate('/pokemon');
  };

  return (
    <div>
      <header className="form-header">
        <h2>📝 Registro de Entrenadores</h2>
        <p>Crea tu credencial para activar tu mochila personal</p>
      </header>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Ash"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="apellido">Apellido</label>
            <input
              type="text"
              id="apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              placeholder="Ej. Ketchum"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tipo_doc">Documento</label>
            <select
              id="tipo_doc"
              value={tipoDoc}
              onChange={(e) => setTipoDoc(e.target.value)}
            >
              <option value="CC">Cédula</option>
              <option value="PAS">Pasaporte</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dni">Número</label>
            <input
              type="text"
              id="dni"
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              placeholder="123456"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="fecha_nacimiento">Fecha de nacimiento</label>
          <input
            type="date"
            id="fecha_nacimiento"
            value={fechaNacimiento}
            onChange={(e) => setFechaNacimiento(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="correo">Correo electrónico</label>
          <input
            type="email"
            id="correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="ash@kanto.com"
            required
          />
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="datos_personales"
            checked={datosPersonales}
            onChange={(e) => setDatosPersonales(e.target.checked)}
            required
          />
          <label htmlFor="datos_personales">
            Acepto el reglamento de la Liga Pokémon.
          </label>
        </div>

        <button type="submit" className="btn-submit">
          Crear Entrenador y Activar Mochila
        </button>
      </form>

      {/* Renderizado condicional con operadores lógicos de React */}
      {entrenadores.length > 0 && (
        <div style={{ marginTop: '25px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <h3>👥 Cambiar de Entrenador Activo:</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
            {entrenadores.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => seleccionarEntrenador(user)}
                style={{
                  backgroundColor: entrenadorActivo?.id === user.id ? '#ef5350' : '#e0e0e0',
                  color: entrenadorActivo?.id === user.id ? 'white' : 'black',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                {user.nombreCompleto}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};