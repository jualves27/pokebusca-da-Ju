
import { useState } from "react";

// EMBARALHAR PERGUNTAS E ALTERNATIVAS
function embaralhar(lista) {
  return [...lista].sort(() => Math.random() - 0.5);
}

// CRIAR UMA PERGUNTA
function criarPergunta(pergunta, resposta, alternativas, explicacao) {
  const opcoes = [
    ...new Set([String(resposta), ...alternativas.map(String)]),
  ];

  // Garante pelo menos quatro alternativas diferentes
  while (opcoes.length < 4) {
    opcoes.push(`Alternativa ${opcoes.length + 1}`);
  }

  return {
    pergunta,
    resposta: String(resposta),
    alternativas: embaralhar(opcoes.slice(0, 4)),
    explicacao,
  };
}

// QUIZ DE CONHECIMENTOS GERAIS
const perguntasGerais = [
  criarPergunta(
    "Qual é o Pokémon número 001 da Pokédex?",
    "Bulbasaur",
    ["Charmander", "Pikachu", "Squirtle"],
    "Bulbasaur é o primeiro Pokémon da Pokédex Nacional."
  ),
  criarPergunta(
    "Qual é o tipo do Pikachu?",
    "Elétrico",
    ["Fogo", "Água", "Grama"],
    "Pikachu é um Pokémon do tipo Elétrico."
  ),
  criarPergunta(
    "Em qual Pokémon Charmander evolui?",
    "Charmeleon",
    ["Charizard", "Dragonite", "Arcanine"],
    "Charmander evolui para Charmeleon e depois para Charizard."
  ),
  criarPergunta(
    "Qual é o nome do treinador protagonista mais conhecido do anime?",
    "Ash Ketchum",
    ["Brock", "Gary", "Professor Carvalho"],
    "Ash Ketchum é o protagonista clássico do anime Pokémon."
  ),
  criarPergunta(
    "Qual destes Pokémon é do tipo Água?",
    "Squirtle",
    ["Vulpix", "Bulbasaur", "Geodude"],
    "Squirtle é um Pokémon inicial do tipo Água."
  ),
  criarPergunta(
    "Qual item é usado para capturar Pokémon?",
    "Poké Bola",
    ["Poção", "Pedra da Lua", "Bicicleta"],
    "As Poké Bolas são utilizadas para capturar Pokémon."
  ),
  criarPergunta(
    "Qual é a evolução final de Bulbasaur?",
    "Venusaur",
    ["Ivysaur", "Vileplume", "Meganium"],
    "Bulbasaur evolui para Ivysaur e depois para Venusaur."
  ),
  criarPergunta(
    "Qual destes Pokémon pode voar?",
    "Pidgeot",
    ["Diglett", "Geodude", "Slowpoke"],
    "Pidgeot é um Pokémon dos tipos Normal e Voador."
  ),
  criarPergunta(
    "Qual é o nome do professor que aparece na região de Kanto?",
    "Professor Carvalho",
    ["Professor Elm", "Professor Rowan", "Professor Kukui"],
    "O Professor Carvalho é um dos personagens clássicos de Kanto."
  ),
  criarPergunta(
    "Qual destes é um Pokémon inicial de Fogo?",
    "Charmander",
    ["Squirtle", "Bulbasaur", "Psyduck"],
    "Charmander é um dos três iniciais da região de Kanto."
  ),
];

