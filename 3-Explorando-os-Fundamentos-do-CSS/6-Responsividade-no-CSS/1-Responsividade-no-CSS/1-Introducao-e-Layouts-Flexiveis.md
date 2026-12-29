# Introdução ao Design Responsivo e Layouts Flexíveis

## 1. O que é Design Responsivo
Design responsivo é a prática de construir interfaces que se adaptam de forma fluida a diferentes tamanhos de tela, orientações e dispositivos (celulares, tablets, notebooks e monitores grandes).

Principais pilares:
- **Layouts flexíveis** (unidades relativas, multicolunas, Flexbox e Grid).
- **Meta tag `viewport`** configurada corretamente.
- **Mídia e tipografia fluidas**.
- **Media Queries** aplicadas com estratégia **Mobile First**.

## 2. Layouts Flexíveis — Multicolunas
Permite dividir textos e blocos em múltiplas colunas automaticamente (estilo jornal/revista):

```css
.texto-colunas {
  column-count: 3;      /* número desejado de colunas */
  column-width: 240px;  /* largura mínima sugerida */
  column-gap: 24px;
  column-rule: 1px solid #cbd5e1;
}
```

## 3. Layouts Flexíveis — Flexbox
Com `flex-wrap: wrap` e `flex` proporcional, os itens quebram linha naturalmente sem *overflow*:

```css
.cards-flex {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.cards-flex > .card {
  flex: 1 1 240px; /* cresce, encolhe e tem base mínima de 240px */
}
```

## 4. Layouts Flexíveis — CSS Grid
Grades automáticas com `repeat()`, `auto-fit`/`auto-fill` e `minmax()` adaptam o número de colunas sem media queries:

```css
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
```

## 5. Meta tag `viewport`
Essencial no `<head>` do HTML para que dispositivos móveis não simulem uma tela de desktop reduzida:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- `width=device-width`: iguala a largura do layout à largura real do dispositivo em pixels CSS.
- `initial-scale=1.0`: define o nível inicial de zoom como `100%`.
