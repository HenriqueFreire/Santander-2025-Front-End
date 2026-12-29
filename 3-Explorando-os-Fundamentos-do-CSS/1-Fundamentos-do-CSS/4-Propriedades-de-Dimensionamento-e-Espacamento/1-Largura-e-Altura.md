# Largura e Altura

As propriedades `width` (**largura**) e `height` (**altura**) controlam o dimensionamento de elementos no CSS (ex.: `200px`, `50%`, `10cm`).

## Palavras-chave reservadas do CSS

| Valor | Comportamento |
| --- | --- |
| `auto` | Padrão: em elementos `block` (como `<div>`), `width` ocupa toda a largura disponível; em `inline-block`/botões, acompanha o conteúdo. |
| `initial` | Restaura o valor inicial padrão da propriedade. |
| `inherit` | **Herda** o valor definido no elemento **pai**. |

```css
#div-01 {
    width: 200px;
    height: 300px;
    background: lightblue;
}

#div-02 {
    height: inherit; /* herda 300px do pai */
    background: lightgreen;
}
```

- Veja o exemplo prático em [`6-dimensionamento-e-espacamento.html`](./6-dimensionamento-e-espacamento.html).
