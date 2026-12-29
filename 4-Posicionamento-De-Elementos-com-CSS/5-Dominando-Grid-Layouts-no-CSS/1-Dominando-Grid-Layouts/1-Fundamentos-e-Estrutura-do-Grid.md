# Fundamentos e Estrutura do CSS Grid

## 1. O que é o CSS Grid Layout
O **CSS Grid** é um sistema de layout **bidimensional**: permite controlar **linhas e colunas ao mesmo tempo**, diferente do Flexbox (unidimensional, focado em um eixo por vez).

- **Flexbox:** ideal para componentes e alinhamentos em uma única direção (barra de navegação, lista de cards em linha/coluna).
- **Grid:** ideal para a estrutura geral da página (cabeçalho, menu lateral, conteúdo principal, rodapé) e grades complexas de cards.
- Os dois trabalham muito bem juntos: Grid para a macroestrutura, Flexbox para os componentes internos.

## 2. Nomenclaturas do Grid
- **Grid Container:** elemento pai com `display: grid` ou `display: inline-grid`.
- **Grid Item:** filhos diretos do container.
- **Grid Line:** linhas horizontais e verticais que dividem a grade (numeradas a partir de `1`, ou `-1` de trás para frente).
- **Grid Track:** espaço entre duas linhas adjacentes (uma coluna ou uma linha inteira).
- **Grid Cell:** interseção entre uma linha e uma coluna (a menor unidade do grid).
- **Grid Area:** retângulo formado por uma ou mais células contíguas.
- **Gap (Gutter):** espaçamento entre tracks (`row-gap`, `column-gap`, `gap`).

## 3. Iniciando com o CSS Grid
```css
.container {
  display: grid; /* ou inline-grid */
}
```

## 4. Adicionando Colunas e Linhas (`grid-template-columns` e `grid-template-rows`)
Define a quantidade e o tamanho das tracks explícitas:

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  grid-template-rows: 80px auto 60px;
}
```

### Unidade `fr` e funções úteis
- **`fr` (fração):** distribui o espaço livre disponível proporcionalmente.
- **`repeat(n, tamanho)`:** evita repetição de valores. Ex.: `repeat(3, 1fr)`.
- **`auto-fit` / `auto-fill`:** criam colunas responsivas automaticamente dentro de `repeat()`.
  ```css
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  ```

## 5. Grid Explícito e Implícito
- **Grid explícito:** tracks definidas manualmente com `grid-template-columns`, `grid-template-rows` ou `grid-template-areas`.
- **Grid implícito:** tracks criadas automaticamente pelo navegador quando existem mais itens do que células explícitas.

Controle das tracks implícitas:
```css
.container {
  grid-auto-rows: 120px;      /* altura das linhas criadas automaticamente */
  grid-auto-columns: 150px;   /* largura das colunas criadas automaticamente */
  grid-auto-flow: row;        /* row | column | row dense | column dense */
}
```

## 6. Tamanho Mínimo e Máximo das Faixas (`minmax`)
A função `minmax(min, max)` garante que uma faixa nunca fique menor que `min` nem maior que `max`:

```css
.container {
  display: grid;
  grid-template-columns: minmax(180px, 260px) 1fr;
  grid-template-rows: minmax(80px, auto);
}
```

Combinada com `repeat(auto-fit, minmax(...))`, permite grades fluidas sem precisar de várias *media queries*.
