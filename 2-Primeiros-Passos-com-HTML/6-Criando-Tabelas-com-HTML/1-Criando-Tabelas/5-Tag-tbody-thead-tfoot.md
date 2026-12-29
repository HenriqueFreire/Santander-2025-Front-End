# Tag tbody, thead e tfoot

Essas tags agrupam semanticamente as seções de uma tabela em **cabeçalho**, **corpo** e **rodapé**.

## Exemplo prático

Veja o arquivo executável em [`5-tag-tbody-thead-tfoot.html`](./5-tag-tbody-thead-tfoot.html).

## As seções da tabela

| Tag | Função |
| --- | --- |
| `<thead>` | Agrupa as linhas de **cabeçalho** da tabela (geralmente com `<th>`). |
| `<tbody>` | Agrupa as linhas de **dados** (corpo principal). |
| `<tfoot>` | Agrupa as linhas de **rodapé** (ex.: totais ou resumos). |
| `<caption>` | Exibe um **título visível** para a tabela (também lido por leitores de tela). |

## Vantagens

- **Ordem independente no código:** mesmo que `<tfoot>` ou `<thead>` sejam escritos em outra posição dentro da `<table>`, o navegador renderiza sempre na ordem correta (*cabeçalho → corpo → rodapé*).
- **Organização e programação:** facilita recolher blocos no editor, estilizar cada seção separadamente no CSS e preencher apenas o `<tbody>` via laço/JavaScript.
- **`<caption>` vs `summary`:** `<caption>` é visível na tela (título da tabela); `summary` (legado) era invisível e voltado apenas ao resumo lido por leitores de tela.
