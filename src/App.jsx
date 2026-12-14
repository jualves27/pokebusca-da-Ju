
import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import Loading from "./components/Loading";
import NotFound from "./components/NotFound";
import QuizPokemon from "./components/QuizPokemon";
import { buscarPokemon } from "./services/api";
import { usePokemonExample } from "./hooks/usePokemonExample";

function App() {
  const [nome, setNome] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState("inicio");

  const exemplo = usePokemonExample();

  const [favoritos, setFavoritos] = useState(() => {
    try {
      const salvos = localStorage.getItem("pokebusca-favoritos");
      return salvos ? JSON.parse(salvos) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "pokebusca-favoritos",
      JSON.stringify(favoritos)
    );
  }, [favoritos]);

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
        setErro(
          "Não foi possível conectar à PokéAPI. Verifique sua internet e tente novamente."
        );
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

  function alternarFavorito(pokemonSelecionado) {
    const jaFavorito = favoritos.some(
      (item) => item.id === pokemonSelecionado.id
    );

    if (jaFavorito) {
      setFavoritos((atuais) =>
        atuais.filter(
          (item) => item.id !== pokemonSelecionado.id
        )
      );
    } else {
      setFavoritos((atuais) => [
        ...atuais,
        pokemonSelecionado,
      ]);
    }
  }

  function limparColecao() {
    const confirmar = window.confirm(
      "Tem certeza que deseja remover todos os Pokémon da sua coleção?"
    );

    if (confirmar) {
      setFavoritos([]);
    }
  }

  const pokemonExibido = pokemon || exemplo.pokemon;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F4F7FC] px-4 py-8 text-[#253653] sm:px-6 sm:py-12">

      {/* DETALHES DO FUNDO */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-red-200/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-96 h-80 w-80 rounded-full bg-blue-200/60 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-yellow-200/50 blur-[100px]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8">

        <Header />

        {/* NAVEGAÇÃO */}
        <nav className="flex w-full max-w-md items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-md shadow-blue-900/5">
          <button
            onClick={() => setAbaAtiva("inicio")}
            className={`flex-1 rounded-xl px-4 py-3 text-sm font-black transition-all duration-300 ${
              abaAtiva === "inicio"
                ? "bg-[#E52521] text-white shadow-md shadow-red-200"
                : "text-[#253653] hover:bg-red-50"
            }`}
          >
            🔎 PokéBusca
          </button>

          <button
            onClick={() => setAbaAtiva("quiz")}
            className={`flex-1 rounded-xl px-4 py-3 text-sm font-black transition-all duration-300 ${
              abaAtiva === "quiz"
                ? "bg-[#FFD43B] text-[#253653] shadow-md shadow-yellow-200"
                : "text-[#253653] hover:bg-yellow-50"
            }`}
          >
            🎮 PokéQuiz
          </button>
        </nav>

        {/* ABA POKÉBUSCA */}
        {abaAtiva === "inicio" && (
          <>
            {/* BUSCA */}
            <section className="w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-blue-900/5 sm:p-8">
              <div className="mb-6 text-center">
                <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-[#E52521]">
                  Pokédex interativa
                </span>

                <h2 className="mt-4 text-2xl font-black text-[#173B78] sm:text-3xl">
                  Quem você deseja encontrar?
                </h2>

                <p className="mt-2 text-sm font-medium text-slate-600">
                  Descubra informações e monte sua coleção Pokémon.
                </p>
              </div>

              <SearchBar
                nome={nome}
                setNome={setNome}
                onBuscar={handleBuscar}
                loading={loading}
              />
            </section>

            {/* RESULTADO DA BUSCA */}
            <section className="flex w-full flex-col items-center gap-5">
              {(loading ||
                (exemplo.loading &&
                  !pokemon &&
                  !erro &&
                  !naoEncontrado)) && <Loading />}

              {erro && (
                <p className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-center font-semibold text-red-700">
                  {erro}
                </p>
              )}

              {naoEncontrado && (
                <NotFound onLimpar={limparBusca} />
              )}

              {!loading &&
                pokemonExibido &&
                !erro &&
                !naoEncontrado && (
                  <>
                    {!pokemon && (
                      <p className="rounded-full border border-yellow-200 bg-yellow-50 px-5 py-2 text-sm font-bold text-amber-800">
                        ⭐ Pokémon de exemplo
                      </p>
                    )}

                    <PokemonCard
                      pokemon={pokemonExibido}
                      favorito={favoritos.some(
                        (item) => item.id === pokemonExibido.id
                      )}
                      onToggleFavorito={() =>
                        alternarFavorito(pokemonExibido)
                      }
                    />
                  </>
                )}
            </section>

            {/* MINHA COLEÇÃO */}
            <section className="w-full rounded-3xl border border-blue-100 bg-white p-5 shadow-lg shadow-blue-900/5 sm:p-8">

              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-[#E52521]">
                    Seus Pokémon
                  </span>

                  <h2 className="mt-2 text-2xl font-black text-[#173B78] sm:text-3xl">
                    ♡ Minha Coleção
                  </h2>

                  <p className="mt-1 text-sm font-medium text-slate-600">
                    Suas cartas Pokémon favoritas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-black text-amber-900">
                    {favoritos.length}{" "}
                    {favoritos.length === 1 ? "carta" : "cartas"}
                  </span>

                  {favoritos.length > 0 && (
                    <button
                      type="button"
                      onClick={limparColecao}
                      className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 transition hover:bg-red-100"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>

              {favoritos.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/60 px-4 py-12 text-center">
                  <p className="text-5xl">🃏</p>

                  <h3 className="mt-4 text-lg font-black text-[#173B78]">
                    Sua coleção está vazia!
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm font-medium leading-relaxed text-slate-600">
                    Pesquise seus Pokémon favoritos e clique no coração para guardar suas cartas aqui.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {favoritos.map((item) => (
                    <div key={item.id} className="w-full">
                      <PokemonCard
                        pokemon={item}
                        favorito={true}
                        onToggleFavorito={() =>
                          alternarFavorito(item)
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* ABA QUIZ */}
        {abaAtiva === "quiz" && (
          <QuizPokemon
            pokemon={pokemonExibido}
            onVoltar={() => setAbaAtiva("inicio")}
          />
        )}

        {/* RODAPÉ */}
        <footer className="mt-4 w-full border-t border-slate-200 pt-6 text-center text-sm text-slate-600">
          <p className="font-black text-[#173B78]">
            PokéBusca <span className="text-[#E52521]">✦</span>
          </p>

          <p className="mt-2">
            Dados fornecidos pela PokéAPI · Desenvolvido com React e Tailwind CSS
          </p>
        </footer>

      </div>
    </main>
  );
}

export default App;
