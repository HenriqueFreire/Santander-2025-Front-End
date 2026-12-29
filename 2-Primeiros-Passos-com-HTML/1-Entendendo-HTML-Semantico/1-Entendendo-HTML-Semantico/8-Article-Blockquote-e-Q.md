# Article, Blockquote e Q

Três tags semânticas voltadas ao **conteúdo principal** (artigos e citações):

## Exemplo prático

Veja o arquivo executável em [`8-article-blockquote-q.html`](./8-article-blockquote-q.html).

## Papel de cada tag

| Tag | Uso |
| --- | --- |
| `<article>` | Representa um **artigo ou conteúdo independente** (ex.: post de blog, notícia, comentário). Permite **aninhamento**: um `<article>` dentro de outro indica relação direta entre ambos (ex.: pergunta e resposta, post e comentário). |
| `<time>` | Tag auxiliar que marca datas/horas semanticamente com `datetime="..."` (na aula também foi mencionado o antigo `pubdate`, hoje substituído por `<time datetime="...">` no HTML5). |
| `<blockquote>` | **Citação em bloco** (várias linhas/parágrafos). Por padrão exibe recuo à esquerda; aceita o atributo `cite="URL"` para indicar a fonte. |
| `<q>` | **Citação curta *inline*** (não quebra linha). O navegador adiciona aspas automaticamente e também aceita `cite="URL"`. |

## Dicas da aula

- O atributo `cite` não cria um link clicável na tela, mas informa a fonte da citação semanticamente para indexadores e ferramentas de leitura.
- Com **CSS**, `<blockquote>` fica muito legível com `background-color`, `padding`, `margin-left: 0` e `border-left` colorido (ex.: `5px solid royalblue`).
