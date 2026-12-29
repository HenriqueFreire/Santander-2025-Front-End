# Box Sizing

A propriedade `box-sizing` define como o navegador calcula a **largura e altura totais** de um elemento quando há `padding` e `border`.

| Valor | Fórmula da largura total | Resultado (ex.: `width: 200px`, `padding: 20px`) |
| --- | --- | --- |
| `content-box` *(padrão)* | `width + padding + border` | `200 + 20 + 20 = 240px` (a caixa cresce) |
| `border-box` | `width` inclui `padding` e `border` | `200px` total (o conteúdo interno reduz para `160px`) |

```css
* {
    box-sizing: border-box;
}
```

- Veja o comparativo visual lado a lado em [`6-dimensionamento-e-espacamento.html`](./6-dimensionamento-e-espacamento.html).
