# Tag tr

A tag `<tr>` (*table row*) representa uma **linha** da tabela e agrupa todas as células (`<td>` ou `<th>`) daquela linha.

## Exemplo prático

Veja o arquivo executável em [`3-tag-tr.html`](./3-tag-tr.html).

## Estilização e manipulação por linha

Com **CSS**, podemos estilizar linhas inteiras usando `tr`:

```css
/* Efeito zebrado nas linhas pares */
table tr:nth-child(even) {
    background-color: burlywood;
}

/* Destaque ao passar o mouse sobre a linha */
table tr:hover td {
    background-color: darkgrey;
}
```

## Identificando linhas para JavaScript

Ao preencher tabelas dinamicamente (por laços, APIs ou banco de dados), é comum atribuir um `id` único a cada `<tr>` (ex.: `id="1"`, `id="2"`), facilitando localizar, editar ou remover uma linha específica via JavaScript.
