import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import Loading from "./components/Loading";
import NotFound from "./components/NotFound";
import { buscarPokemon } from "./services/api";
import { usePokemonExample } from "./hooks/usePokemonExample";

function App() {
  const [nome, setNome] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  const exemplo = usePokemonExample();

  async function handleBuscar(event) {
    event.preventDefault();

    if (!nome.trim()) return;

    setLoading(true);
    setErro("");
    setPokemon(null);
    setNaoEncontrado(false);

    try {
      const dados = await buscarPokemon(nome);
      setPokemon(dados);
    } catch (error) {
      if (error.message === "NOT_FOUND") {
        setNaoEncontrado(true);
      } else {
        setErro("Não foi possível conectar à PokéAPI. Verifique sua internet e tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  }

  function limparBusca() {
    setNome("");
    setPokemon(null);
    setErro("");
    setNaoEncontrado(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-blue-100 px-5 py-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8">
        <Header />

        <section className="w-full rounded-3xl bg-white p-5 shadow-lg sm:p-8">
          <h2 className="mb-4 text-center text-xl font-bold text-blue-900">
            Quem você deseja encontrar?
          </h2>
          <SearchBar nome={nome} setNome={setNome} onBuscar={handleBuscar} loading={loading} />
        </section>

        <section className="flex w-full flex-col items-center gap-5">
          {loading && <Loading />}

          {erro && (
            <div role="alert" className="w-full rounded-2xl border border-red-200 bg-red-50 p-5 text-center text-red-700">
              {erro}
              <button onClick={limparBusca} className="mt-3 block w-full font-bold underline">
                Limpar busca
              </button>
            </div>
          )}

          {naoEncontrado && <NotFound onLimpar={limparBusca} />}

          {pokemon && <PokemonCard pokemon={pokemon} />}

          {!loading && !pokemon && !erro && !naoEncontrado && (
            <div className="text-center">
              <p className="text-5xl">🔎</p>
              <p className="mt-3 font-semibold text-blue-800">
                Digite um Pokémon para começar sua busca!
              </p>
              {!exemplo.loading && exemplo.pokemon && (
                <p className="mt-4 text-sm text-blue-500">
                  Sugestão: experimente buscar Pikachu!
                </p>
              )}
            </div>
          )}
        </section>

        <footer className="mt-6 text-center text-sm text-blue-700">
          Dados fornecidos pela PokéAPI · Projeto desenvolvido com React e Tailwind CSS
        </footer>
      </div>
    </main>
  );
}

export default App;

