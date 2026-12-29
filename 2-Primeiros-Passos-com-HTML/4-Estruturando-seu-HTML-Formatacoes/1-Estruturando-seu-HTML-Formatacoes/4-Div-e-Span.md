# Div e Span

`<div>` e `<span>` são tags "curingas" de estruturação: **não carregam peso semântico**, mas delimitam áreas no HTML para organizar o layout e aplicar **CSS** (e manipular via JavaScript) com facilidade.

## Exemplo prático

Veja o arquivo executável em [`4-div-e-span.html`](./4-div-e-span.html).

## `<div>` vs `<span>`

| Tag | Display padrão | Comportamento | Uso típico |
| --- | --- | --- | --- |
| `<div>` | `block` | Ocupa toda a largura horizontal disponível e **quebra linha** antes e depois. | Agrupar blocos/seções (cabeçalho, menu lateral, conteúdo, cards, rodapé). |
| `<span>` | `inline` | Ocupa apenas a largura do conteúdo e **não quebra linha**. | Destacar ou estilizar um trecho específico dentro de um texto/parágrafo. |

## Como pensar na estruturação de uma página

- Pense **de fora para dentro**: primeiro os grandes blocos (cabeçalho, menu lateral, área de conteúdo, rodapé), depois os blocos internos (ex.: lista de posts, imagem, texto, links).
- Desenhar um **rascunho/mockup** (no papel ou ferramenta gráfica) com retângulos em volta das regiões ajuda muito antes de escrever o código.
- Nos projetos modernos, sempre que houver significado estrutural claro (como cabeçalho, menu ou rodapé), vale combinar ou preferir **tags semânticas** (abordadas em HTML II).
