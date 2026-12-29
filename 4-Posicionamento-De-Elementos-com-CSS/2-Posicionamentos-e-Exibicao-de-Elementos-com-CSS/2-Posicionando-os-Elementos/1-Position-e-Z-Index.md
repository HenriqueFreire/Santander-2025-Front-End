# Posicionando os Elementos (`position` e `z-index`)

A propriedade `position` controla como um elemento é posicionado no documento e como `top`, `right`, `bottom`, `left` e `z-index` atuam sobre ele.

## Exemplo prático

Veja [`position.html`](./position.html).

## Valores de `position`

| Valor | Sai do fluxo normal? | Referência de deslocamento |
| --- | --- | --- |
| `static` *(padrão)* | Não | Ignora `top`, `right`, `bottom`, `left` e `z-index`. |
| `relative` | Não *(mantém espaço original)* | Desloca em relação à **sua própria posição original**. Também cria referência para filhos `absolute`. |
| `absolute` | **Sim** | Posiciona em relação ao **ancestral posicionado** mais próximo (com `position` ≠ `static`) ou à página/viewport. |
| `fixed` | **Sim** | Fixa em relação à **viewport (janela)** — não se move ao rolar a página. |
| `sticky` | Híbrido | Comporta-se como `relative` até atingir um limite (ex.: `top: 0`) no scroll, quando passa a grudar como `fixed`. |

## `z-index` (empilhamento)

- Controla qual elemento posicionado (`position` ≠ `static`, ou item flex/grid) fica **na frente** ou **atrás** no eixo Z.
- Valores **maiores** ficam por cima de valores **menores** (aceita números negativos).
