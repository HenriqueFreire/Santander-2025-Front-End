# Margin

A propriedade `margin` define o **espaçamento externo** (fora das bordas) entre um elemento e os elementos vizinhos.

## Lados individuais

- `margin-top` (superior)
- `margin-right` (direita)
- `margin-bottom` (inferior)
- `margin-left` (esquerda)

## Atalho (*shorthand*) `margin`

| Quantidade de valores | Ordem aplicada |
| --- | --- |
| **1 valor** | Todos os 4 lados |
| **2 valores** | `cima/baixo` · `esquerda/direita` |
| **3 valores** | `cima` · `esquerda/direita` · `baixo` |
| **4 valores** | Sentido horário: `cima` · `direita` · `baixo` · `esquerda` |

## Recursos úteis

- **`margin: 0 auto;` / `margin: 20px auto;`**: centraliza **horizontalmente** um elemento de bloco com largura definida (`width`).
- **`inherit`**: herda a margem do elemento pai.
- Aceita **valores negativos** (ex.: `margin-top: -30px`).
- Veja o exemplo prático em [`6-dimensionamento-e-espacamento.html`](./6-dimensionamento-e-espacamento.html).
