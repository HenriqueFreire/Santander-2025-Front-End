# Flexbox — Conceitos e Propriedades do Container

O **Flexbox** (*Flexible Box Layout*) é um modelo de layout **unidimensional** do CSS pensado para distribuir, alinhar e dimensionar itens ao longo de um **eixo principal** (*main axis*) e de um **eixo transversal** (*cross axis*).

## Ativando o Flexbox

```css
.container {
    display: flex; /* ou inline-flex */
}
```

- **Flex Container:** o elemento pai com `display: flex`.
- **Flex Items:** os filhos diretos desse container.

## Propriedades do Container

| Propriedade | Principais valores | Função |
| --- | --- | --- |
| `flex-direction` | `row` *(padrão)*, `row-reverse`, `column`, `column-reverse` | Define a direção do **eixo principal**. |
| `flex-wrap` | `nowrap` *(padrão)*, `wrap`, `wrap-reverse` | Define se os itens quebram de linha quando falta espaço. |
| `flex-flow` | Ex.: `row wrap` | *Shorthand* de `flex-direction` + `flex-wrap`. |
| `justify-content` | `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly` | Alinha itens ao longo do **eixo principal**. |
| `align-items` | `stretch` *(padrão)*, `flex-start`, `flex-end`, `center`, `baseline` | Alinha itens ao longo do **eixo transversal**. |
| `align-content` | `stretch`, `flex-start`, `flex-end`, `center`, `space-between`, `space-around` | Alinha **múltiplas linhas** no eixo transversal (exige `flex-wrap: wrap`). |
| `gap` | `12px`, `12px 24px` (`row-gap` / `column-gap`) | Define o espaçamento **entre** os itens flex. |

Veja o exemplo prático em [`flexbox.html`](./flexbox.html).
