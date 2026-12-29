# Estilizando Tabelas

O estilo padrão de tabelas no navegador é simples; com **CSS** é possível deixá-las mais legíveis e organizadas — e no HTML ainda podemos **mesclar células**.

## Exemplo prático

Veja o arquivo executável em [`6-estilizando-tabelas.html`](./6-estilizando-tabelas.html).

## Técnicas de CSS apresentadas

- **Borda:** `border: 1px solid #999;` (também existem estilos como `dashed` e `dotted`).
- **Remoção de espaçamento padrão:** `border-collapse: collapse;` (ou `cellspacing="0"` no HTML legado).
- **Cabeçalho e rodapé distintos:** `table thead th` (ex.: fundo escuro e texto branco) e `table tfoot td` (ex.: fundo cinza claro).
- **Efeito zebrado:** `table tbody tr:nth-child(even) td` (linhas pares) — `odd` seleciona as ímpares.
- **Destaque ao passar o mouse:** `table tbody tr:hover td` + `cursor: pointer;`.
- **Sombra:** `box-shadow` (há geradores online como *box-shadow generator*).

## Mesclagem de células no HTML

| Atributo | Efeito |
| --- | --- |
| `colspan="N"` | Mescla a célula na **horizontal** (ocupa `N` colunas). |
| `rowspan="N"` | Mescla a célula na **vertical** (ocupa `N` linhas). |

```html
<thead>
    <tr>
        <th colspan="2">Minha tabela</th>
    </tr>
    <tr>
        <th>Nome</th>
        <th>Idade</th>
    </tr>
</thead>
```
