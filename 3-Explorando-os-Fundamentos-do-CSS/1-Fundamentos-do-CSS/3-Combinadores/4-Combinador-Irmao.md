# Combinador Irmão

Seleciona elementos que estão no **mesmo nível hierárquico** (*irmãos*) e vêm **depois** do seletor à esquerda:

| Combinador | Símbolo | O que seleciona |
| --- | --- | --- |
| **Irmão adjacente** | `A + B` | Apenas o **primeiro** irmão `B` imediatamente após `A`. |
| **Irmão em geral** | `A ~ B` | **Todos** os irmãos `B` que aparecem após `A`. |

```css
/* Apenas o primeiro <p> logo após uma <div> */
div + p {
    color: tomato;
}

/* Todos os <p> irmãos que vêm após uma <div> */
div ~ p {
    background: #f1f8e9;
}
```

- Combinadores podem ser encadeados (ex.: `.fundo-verde span + p`).
- Veja o exemplo prático em [`5-combinadores.html`](./5-combinadores.html).
