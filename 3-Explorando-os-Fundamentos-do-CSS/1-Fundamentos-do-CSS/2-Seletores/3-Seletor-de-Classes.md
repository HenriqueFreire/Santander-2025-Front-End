# Seletor de Classes

O atributo `class` identifica um **grupo de elementos** que compartilham estilos. Diferente do `id`, uma classe **pode se repetir** em quantos elementos for necessário.

No CSS, o seletor de classe começa com ponto (`.`):

```css
.seletores-mais-comuns {
    color: red;
}

.texto-maiusculo {
    text-transform: uppercase;
}
```

## Múltiplas classes no mesmo elemento

Separe os nomes por espaço dentro de `class="..."`:

```html
<li class="seletores-mais-comuns texto-maiusculo">Seletor por tipo</li>
```

- Veja o exemplo prático em [`6-seletores.html`](./6-seletores.html).
