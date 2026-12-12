# PokéBusca

Aplicação desenvolvida com React e Tailwind CSS que consome a PokéAPI para pesquisar Pokémon pelo nome ou número.

## Tecnologias
- React
- JavaScript
- Vite
- Tailwind CSS
- PokéAPI
- Fetch API

## Funcionalidades
- Busca de Pokémon por nome ou número.
- Exibição de imagem, tipos, altura, peso e habilidades.
- Estado de carregamento.
- Tratamento de erros de conexão.
- Tratamento de Pokémon não encontrado (HTTP 404).
- Botão para limpar a busca.

## Como executar
1. Clone o repositório.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. Acesse o endereço indicado pelo Vite.

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?

O useEffect permite executar efeitos colaterais depois que o componente é renderizado. Ele é útil para buscar dados automaticamente quando um componente é carregado ou quando uma dependência muda. Quando a busca depende de um botão, a requisição deve ficar na função do evento, evitando chamadas desnecessárias.

### Como try/catch e response.ok ajudam a lidar com erros?

O try/catch permite capturar erros que acontecem durante uma operação assíncrona, evitando que a aplicação pare inesperadamente. Já response.ok verifica se a resposta HTTP foi bem-sucedida. Como o fetch não rejeita automaticamente respostas como 404 ou 500, precisamos verificar response.ok e lançar um erro manualmente quando necessário.

## API utilizada
https://pokeapi.co/
