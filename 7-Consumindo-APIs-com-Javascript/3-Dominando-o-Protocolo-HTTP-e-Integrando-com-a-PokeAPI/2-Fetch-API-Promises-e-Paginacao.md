# Fetch API, Promises, Modelo Próprio e Paginação

## 1. Consumindo a PokéAPI com `fetch()`
O `fetch()` retorna uma **Promise**, permitindo encadear `.then()`, `.catch()` e `.finally()`:

```js
fetch(url)
  .then((response) => response.json())
  .then((jsonBody) => jsonBody.results)
  .then((pokemons) => pokemons.map(pokeApi.getPokemonDetail))
  .then((detailRequests) => Promise.all(detailRequests))
  .then((pokemonsDetails) => pokemonsDetails)
  .catch((error) => console.error(error));
```

## 2. Separação de Responsabilidades
- **`pokemon-model.js`:** classe `Pokemon` com apenas os dados usados na interface (`number`, `name`, `type`, `types`, `photo`).
- **`poke-api.js`:** isola as chamadas `fetch()` e converte o JSON bruto da API para o modelo próprio (`convertPokeApiDetailToPokemon`).
- **`main.js`:** manipula o DOM, renderiza os cards com `.map(...).join('')` e controla a paginação.

## 3. Paginação e Limite da 1ª Geração
```js
const maxRecords = 151;
const limit = 10;
let offset = 0;

loadMoreButton.addEventListener('click', () => {
  offset += limit;
  const qtdNextPage = offset + limit;

  if (qtdNextPage >= maxRecords) {
    const newLimit = maxRecords - offset;
    loadPokemonItens(offset, newLimit);
    loadMoreButton.parentElement.removeChild(loadMoreButton);
  } else {
    loadPokemonItens(offset, limit);
  }
});
```
