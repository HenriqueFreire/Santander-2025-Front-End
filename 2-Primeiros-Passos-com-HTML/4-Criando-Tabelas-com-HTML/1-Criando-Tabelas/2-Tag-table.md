# Tag table

A tag `<table>` inicia e delimita uma tabela no HTML. Sozinha ela não exibe nada — precisa de tags filhas como `<tr>` (linha) e `<td>` (célula).

## Exemplo prático

Veja o arquivo executável em [`2-tag-table.html`](./2-tag-table.html).

```html
<table border="1" width="250" align="center" cellspacing="15" cellpadding="10" summary="Idades dos alunos da turma">
    <tr>
        <td>Nome</td>
        <td>Idade</td>
    </tr>
    <tr>
        <td>Diogo</td>
        <td>37</td>
    </tr>
</table>
```

## Atributos históricos apresentados na aula

| Atributo | Função |
| --- | --- |
| `border` | Define a espessura da borda da tabela (ex.: `1`). |
| `width` | Define a largura da tabela (ex.: `250`). |
| `align` | Alinha a tabela na tela (ex.: `center`). |
| `cellspacing` | Define o espaçamento **entre** as células. |
| `cellpadding` | Define o espaçamento **interno** entre a borda da célula e seu conteúdo. |
| `summary` | Descrição invisível da tabela voltada a **leitores de tela**. |

> **Nota HTML5:** atributos visuais como `border`, `align`, `cellspacing` e `cellpadding` (assim como `summary`) foram descontinuados em favor de **CSS** e `<caption>` / `aria-describedby`.
