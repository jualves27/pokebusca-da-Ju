const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function buscarPokemon(nome) {
  const resposta = await fetch(`${API_URL}/${encodeURIComponent(nome.toLowerCase().trim())}`);

  if (resposta.status === 404) {
    throw new Error("NOT_FOUND");
  }

  if (!resposta.ok) {
    throw new Error("REQUEST_ERROR");
  }

  const dados = await resposta.json();

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other["official-artwork"].front_default || dados.sprites.front_default,
    altura: dados.height / 10,
    peso: dados.weight / 10,
    experiencia: dados.base_experience,
    tipos: dados.types.map(item => item.type.name),
    habilidades: dados.abilities.map(item => item.ability.name)
  };
}
