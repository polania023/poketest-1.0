// src/context/PokemonContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Usuario {
  id: number;
  nombreCompleto: string;
  documento: { tipo: string; numero: string };
  fechaNacimiento: string;
  correo: string;
  datosPersonales: boolean;
  fechaRegistro: string;
}

export interface PokemonTarjeta {
  id: number;
  name: string;
  image: string;
  type: string;
  baseExperience: number;
  esFavorito?: boolean;
}

interface PokemonContextType {
  entrenadores: Usuario[];
  entrenadorActivo: Usuario | null;
  mochilaActual: PokemonTarjeta[];
  registrarEntrenador: (usuario: Usuario) => void;
  seleccionarEntrenador: (usuario: Usuario) => void;
  guardarPokemonEnMochila: (pokemon: PokemonTarjeta) => void;
  toggleFavorito: (pokemonId: number) => void;
  eliminarDeMochila: (pokemonId: number) => void;
}

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

export const PokemonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entrenadores, setEntrenadores] = useState<Usuario[]>([]);
  const [entrenadorActivo, setEntrenadorActivo] = useState<Usuario | null>(null);
  const [mochilaActual, setMochilaActual] = useState<PokemonTarjeta[]>([]);

  // Cargar lista de entrenadores al iniciar
  useEffect(() => {
    const data = localStorage.getItem('lista_entrenadores');
    if (data) {
      const lista: Usuario[] = JSON.parse(data);
      setEntrenadores(lista);

      const idActivo = localStorage.getItem('entrenador_activo_id');
      if (idActivo) {
        const encontrado = lista.find(u => u.id.toString() === idActivo);
        if (encontrado) seleccionarEntrenador(encontrado);
      }
    }
  }, []);

  const cargarMochilaDeEntrenador = (usuarioId: number) => {
    const data = localStorage.getItem(`mochila_${usuarioId}`);
    setMochilaActual(data ? JSON.parse(data) : []);
  };

  const seleccionarEntrenador = (usuario: Usuario) => {
    setEntrenadorActivo(usuario);
    localStorage.setItem('entrenador_activo_id', usuario.id.toString());
    cargarMochilaDeEntrenador(usuario.id);
  };

  const registrarEntrenador = (nuevoUsuario: Usuario) => {
    const actualizados = [...entrenadores, nuevoUsuario];
    setEntrenadores(actualizados);
    localStorage.setItem('lista_entrenadores', JSON.stringify(actualizados));
    seleccionarEntrenador(nuevoUsuario);
  };

  const guardarPokemonEnMochila = (pokemon: PokemonTarjeta) => {
    if (!entrenadorActivo) return;
    const actualizada = [...mochilaActual, { ...pokemon, esFavorito: false }];
    setMochilaActual(actualizada);
    localStorage.setItem(`mochila_${entrenadorActivo.id}`, JSON.stringify(actualizada));
  };

  const toggleFavorito = (pokemonId: number) => {
    if (!entrenadorActivo) return;
    const actualizada = mochilaActual.map(p =>
      p.id === pokemonId ? { ...p, esFavorito: !p.esFavorito } : p
    );
    setMochilaActual(actualizada);
    localStorage.setItem(`mochila_${entrenadorActivo.id}`, JSON.stringify(actualizada));
  };

  const eliminarDeMochila = (pokemonId: number) => {
    if (!entrenadorActivo) return;
    const filtrada = mochilaActual.filter(p => p.id !== pokemonId);
    setMochilaActual(filtrada);
    localStorage.setItem(`mochila_${entrenadorActivo.id}`, JSON.stringify(filtrada));
  };

  return (
    <PokemonContext.Provider
      value={{
        entrenadores,
        entrenadorActivo,
        mochilaActual,
        registrarEntrenador,
        seleccionarEntrenador,
        guardarPokemonEnMochila,
        toggleFavorito,
        eliminarDeMochila
      }}
    >
      {children}
    </PokemonContext.Provider>
  );
};

// Custom Hook para consumir el contexto fácilmente
export const usePokemon = () => {
  const context = useContext(PokemonContext);
  if (!context) throw new Error('usePokemon debe usarse dentro de PokemonProvider');
  return context;
};