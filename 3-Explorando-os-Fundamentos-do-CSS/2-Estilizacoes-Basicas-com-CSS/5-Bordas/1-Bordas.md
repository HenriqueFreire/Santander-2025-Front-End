# Bordas (`border` e `border-image`)

## Bordas básicas

| Propriedade | Exemplos |
| --- | --- |
| `border-width` | `1px`, `thin`, `medium`, `thick` (aceita 1–4 valores como `margin`/`padding`). |
| `border-style` | `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`. |
| `border-color` | Qualquer cor CSS (`#0d4f5c`, `rgba(...)`, `transparent`). |
| `border` *(shorthand)* | `border: 2px solid #0d4f5c;` (ou por lado: `border-top`, `border-right`, etc.). |
| `border-radius` | Arredondamento dos cantos (`8px`, `50%` para círculo, `10px 20px 30px 40px`, ou formato elíptico `20px / 10px`). |

## Bordas com imagem (`border-image`)

| Propriedade | Função |
| --- | --- |
| `border-image-source` | Define a imagem ou gradiente usado como borda (`url(...)` ou `linear-gradient(...)`). |
| `border-image-slice` | Fatia a imagem em 9 regiões (cantos, lados e centro; `fill` preenche o centro). |
| `border-image-width` | Largura da imagem da borda. |
| `border-image-repeat` | `stretch`, `repeat`, `round`, `space`. |
| `border-image-outset` | Quanto a borda de imagem se projeta **para fora** da caixa da borda. |

Veja o exemplo prático em [`bordas.html`](./bordas.html).
