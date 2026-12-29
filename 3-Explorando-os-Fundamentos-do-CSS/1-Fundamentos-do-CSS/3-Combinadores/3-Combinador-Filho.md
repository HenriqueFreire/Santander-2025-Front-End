# Combinador Filho

Representado pelo sinal **`>`** (`A > B`), seleciona apenas os elementos `B` que são **filhos diretos (imediatos)** de `A` — ignorando netos ou níveis mais profundos.

```css
/* Apenas <p> filhos diretos de <div> */
div > p {
    color: red;
}

.fundo-azul > p {
    background: lightblue;
}
```

- No exemplo `<div><p>1</p><span><p>2</p></span></div>`, `div > p` seleciona apenas o parágrafo `1` (o parágrafo `2` é neto de `div`).
- Veja o exemplo prático em [`5-combinadores.html`](./5-combinadores.html).
