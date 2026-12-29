# Posicionamento, Áreas e Shorthands no Grid

## 1. Alocando Itens em Posições Específicas
Os itens podem ser posicionados usando os números (ou nomes) das **grid lines**:

```css
.item-destaque {
  grid-column-start: 1;
  grid-column-end: 3;
  grid-row-start: 1;
  grid-row-end: 2;
}
```

### Atalhos por item
```css
.item-destaque {
  grid-column: 1 / 3;       /* início / fim */
  grid-row: 1 / span 2;     /* começa na linha 1 e ocupa 2 linhas */
}

/* Atalho geral: row-start / column-start / row-end / column-end */
.item-atalho {
  grid-area: 1 / 1 / 3 / 3;
}
```

> Dica: use `-1` para estender um item até a última linha explícita do grid (`grid-column: 1 / -1;`).

## 2. Áreas do Grid (`grid-template-areas` e `grid-area`)
Permite desenhar o layout de forma visual e semântica:

```css
.layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-rows: 70px 1fr 60px;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
}

header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }
```

- Use `.` (ponto) para deixar uma célula vazia.
- Toda área nomeada precisa formar um **retângulo** contínuo.

## 3. Shorthand `grid-template`
Combina `grid-template-rows`, `grid-template-columns` e `grid-template-areas` em uma única declaração:

```css
/* Formato: rows / columns */
.container {
  grid-template: 80px 1fr / 220px 1fr;
}

/* Com áreas nomeadas */
.layout {
  grid-template:
    "header  header" 70px
    "sidebar main"   1fr
    "footer  footer" 60px
    / 220px 1fr;
}
```

## 4. Espaçamentos com `gap`
Define o espaço entre linhas e colunas (sem afetar as bordas externas do container):

```css
.container {
  row-gap: 16px;
  column-gap: 24px;
  /* ou shorthand: gap: <row-gap> <column-gap>; */
  gap: 16px 24px;
}
```

## 5. Shorthand `grid`
O shorthand `grid` permite definir propriedades explícitas (`grid-template-*`) **ou** implícitas (`grid-auto-*`) em uma só linha:

```css
/* Equivale a grid-template */
.a {
  grid: 100px 200px / 1fr 2fr;
}

/* Define linhas explícitas e colunas implícitas */
.b {
  grid: auto-flow 120px / repeat(3, 1fr);
}
```

> Em projetos reais, `grid-template-*` separado costuma ser mais legível para equipes que o shorthand `grid` completo.
