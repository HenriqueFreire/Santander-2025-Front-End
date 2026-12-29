# Criando um Projeto com HTML/CSS para Listagem de Pokémon

## 1. Setup e Organização
- **`normalize.css`** via CDN para padronizar estilos base entre navegadores.
- **Fonte Roboto** (Google Fonts) aplicada globalmente com `box-sizing: border-box`.
- Separação de CSS em arquivos por responsabilidade:
  - `assets/css/global.css` — estilos globais, container `.content` e breakpoints base.
  - `assets/css/pokedex.css` — grade `.pokemons`, cards `.pokemon`, badges `.types` e responsividade.

## 2. Estrutura Semântica do Card
```html
<ol class="pokemons">
  <li class="pokemon grass">
    <span class="number">#001</span>
    <span class="name">Bulbasaur</span>
    <div class="detail">
      <ol class="types">
        <li class="type grass">grass</li>
        <li class="type poison">poison</li>
      </ol>
      <img src="..." alt="Bulbasaur">
    </div>
  </li>
</ol>
```

## 3. Grade Responsiva (Mobile First)
```css
.pokemons {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
}

@media screen and (min-width: 380px) { .pokemons { grid-template-columns: 1fr 1fr; } }
@media screen and (min-width: 576px) { .pokemons { grid-template-columns: 1fr 1fr 1fr; } }
@media screen and (min-width: 992px) { .pokemons { grid-template-columns: repeat(4, 1fr); } }
```
