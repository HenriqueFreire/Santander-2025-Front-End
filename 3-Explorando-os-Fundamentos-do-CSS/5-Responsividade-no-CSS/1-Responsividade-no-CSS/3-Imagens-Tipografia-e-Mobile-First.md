# Imagens Responsivas, Tipografia Fluida e Mobile First

## 1. Imagens Responsivas
Para evitar que imagens estourem o container ou fiquem distorcidas:

```css
img,
video {
  max-width: 100%;
  height: auto;
  display: block;
}
```

### Recorte proporcional com `object-fit`
```css
.thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

### HTML responsivo com `<picture>` e `srcset`
Permite entregar arquivos de resolução ou proporção diferentes conforme a tela:
```html
<picture>
  <source media="(min-width: 1024px)" srcset="banner-desktop.webp">
  <source media="(min-width: 600px)" srcset="banner-tablet.webp">
  <img src="banner-mobile.webp" alt="Descrição da imagem">
</picture>
```

## 2. Tipografias Responsivas
Evite depender só de `px` fixos. Use unidades relativas (`rem`, `vw`) e principalmente **`clamp(mínimo, ideal, máximo)`**:

```css
h1 {
  font-size: clamp(1.75rem, 4vw, 3rem);
}

p {
  font-size: clamp(0.95rem, 1.5vw, 1.125rem);
  line-height: 1.6;
}
```

Assim, o texto escala suavemente entre telas pequenas e grandes sem precisar de múltiplos breakpoints.

## 3. Estratégia Mobile First
No **Mobile First**, o CSS base é escrito primeiro para **telas menores** (layout mais simples, em coluna única). Depois, adicionam-se melhorias progressivas com `@media (min-width: ...)`:

```css
/* Base: mobile */
.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Tablet */
@media (min-width: 768px) {
  .layout {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .layout {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

Vantagens:
- CSS mais enxuto e fácil de manter.
- Melhor experiência e desempenho em dispositivos móveis.
- Evolução natural da complexidade do layout (*progressive enhancement*).
