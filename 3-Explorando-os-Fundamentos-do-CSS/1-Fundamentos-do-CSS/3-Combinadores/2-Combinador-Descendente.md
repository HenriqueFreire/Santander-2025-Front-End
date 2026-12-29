# Combinador Descendente

Representado por um **espaço** entre dois seletores (`A B`), seleciona todo elemento `B` que seja **descendente** (filho, neto, bisneto...) de `A`.

```css
/* Todo <li> dentro de outro <li> */
li li {
    color: green;
}

/* Todo <li> dentro de #lista-01 */
#lista-01 li {
    background: lightblue;
}

/* Múltiplos níveis */
.fundo-verde #sublista-01 li {
    color: black;
}
```

- Lê-se da esquerda para a direita (do elemento ancestral para o descendente).
- Veja o exemplo prático em [`5-combinadores.html`](./5-combinadores.html).
