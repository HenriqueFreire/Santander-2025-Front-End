# Formatando Textos — Parte 1

Nesta aula revisamos tags de formatação de texto no HTML e introduzimos o conceito de **semântica** e **acessibilidade**.

## Exemplo prático

Veja o arquivo executável em [`2-formatando-textos-parte-1.html`](./2-formatando-textos-parte-1.html).

## Tags abordadas

| Tag | Efeito / Uso |
| --- | --- |
| `<i>` | **Itálico** — comum em citações, termos estrangeiros, regionais ou gírias. |
| `<b>` | **Negrito** (*bold*) — destaque apenas visual. |
| `<strong>` | **Negrito semântico** — visualmente igual ao `<b>`, mas indica **ênfase/importância** no texto. |
| `<u>` | **Sublinhado** (*underline*). Pode ser combinado com outras tags (ex.: `<b><u>...</u></b>`). |
| `<mark>` | **Marca-texto** — destaca o trecho com fundo amarelo por padrão. |
| `<sup>` | **Sobrescrito** — texto menor e elevado (ex.: `10²` ou asterisco de nota `Programe*`). |
| `<sub>` | **Subscrito** — texto menor e rebaixado (ex.: `H₂O`). |
| `<blockquote>` | **Bloco de citação** — exibe o trecho recuado à esquerda. |

## Semântica e acessibilidade: `<b>` vs `<strong>`

- **Semântica** é estruturar o HTML de forma que o significado de cada trecho fique claro ao ler o código (e para navegadores, buscadores e tecnologias assistivas).
- Visualmente, `<b>` e `<strong>` renderizam o mesmo negrito, mas leitores de tela podem aplicar entonação mais enfática em trechos marcados com `<strong>`.
- Quando quiser dar **importância real** ao texto, prefira `<strong>`; use `<b>` apenas para destaque visual.
