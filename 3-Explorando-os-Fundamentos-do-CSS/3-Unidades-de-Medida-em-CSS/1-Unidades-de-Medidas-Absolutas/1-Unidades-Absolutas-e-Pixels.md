# Unidades de Medidas Absolutas

Unidades absolutas têm tamanho fixo e **não dependem** do elemento pai nem da tela (com exceção da relação entre pixel físico e lógico).

## Principais unidades absolutas

| Unidade | Nome | Referência |
| --- | --- | --- |
| `px` | Pixel CSS | Mais comum na web (`1px = 1/96in`). |
| `cm` | Centímetro | `1cm = 96px / 2.54` (~37.8px). |
| `mm` | Milímetro | `1mm = 1/10cm`. |
| `in` | Polegada (*inch*) | `1in = 96px`. |
| `pt` | Ponto | `1pt = 1/72in` (comum em impressão). |
| `pc` | Pica | `1pc = 12pt`. |

## Pixels físicos vs pixels lógicos

- **Pixel físico (hardware):** o menor ponto luminoso real da tela do dispositivo.
- **Pixel lógico (CSS pixel):** unidade abstrata usada pelo navegador para manter tamanhos legíveis mesmo em telas de alta densidade (*Retina* / `devicePixelRatio` 2x, 3x).
- Em uma tela `2x`, `1px` CSS corresponde a um bloco de `2 × 2` pixels físicos.
