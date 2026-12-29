# Sombras (`box-shadow` e `text-shadow`)

Veja o exemplo prático em [`sombras.html`](./sombras.html).

## `box-shadow` (sombra em elementos)

Sintaxe: `offset-x offset-y blur-radius spread-radius color` (opcional `inset` para sombra interna).

```css
.card {
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}
```

- Também aceita **múltiplas sombras** separadas por vírgula.
- `filter: drop-shadow(...)` acompanha o contorno real de imagens PNG/SVG transparentes.

## `text-shadow` (sombra em textos)

Sintaxe: `offset-x offset-y blur-radius color` (não possui `spread-radius` nem `inset`).

```css
h1 {
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.25);
}
```
