# Fundo dos Elementos (`background`)

Propriedades para controlar cor, imagens, gradientes e comportamento de fundo em qualquer elemento HTML.

| Propriedade | Principais valores |
| --- | --- |
| `background-color` | Cor sólida (`#fff`, `rgba(...)`, `hsl(...)`). |
| `background-image` | `url(...)`, `linear-gradient(...)`, `radial-gradient(...)`, `repeating-linear-gradient(...)`. Aceita **múltiplas camadas** separadas por vírgula. |
| `background-size` | `auto`, `cover`, `contain`, `100px 50px`, `100%`. |
| `background-repeat` | `repeat`, `no-repeat`, `repeat-x`, `repeat-y`, `space`, `round`. |
| `background-position` | `center`, `top right`, `left bottom`, `50% 20px`. |
| `background-attachment` | `scroll` *(padrão)*, `fixed` (efeito *parallax*), `local`. |
| `background-origin` | Área de origem da imagem: `padding-box`, `border-box`, `content-box`. |
| `background-clip` | Área onde o fundo é recortado: `border-box`, `padding-box`, `content-box`, `text` (texto com fundo gradiente/imagem). |
| `background-blend-mode` | Mesclagem entre camadas de fundo (`multiply`, `screen`, `overlay`, `darken`, `lighten`, etc.). |

## Shorthand `background`

Permite combinar várias propriedades em uma única declaração (quando incluir `background-size`, separe de `background-position` com `/`):

```css
.banner {
    background: linear-gradient(135deg, #0d4f5c, #26a69a) center / cover no-repeat fixed;
}
```
