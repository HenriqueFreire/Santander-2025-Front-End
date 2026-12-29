# Alinhamento no CSS Grid

O alinhamento no Grid atua em três níveis: **conteúdo dos itens**, **faixas da grade (grid inteiro)** e **item individual**.

- **`justify-*`**: eixo **horizontal** (inline / linha).
- **`align-*`**: eixo **vertical** (block / coluna).
- **`place-*`**: shorthand na ordem `<align> <justify>`.

## 1. Alinhando os Itens Dentro das Células (`justify-items`, `align-items`, `place-items`)
Aplicadas no **container**, controlam como cada item se alinha dentro da própria célula:

```css
.container {
  justify-items: center; /* start | end | center | stretch */
  align-items: center;   /* start | end | center | stretch */

  /* Shorthand: align-items / justify-items */
  place-items: center center; /* ou apenas: place-items: center; */
}
```

## 2. Alinhando o Conteúdo do Grid (`justify-content`, `align-content`, `place-content`)
Aplicadas no **container** quando a soma das tracks é menor que o tamanho do container:

```css
.container {
  justify-content: space-between; /* start | end | center | stretch | space-around | space-between | space-evenly */
  align-content: center;          /* start | end | center | stretch | space-around | space-between | space-evenly */

  /* Shorthand: align-content / justify-content */
  place-content: center space-between;
}
```

## 3. Alinhando Itens Específicos (`justify-self`, `align-self`, `place-self`)
Aplicadas diretamente no **grid item**, sobrescrevem o alinhamento definido pelo container:

```css
.item-especial {
  justify-self: end;   /* start | end | center | stretch */
  align-self: start;   /* start | end | center | stretch */

  /* Shorthand: align-self / justify-self */
  place-self: start end;
}
```

## Resumo Rápido

| Nível | Horizontal | Vertical | Shorthand | Onde aplicar |
| :--- | :--- | :--- | :--- | :--- |
| Itens nas células | `justify-items` | `align-items` | `place-items` | Container |
| Grade no container | `justify-content` | `align-content` | `place-content` | Container |
| Item individual | `justify-self` | `align-self` | `place-self` | Item |
