# Listas Ordenadas e Não Ordenadas

Resumo da aula prática sobre **listas em HTML** (`<ol>`, `<ul>` e `<li>`) e aninhamento de listas (relação pai/filho).

## Tipos principais de lista

### Lista ordenada (`<ol>`)
Numera automaticamente os itens (`1, 2, 3...`):
```html
<ol>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3
    <ol>
      <li>Subitem 3.1</li>
      <li>Subitem 3.2</li>
    </ol>
  </li>
</ol>
```

### Lista não ordenada (`<ul>`)
Exibe marcadores (bolinhas por padrão), sem ordem numérica:
```html
<ul>
  <li>Item A</li>
  <li>Item B</li>
  <li>Item C</li>
</ul>
```

## Pontos importantes

- **Tag pai e tag filha:** `<ol>` e `<ul>` são tags **pai** e devem conter itens **`<li>`** (*list item*) como tags **filhas**.
- **Aninhamento:** é possível colocar uma lista dentro de um `<li>` para criar subníveis.
- **Usos comuns:** sumários, listas de tópicos e **menus de navegação** (que podem ser alinhados horizontalmente com CSS).
