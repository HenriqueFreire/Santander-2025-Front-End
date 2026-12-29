# Propriedades de Exibição (`display` e `visibility`)

A propriedade `display` define como um elemento HTML se comporta no fluxo da página e como seus filhos são organizados.

## Exemplo prático

Veja [`display.html`](./display.html).

## Principais valores de `display`

| Valor | Quebra linha? | Aceita `width`/`height`? | Comportamento |
| --- | --- | --- | --- |
| `block` | **Sim** | **Sim** | Ocupa toda a largura disponível (ex.: `<div>`, `<p>`, `<h1>`, `<section>`). |
| `inline` | **Não** | **Não** | Ocupa apenas a largura do conteúdo; `margin`/`padding` verticais não empurram outras linhas (ex.: `<span>`, `<a>`, `<strong>`). |
| `inline-block` | **Não** | **Sim** | Fica na mesma linha como `inline`, mas respeita `width`, `height`, `margin` e `padding` verticais como `block`. |
| `none` | — | — | Remove o elemento visualmente **e do layout** (não ocupa espaço). |

## `display: none` vs `visibility: hidden`

| Propriedade | Visível? | Ocupa espaço na página? |
| --- | --- | --- |
| `display: none` | Não | **Não** (elementos vizinhos sobem para ocupar o lugar). |
| `visibility: hidden` | Não | **Sim** (mantém o "buraco" reservado no layout). |

## Alinhamento de elementos inline

- Use `text-align` (`left`, `center`, `right`) no **elemento pai** para alinhar textos e elementos `inline` / `inline-block` horizontalmente.
- Use `vertical-align` (`baseline`, `top`, `middle`, `bottom`) no próprio elemento `inline` / `inline-block`.

## Flexbox vs Grid Layout

- **Flexbox (`display: flex`):** **unidimensional** — organiza itens em **uma linha ou uma coluna** por vez (ótimo para menus, barras, cards em linha).
- **Grid (`display: grid`):** **bidimensional** — organiza itens em **linhas e colunas** simultaneamente (ótimo para layouts completos de página).
