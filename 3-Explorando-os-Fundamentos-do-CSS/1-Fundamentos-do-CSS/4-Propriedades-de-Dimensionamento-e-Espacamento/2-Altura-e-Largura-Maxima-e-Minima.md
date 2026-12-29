# Altura e Largura Máxima e Mínima

Permitem limitar o crescimento ou encolhimento de um elemento — essenciais para **responsividade**.

| Propriedade | Efeito |
| --- | --- |
| `min-width` | Garante uma **largura mínima**, mesmo que o conteúdo seja pequeno. |
| `max-width` | Impede que a largura ultrapasse o limite (quebrando texto em novas linhas). |
| `min-height` | Garante uma **altura mínima**. |
| `max-height` | Limita a **altura máxima** da caixa (o conteúdo pode transbordar se não houver `overflow`). |

```css
button {
    min-width: 200px;
    max-width: 500px;
    min-height: 100px;
    max-height: 300px;
}
```

- Veja o exemplo prático em [`6-dimensionamento-e-espacamento.html`](./6-dimensionamento-e-espacamento.html).
