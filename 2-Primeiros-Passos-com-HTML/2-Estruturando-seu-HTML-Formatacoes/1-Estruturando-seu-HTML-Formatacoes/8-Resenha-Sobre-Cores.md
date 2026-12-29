# Resenha Sobre Cores

Mesmo não sendo o foco central do HTML, entender como cores são representadas é essencial para estilizar páginas com **CSS**.

## Exemplo prático

Veja o arquivo executável em [`8-resenha-sobre-cores.html`](./8-resenha-sobre-cores.html).

## Formatos de cor suportados nos navegadores

| Formato | Exemplo | Como funciona |
| --- | --- | --- |
| **Nome** | `red`, `black`, `aquamarine` | Cerca de 140 nomes padronizados em inglês (fácil leitura, mas pode ter pequenas variações históricas de interpretação em alguns casos). |
| **Hexadecimal** | `#ff0000`, `#0000ff` | Base 16 (`0–9`, `A–F`). Formato `#RRGGBB`: dois dígitos para vermelho, dois para verde e dois para azul. |
| **RGB** | `rgb(145, 130, 23)` | Combinação de *Red*, *Green* e *Blue* (valores de `0` a `255`). |
| **RGBA** | `rgba(145, 130, 23, 0.5)` | Mesmo RGB com canal **Alfa** (`0` = transparente, `1` = opaco). |
| **HSL** | `hsl(240, 50%, 60%)` | *Hue* (matiz, `0–360°`: `0` vermelho, `120` verde, `240` azul), *Saturation* (saturação, `%`) e *Lightness* (luminosidade, `%`). |
| **HSLA** | `hsla(240, 50%, 60%, 0.9)` | Mesmo HSL com canal **Alfa** de transparência (`0` a `1`). |

## Dicas da aula

- O **VS Code** oferece um seletor visual de cores ao passar o mouse sobre qualquer valor de cor no CSS.
- O **W3Schools** disponibiliza calculadoras e referências úteis (como *HSL Calculator* e lista completa de nomes de cores).
- Considere também a **teoria das cores** em interfaces: vermelho para erro/perigo, amarelo para alerta/aviso e verde para sucesso/confirmação.
