export default function NotFound({ onLimpar }) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
      <span className="text-6xl">😢</span>
      <h2 className="mt-4 text-2xl font-black text-blue-900">Pokémon não encontrado!</h2>
      <p className="mt-2 text-gray-500">Não encontramos esse Pokémon. Confira o nome ou número digitado.</p>
      <button onClick={onLimpar} className="mt-5 rounded-xl bg-red-600 px-6 py-3 font-bold text-white hover:bg-red-700">
        Limpar busca
      </button>
    </div>
  );
}

