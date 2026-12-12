export default function Loading() {
  return (
    <div className="py-10 text-center text-lg font-bold text-blue-800" role="status">
      <div className="mx-auto mb-3 h-12 w-12 animate-spin rounded-full border-4 border-red-200 border-t-red-600"></div>
      Procurando Pokémon...
    </div>
  );
}

