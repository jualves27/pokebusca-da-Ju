export default function PokemonCard({ pokemon }) {
  return (
    <article className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-6 text-center shadow-lg">
      <span className="text-sm font-bold text-red-400">Nº {String(pokemon.id).padStart(3, "0")}</span>
      {pokemon.imagem && (
        <img src={pokemon.imagem} alt={pokemon.nome} className="mx-auto h-52 w-52 object-contain" />
      )}
      <h2 className="text-3xl font-black capitalize text-blue-900">{pokemon.nome}</h2>
      <div className="my-4 flex justify-center gap-2">
        {pokemon.tipos.map(tipo => (
          <span key={tipo} className="rounded-full bg-red-100 px-4 py-2 text-sm font-bold capitalize text-blue-800">
            {tipo}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 text-left">
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-sm text-gray-500">Altura</p>
          <p className="font-bold text-blue-900">{pokemon.altura} m</p>
        </div>
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-sm text-gray-500">Peso</p>
          <p className="font-bold text-blue-900">{pokemon.peso} kg</p>
        </div>
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-sm text-gray-500">Experiência base</p>
          <p className="font-bold text-blue-900">{pokemon.experiencia ?? "Não disponível"}</p>
        </div>
        <div className="rounded-xl bg-red-50 p-3">
          <p className="text-sm text-gray-500">Habilidades</p>
          <p className="font-bold capitalize text-blue-900">{pokemon.habilidades.join(", ")}</p>
        </div>
      </div>
    </article>
  );
}

