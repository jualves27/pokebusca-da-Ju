
const coresPorTipo = {
  fire: "from-orange-300 to-red-600",
  water: "from-blue-300 to-blue-700",
  grass: "from-green-300 to-green-700",
  electric: "from-yellow-200 to-yellow-500",
  psychic: "from-pink-300 to-purple-700",
  ice: "from-cyan-200 to-blue-400",
  dragon: "from-indigo-400 to-purple-800",
  dark: "from-gray-500 to-gray-900",
  fairy: "from-pink-200 to-pink-500",
  fighting: "from-orange-400 to-red-800",
  poison: "from-purple-300 to-purple-800",
  ground: "from-yellow-400 to-amber-700",
  rock: "from-stone-300 to-stone-600",
  bug: "from-lime-300 to-green-700",
  ghost: "from-violet-400 to-indigo-900",
  steel: "from-slate-300 to-slate-600",
  flying: "from-sky-200 to-indigo-400",
  normal: "from-gray-200 to-gray-500",
};

export default function PokemonCard({
  pokemon,
  favorito = false,
  onToggleFavorito,
}) {
  const tipoPrincipal = pokemon.tipos?.[0]?.toLowerCase() || "normal";
  const cores = coresPorTipo[tipoPrincipal] || coresPorTipo.normal;

  const hp = Math.max(40, (pokemon.experiencia || 50) + 40);

  const raridade =
    hp >= 200
      ? { nome: "LENDÁRIA", simbolo: "★", cor: "text-amber-600" }
      : hp >= 150
      ? { nome: "ÉPICA", simbolo: "✦✦✦", cor: "text-purple-600" }
      : hp >= 100
      ? { nome: "RARA", simbolo: "✦✦", cor: "text-blue-600" }
      : { nome: "COMUM", simbolo: "✦", cor: "text-gray-500" };

  return (
    <article
      className="carta-entrada group mx-auto w-full max-w-[340px]"
      onMouseMove={(e) => {
        if (window.matchMedia("(hover: none)").matches) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 18;
        const rotateX = (0.5 - y) * 18;

        e.currentTarget.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

        e.currentTarget.style.setProperty("--mouse-x", `${x * 100}%`);
        e.currentTarget.style.setProperty("--mouse-y", `${y * 100}%`);
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

        e.currentTarget.style.setProperty("--mouse-x", "50%");
        e.currentTarget.style.setProperty("--mouse-y", "50%");
      }}
      style={{
        transition: "transform 0.2s ease",
        transformStyle: "preserve-3d",
      }}
    >
      {/* MOLDURA DA CARTA */}
      <div className="relative overflow-hidden rounded-[24px] border-[5px] border-amber-400 bg-gradient-to-br from-amber-200 via-yellow-100 to-amber-400 p-2 shadow-[0_15px_40px_rgba(0,0,0,0.4)]">

        {/* EFEITO HOLOGRÁFICO */}
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.75), rgba(180,100,255,0.18) 25%, transparent 65%)",
          }}
        />

        {/* INTERIOR */}
        <div className="relative rounded-[15px] border-2 border-amber-600 bg-gradient-to-br from-amber-50 to-white p-3">

          {/* CABEÇALHO */}
          <div className="mb-2 flex items-center justify-between border-b-2 border-amber-300 pb-2">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-500">
                Pokémon
              </p>

              <h2 className="text-xl font-black capitalize text-gray-900">
                {pokemon.nome}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-[9px] font-bold text-gray-500">HP</p>
                <p className="text-2xl font-black text-red-600">{hp}</p>
              </div>

              {/* BOTÃO DE FAVORITOS */}
              <button
                type="button"
                onClick={onToggleFavorito}
                aria-label={
                  favorito
                    ? "Remover dos favoritos"
                    : "Adicionar aos favoritos"
                }
                aria-pressed={favorito}
                title={
                  favorito
                    ? "Remover dos favoritos"
                    : "Adicionar aos favoritos"
                }
                className={`flex h-10 w-10 items-center justify-center rounded-full text-3xl transition-all duration-200 hover:scale-110 active:scale-90 ${
                  favorito
                    ? "bg-red-100 text-red-600"
                    : "bg-gray-100 text-gray-400 hover:bg-red-50 hover:text-red-500"
                }`}
              >
                {favorito ? "♥" : "♡"}
              </button>
            </div>
          </div>

          {/* ILUSTRAÇÃO */}
          <div className={`relative overflow-hidden rounded-xl border-[3px] border-amber-500 bg-gradient-to-br ${cores} p-3`}>
            <div className="absolute inset-0 bg-white/10" />

            <div className="absolute left-3 top-3 rounded-full bg-black/20 px-3 py-1 text-xs font-bold capitalize text-white backdrop-blur-sm">
              {pokemon.tipos?.join(" / ")}
            </div>

            {(pokemon.imagemAnimada || pokemon.imagem) && (
              <img
                src={pokemon.imagemAnimada || pokemon.imagem}
                alt={pokemon.nome}
                className={`pokemon-flutuando relative z-10 mx-auto object-contain drop-shadow-[0_10px_8px_rgba(0,0,0,0.35)] ${
                  pokemon.imagemAnimada
                    ? "h-40 w-auto [image-rendering:pixelated]"
                    : "h-52 w-full"
                }`}
              />
            )}

            <div className="relative z-10 flex justify-between rounded-lg bg-black/20 px-3 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
              <span>Nº {String(pokemon.id).padStart(3, "0")}</span>
              <span>Pokédex</span>
            </div>
          </div>

          {/* INFORMAÇÕES */}
          <div className="my-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-amber-100 p-2">
              <p className="text-[10px] font-bold uppercase text-gray-500">
                Altura
              </p>
              <p className="font-black text-gray-800">
                {pokemon.altura} m
              </p>
            </div>

            <div className="rounded-lg bg-amber-100 p-2">
              <p className="text-[10px] font-bold uppercase text-gray-500">
                Peso
              </p>
              <p className="font-black text-gray-800">
                {pokemon.peso} kg
              </p>
            </div>
          </div>

          {/* HABILIDADES */}
          <div className="border-t-2 border-amber-300 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-gray-800">
                ✦ Habilidade
              </span>

              <span className="text-xs font-bold text-gray-500">
                EXP {pokemon.experiencia ?? "--"}
              </span>
            </div>

            <p className="mt-1 text-sm capitalize text-gray-700">
              {pokemon.habilidades?.join(" • ") || "Desconhecida"}
            </p>

            <div className="my-3 border-t border-amber-200" />

            <div className="flex items-center gap-3">
              <span className="text-xl">⚡</span>

              <div className="flex-1">
                <p className="text-sm font-black text-gray-900">
                  Poder especial
                </p>
                <p className="text-[10px] text-gray-500">
                  Energia Pokémon
                </p>
              </div>

              <span className="text-xl font-black text-gray-800">
                {Math.min(200, hp)}
              </span>
            </div>
          </div>

          {/* RODAPÉ */}
          <div className="mt-3 flex items-center justify-between border-t-2 border-amber-300 pt-2 text-[9px] font-bold text-gray-500">
            <span>POKEBUSCA COLLECTION</span>

            <span className={`font-black ${raridade.cor}`}>
              {raridade.simbolo} {raridade.nome}
            </span>
          </div>

        </div>
      </div>
    </article>
  );
}
