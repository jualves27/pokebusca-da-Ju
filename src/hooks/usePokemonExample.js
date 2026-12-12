import { useState, useEffect } from "react";
import { buscarPokemon } from "../services/api";

export function usePokemonExample() {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregarPokemon() {
      try {
        const dados = await buscarPokemon("pikachu");
        setPokemon(dados);
      } catch {
        setPokemon(null);
      } finally {
        setLoading(false);
      }
    }

    carregarPokemon();
  }, []);

  return { pokemon, loading };
}
