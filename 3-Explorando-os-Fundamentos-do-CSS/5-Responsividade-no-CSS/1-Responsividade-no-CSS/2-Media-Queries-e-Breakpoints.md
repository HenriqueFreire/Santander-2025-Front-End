# Media Queries e Breakpoints

## 1. O que são Media Queries e sua Estrutura
Media Queries permitem aplicar regras CSS condicionalmente com base nas características do dispositivo ou da *viewport*.

```css
@media media-type and (media-feature) {
  /* estilos aplicados quando a condição for verdadeira */
}
```

Exemplo:
```css
@media screen and (min-width: 768px) {
  .container {
    padding: 32px;
  }
}
```

## 2. Media Types
- **`all`**: todos os dispositivos (padrão quando omitido).
- **`screen`**: telas (computadores, tablets, celulares).
- **`print`**: visualização de impressão.

## 3. Media Features (recursos de mídia)
Exemplos mais comuns:
- **`width` / `min-width` / `max-width`**: largura da viewport.
- **`height` / `min-height` / `max-height`**: altura da viewport.
- **`orientation`**: `portrait` (retrato) ou `landscape` (paisagem).
- **`prefers-color-scheme`**: `light` ou `dark`.
- **`prefers-reduced-motion`**: respeito à preferência por menos animações.
- **`hover` / `pointer`**: detecta se o dispositivo tem cursor preciso.

## 4. Operadores
- **`and`**: todas as condições precisam ser verdadeiras.
- **`,` (vírgula)**: funciona como **OU** (basta uma condição ser verdadeira).
- **`not`**: nega a expressão inteira.
- **`only`**: evita que navegadores muito antigos apliquem estilos incompatíveis.

```css
@media screen and (min-width: 600px) and (max-width: 1024px) {
  /* tablets */
}

@media (orientation: landscape), (min-width: 900px) {
  /* paisagem OU telas a partir de 900px */
}
```

## 5. Maneiras de Usar Media Queries
1. Dentro da própria folha CSS com `@media { ... }` (mais comum).
2. No `<link>` do HTML:
   ```html
   <link rel="stylesheet" href="print.css" media="print">
   ```
3. Com `@import` (menos recomendado por desempenho).

## 6. Breakpoints
Breakpoints são os pontos de largura onde o layout muda. Valores de referência comuns (ajuste sempre conforme o **conteúdo**, não apenas modelos de aparelho):

| Faixa | Referência comum |
| :--- | :--- |
| `< 600px` | Smartphones (base Mobile First) |
| `>= 600px` | Tablets pequenos / smartphones em paisagem |
| `>= 768px` | Tablets |
| `>= 1024px` | Notebooks / desktops pequenos |
| `>= 1280px` | Desktops maiores |

## 7. Devemos sempre usar Media Queries?
Não. Antes de criar um breakpoint, avalie se recursos intrínsecos do CSS resolvem de forma mais simples e resiliente:
- `flex-wrap: wrap` + `flex: 1 1 ...`
- `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`
- `max-width` + `width: 100%`
- `clamp()` para espaçamentos e fontes fluidas.
