# Tag td e th

Dentro de cada `<tr>`, as células da tabela são definidas com `<td>` ou `<th>`:

| Tag | Significado | Função |
| --- | --- | --- |
| `<td>` | *table data* | Célula comum de dados. |
| `<th>` | *table header* | Célula de **cabeçalho** (por padrão em negrito e centralizada). |

## Exemplo prático

Veja o arquivo executável em [`4-tag-td-e-th.html`](./4-tag-td-e-th.html).

## Acessibilidade com `<th>`, `title`, `lang` e `summary`

- **Leitores de tela (ex.: NVDA):** com `<th>`, o leitor associa o rótulo da coluna a cada valor (ex.: *"Nome: Diogo, Idade: 37"* em vez de apenas *"coluna 1, coluna 2"*).
- **Cabeçalhos curtos + `title`:** prefira nomes curtos no cabeçalho e coloque a descrição completa no atributo `title` (ex.: `<th title="Nome completo">Nome</th>`).
- **`lang="pt-br"` no `<html>`:** define o idioma para que o leitor de tela use a pronúncia correta (em vez de ler o conteúdo em inglês).
- **`summary` (legado) / `<caption>` (HTML5):** ajuda a descrever o propósito geral da tabela para tecnologias assistivas.
