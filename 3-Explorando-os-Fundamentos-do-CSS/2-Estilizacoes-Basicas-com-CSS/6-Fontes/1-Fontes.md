# Fontes em CSS

## Fontes personalizadas

- **Onde encontrar:** Google Fonts, Adobe Fonts, DaFont, etc.
- **Carregando localmente com `@font-face`:**
  ```css
  @font-face {
      font-family: "MinhaFonte";
      src: url("../fonts/MinhaFonte.woff2") format("woff2");
      font-weight: 400;
  }
  ```
- **Carregando externamente com `@import url(...)`** (no CSS) ou `<link>` (no HTML — preferível por desempenho).

## Principais propriedades

| Propriedade | Função e valores comuns |
| --- | --- |
| `font-family` | Família + lista de *fallback* (ex.: `"Roboto", Arial, sans-serif`). |
| `font-size` | Tamanho (`16px`, `1.2rem`, `small`, `large`, etc.). |
| `font-style` | `normal`, `italic`, `oblique`. |
| `font-weight` | Espessura (`100` a `900`, `normal`, `bold`, `lighter`, `bolder`). |
| `font-variant` | `normal`, `small-caps` (versalete). |
| `font-stretch` | Largura dos glifos (`condensed`, `normal`, `expanded`, etc. — depende da fonte). |
| `line-height` | Altura da linha / entrelinha (ex.: `1.5`, `24px`, `150%`). |

## Shorthand `font`

Exige no mínimo `font-size` e `font-family`:

```css
p {
    font: italic bold 16px/1.6 Arial, sans-serif;
}
```