// DESAFIO MESTRE
const perguntasMestre = [
  criarPergunta(
    "Qual tipo é super efetivo contra o tipo Dragão?",
    "Gelo",
    ["Fogo", "Água", "Normal"],
    "Ataques do tipo Gelo são super efetivos contra Dragão."
  ),
  criarPergunta(
    "Qual tipo é imune a ataques do tipo Elétrico?",
    "Terra",
    ["Água", "Voador", "Aço"],
    "Pokémon do tipo Terra são imunes a ataques Elétricos."
  ),
  criarPergunta(
    "Qual destes Pokémon é do tipo Fantasma?",
    "Gengar",
    ["Machamp", "Lapras", "Arcanine"],
    "Gengar é dos tipos Fantasma e Venenoso."
  ),
  criarPergunta(
    "Qual tipo é super efetivo contra Psíquico?",
    "Noturno",
    ["Fogo", "Água", "Grama"],
    "O tipo Noturno é super efetivo contra Psíquico."
  ),
  criarPergunta(
    "Qual é a evolução de Eevee usando uma Pedra da Água?",
    "Vaporeon",
    ["Jolteon", "Flareon", "Espeon"],
    "Eevee evolui para Vaporeon usando uma Pedra da Água."
  ),
  criarPergunta(
    "Qual destes Pokémon é do tipo Aço?",
    "Steelix",
    ["Dragonite", "Gyarados", "Snorlax"],
    "Steelix é dos tipos Aço e Terra."
  ),
  criarPergunta(
    "Qual tipo é fraco contra ataques do tipo Lutador?",
    "Normal",
    ["Fantasma", "Venenoso", "Fada"],
    "O tipo Normal recebe dano super efetivo de Lutador."
  ),
  criarPergunta(
    "Qual destes Pokémon possui o tipo Dragão?",
    "Salamence",
    ["Pikachu", "Ninetales", "Blastoise"],
    "Salamence é dos tipos Dragão e Voador."
  ),
  criarPergunta(
    "Qual habilidade pode aumentar o poder de golpes de Fogo?",
    "Blaze",
    ["Torrent", "Overgrow", "Static"],
    "Blaze aumenta o poder de golpes de Fogo quando o Pokémon está com pouca vida."
  ),
  criarPergunta(
    "Qual tipo é super efetivo contra Fada?",
    "Aço",
    ["Água", "Elétrico", "Terra"],
    "Os tipos Aço e Venenoso são super efetivos contra Fada."
  ),
];

// DADOS DO POKÉMON PARA O QUIZ DA CARTA
function obterTipos(pokemon) {
  if (!pokemon) return [];

  const lista = pokemon.tipos || pokemon.types || [];

  if (!Array.isArray(lista)) return [];

  return lista
    .map((tipo) =>
      typeof tipo === "string"
        ? tipo
        : tipo.type?.name || tipo.name
    )
    .filter(Boolean);
}

function obterHabilidades(pokemon) {
  if (!pokemon) return [];

  const lista = pokemon.habilidades || pokemon.abilities || [];

  if (!Array.isArray(lista)) return [];

  return lista
    .map((habilidade) =>
      typeof habilidade === "string"
        ? habilidade
        : habilidade.ability?.name || habilidade.name
    )
    .filter(Boolean);
}

function formatarNome(nome) {
  if (!nome) return "Desconhecido";

  return String(nome)
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letra) => letra.toUpperCase());
}

// CRIAR PERGUNTAS AUTOMATICAMENTE SOBRE A CARTA
function criarPerguntasCarta(pokemon) {
  if (!pokemon) return [];

  const nome = formatarNome(pokemon.nome || pokemon.name);
  const tipos = obterTipos(pokemon);
  const habilidades = obterHabilidades(pokemon);

  const altura = pokemon.altura ?? pokemon.height;
  const peso = pokemon.peso ?? pokemon.weight;
  const numero = pokemon.id;

  const perguntas = [];

  // TIPO PRINCIPAL
  if (tipos.length > 0) {
    const tipoPrincipal = formatarNome(tipos[0]);

    perguntas.push(
      criarPergunta(
        `Qual é o tipo principal de ${nome}?`,
        tipoPrincipal,
        ["Fogo", "Água", "Grama", "Elétrico"],
        `${nome} possui o tipo ${tipoPrincipal}.`
      )
    );

    // QUANTIDADE DE TIPOS
    perguntas.push(
      criarPergunta(
        `Quantos tipos ${nome} possui?`,
        String(tipos.length),
        ["1", "2", "3", "4"],
        `${nome} possui ${tipos.length} tipo(s).`
      )
    );
  }

  // HABILIDADES
  if (habilidades.length > 0) {
    const habilidade = formatarNome(habilidades[0]);

    perguntas.push(
      criarPergunta(
        `Qual habilidade aparece nos dados de ${nome}?`,
        habilidade,
        ["Blaze", "Torrent", "Static", "Overgrow"],
        `${nome} possui a habilidade ${habilidade}.`
      )
    );

    perguntas.push(
      criarPergunta(
        `Quantas habilidades ${nome} possui nos dados da carta?`,
        String(habilidades.length),
        ["1", "2", "3", "4"],
        `${nome} possui ${habilidades.length} habilidade(s) registrada(s).`
      )
    );
  }

  // ALTURA
  if (altura !== undefined && altura !== null) {
    perguntas.push(
      criarPergunta(
        `Qual é a altura de ${nome}?`,
        `${altura} m`,
        ["0.5 m", "1 m", "1.5 m", "2 m"],
        `${nome} possui ${altura} metro(s) de altura.`
      )
    );
  }

  // PESO
  if (peso !== undefined && peso !== null) {
    perguntas.push(
      criarPergunta(
        `Qual é o peso de ${nome}?`,
        `${peso} kg`,
        ["5 kg", "10 kg", "25 kg", "50 kg"],
        `${nome} pesa ${peso} kg.`
      )
    );
  }

  // NÚMERO NA POKÉDEX
  if (numero !== undefined && numero !== null) {
    perguntas.push(
      criarPergunta(
        `Qual é o número de ${nome} na Pokédex?`,
        String(numero),
        ["1", "4", "25", "150"],
        `${nome} está registrado com o número ${numero}.`
      )
    );
  }

  // IDENTIFICAÇÃO DO POKÉMON
  perguntas.push(
    criarPergunta(
      "Qual Pokémon está sendo usado neste desafio?",
      nome,
      ["Pikachu", "Charizard", "Bulbasaur", "Squirtle"],
      `O Pokémon escolhido para este desafio é ${nome}.`
    )
  );

  return embaralhar(perguntas);
}

