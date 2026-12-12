export default function SearchBar({ nome, setNome, onBuscar, loading }) {
  return (
    <form onSubmit={onBuscar} className="flex flex-col sm:flex-row gap-3 w-full">
      <input
        value={nome}
        onChange={e => setNome(e.target.value)}
        placeholder="Digite o nome ou número do Pokémon..."
        className="flex-1 rounded-xl border-2 border-red-200 p-4 outline-none focus:border-red-500"
      />
      <button
        disabled={loading || !nome.trim()}
        className="rounded-xl bg-red-600 px-7 py-4 font-bold text-white hover:bg-red-700 disabled:opacity-50"
      >
        {loading ? "Buscando..." : "Buscar Pokémon"}
      </button>
    </form>
  );
}

