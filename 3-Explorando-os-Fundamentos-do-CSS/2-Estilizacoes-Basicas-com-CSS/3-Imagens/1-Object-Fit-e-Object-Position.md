# Imagens (`object-fit` e `object-position`)

Quando uma imagem (`<img>`) tem largura e altura fixas diferentes de sua proporção natural, podemos controlar como ela se ajusta dentro da caixa:

## `object-fit`

| Valor | Comportamento |
| --- | --- |
| `fill` *(padrão)* | Estica/achata a imagem para preencher exatamente a caixa (pode distorcer). |
| `contain` | Mantém a proporção mostrando a **imagem inteira** (pode sobrar espaço vazio). |
| `cover` | Mantém a proporção preenchendo **toda a caixa** (corta o excesso). |
| `none` | Mantém o tamanho original sem redimensionar. |
| `scale-down` | Escolhe o menor resultado entre `none` e `contain`. |

## `object-position`

Define o ponto de foco/recorte dentro da caixa (similar ao `background-position`), ex.: `center`, `top`, `left bottom`, `20% 80%`.

Veja [`imagens.html`](./imagens.html).