export default function QuizPokemon({ pokemon, onVoltar }) {
  const [modo, setModo] = useState("");
  const [perguntas, setPerguntas] = useState([]);
  const [indice, setIndice] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState("");
  const [pontuacao, setPontuacao] = useState(0);
  const [finalizado, setFinalizado] = useState(false);
  const [respondido, setRespondido] = useState(false);

  function iniciarQuiz(tipo) {
    let lista = [];

    if (tipo === "carta") {
      lista = criarPerguntasCarta(pokemon);

      if (lista.length === 0) {
        alert("Pesquise um Pokémon antes de iniciar o Quiz da Carta!");
        return;
      }
    }

    if (tipo === "geral") {
      lista = embaralhar(perguntasGerais);
    }

    if (tipo === "mestre") {
      lista = embaralhar(perguntasMestre);
    }

    setModo(tipo);
    setPerguntas(lista);
    setIndice(0);
    setPontuacao(0);
    setRespostaSelecionada("");
    setRespondido(false);
    setFinalizado(false);
  }

  function responder(alternativa) {
    if (respondido) return;

    setRespostaSelecionada(alternativa);
    setRespondido(true);

    if (alternativa === perguntas[indice].resposta) {
      setPontuacao((atual) => atual + 1);
    }
  }

  function proximaPergunta() {
    if (indice + 1 < perguntas.length) {
      setIndice((atual) => atual + 1);
      setRespostaSelecionada("");
      setRespondido(false);
    } else {
      setFinalizado(true);
    }
  }

  function voltarMenu() {
    setModo("");
    setPerguntas([]);
    setFinalizado(false);
    setIndice(0);
    setPontuacao(0);
    setRespostaSelecionada("");
    setRespondido(false);
  }

  const perguntaAtual = perguntas[indice];

  const nomeModo = {
    carta: "Quiz da Carta",
    geral: "Conhecimentos Pokémon",
    mestre: "Desafio Mestre",
  };

  return (
    <section className="w-full rounded-3xl border border-amber-200 bg-white p-5 shadow-lg sm:p-8">

      {!modo && (
        <>
          <div className="mb-8 text-center">
            <span className="text-5xl">🎮</span>

            <h2 className="mt-3 text-3xl font-black text-blue-900">
              PokéQuiz
            </h2>

            <p className="mt-2 text-gray-500">
              Teste seus conhecimentos e mostre que você é um verdadeiro mestre Pokémon!
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            <button
              onClick={() => iniciarQuiz("carta")}
              className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">🃏</span>

              <h3 className="mt-4 text-lg font-black text-blue-900">
                Quiz da Carta
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Responda perguntas sobre o Pokémon que está na sua carta.
              </p>

              <p className="mt-4 font-bold text-amber-700">
                Jogar →
              </p>
            </button>

            <button
              onClick={() => iniciarQuiz("geral")}
              className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">⚡</span>

              <h3 className="mt-4 text-lg font-black text-blue-900">
                Conhecimentos Pokémon
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Perguntas sobre personagens, evoluções e curiosidades.
              </p>

              <p className="mt-4 font-bold text-blue-700">
                Jogar →
              </p>
            </button>

            <button
              onClick={() => iniciarQuiz("mestre")}
              className="rounded-2xl border-2 border-purple-200 bg-purple-50 p-6 text-left transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="text-4xl">🏆</span>

              <h3 className="mt-4 text-lg font-black text-blue-900">
                Desafio Mestre
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Um desafio mais difícil sobre tipos, habilidades e estratégias.
              </p>

              <p className="mt-4 font-bold text-purple-700">
                Jogar →
              </p>
            </button>

          </div>

          <button
            onClick={onVoltar}
            className="mt-8 w-full rounded-xl bg-blue-900 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
          >
            ← Voltar ao PokéBusca
          </button>
        </>
      )}

      {modo && !finalizado && perguntaAtual && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-amber-600">
                {nomeModo[modo]}
              </p>

              <h2 className="text-2xl font-black text-blue-900">
                Pergunta {indice + 1} de {perguntas.length}
              </h2>
            </div>

            <span className="rounded-full bg-amber-100 px-4 py-2 font-bold text-amber-800">
              ⭐ {pontuacao} pontos
            </span>
          </div>

          <div className="mb-6 h-3 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-amber-400 transition-all"
              style={{
                width: `${((indice + 1) / perguntas.length) * 100}%`,
              }}
            />
          </div>

          <div className="rounded-2xl bg-blue-50 p-6">
            <p className="text-xl font-bold text-blue-950">
              {perguntaAtual.pergunta}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {perguntaAtual.alternativas.map((alternativa) => {
              const correta = alternativa === perguntaAtual.resposta;
              const selecionada = alternativa === respostaSelecionada;

              let estilo =
                "border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50";

              if (respondido && correta) {
                estilo = "border-green-500 bg-green-100 text-green-800";
              } else if (respondido && selecionada && !correta) {
                estilo = "border-red-500 bg-red-100 text-red-800";
              }

              return (
                <button
                  key={alternativa}
                  onClick={() => responder(alternativa)}
                  disabled={respondido}
                  className={`rounded-xl border-2 p-4 text-left font-semibold transition ${estilo}`}
                >
                  {alternativa}

                  {respondido && correta && " ✓"}
                  {respondido && selecionada && !correta && " ✕"}
                </button>
              );
            })}
          </div>

          {respondido && (
            <div className="mt-6 rounded-xl bg-amber-50 p-4">
              <p className="font-bold text-blue-900">
                {respostaSelecionada === perguntaAtual.resposta
                  ? "🎉 Resposta correta!"
                  : "😅 Não foi dessa vez!"}
              </p>

              <p className="mt-2 text-sm text-gray-700">
                {perguntaAtual.explicacao}
              </p>

              <button
                onClick={proximaPergunta}
                className="mt-4 w-full rounded-xl bg-blue-900 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
              >
                {indice + 1 === perguntas.length
                  ? "Ver resultado"
                  : "Próxima pergunta →"}
              </button>
            </div>
          )}

          <button
            onClick={voltarMenu}
            className="mt-6 text-sm font-bold text-blue-700 hover:underline"
          >
            ← Voltar aos quizzes
          </button>
        </>
      )}

      {finalizado && (
        <div className="py-8 text-center">
          <span className="text-6xl">
            {pontuacao >= 8 ? "🏆" : pontuacao >= 5 ? "⭐" : "🎮"}
          </span>

          <h2 className="mt-4 text-3xl font-black text-blue-900">
            Quiz finalizado!
          </h2>

          <p className="mt-3 text-gray-600">
            Você concluiu o desafio {nomeModo[modo]}.
          </p>

          <div className="my-8 rounded-2xl bg-amber-50 p-6">
            <p className="text-sm font-bold text-amber-700">
              SUA PONTUAÇÃO
            </p>

            <p className="mt-2 text-5xl font-black text-blue-900">
              {pontuacao}/{perguntas.length}
            </p>

            <p className="mt-3 font-semibold text-gray-600">
              {pontuacao === perguntas.length
                ? "Perfeito! Você é um verdadeiro Mestre Pokémon!"
                : pontuacao >= 7
                ? "Muito bem! Você conhece bastante sobre Pokémon!"
                : pontuacao >= 5
                ? "Bom trabalho! Continue treinando!"
                : "Não desista! Todo mestre começa como iniciante."}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => iniciarQuiz(modo)}
              className="flex-1 rounded-xl bg-blue-900 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
            >
              Jogar novamente
            </button>

            <button
              onClick={voltarMenu}
              className="flex-1 rounded-xl border-2 border-blue-900 px-5 py-3 font-bold text-blue-900 transition hover:bg-blue-50"
            >
              Escolher outro quiz
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
