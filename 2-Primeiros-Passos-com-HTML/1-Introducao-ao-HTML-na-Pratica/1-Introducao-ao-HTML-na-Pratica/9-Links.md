# Links (`<a>` — Âncora)

Resumo da aula prática sobre **links em HTML**, seus principais atributos (`href`, `target`, `title`) e navegação interna entre páginas de um site.

## Tag `<a>` (*anchor*)

Cria uma ligação para outra página (interna ou externa):

```html
<ul>
  <li>
    <a href="https://dio.me" target="_blank" title="Clique aqui e confira">DIO</a>
  </li>
  <li>
    <a href="about.html">Sobre a empresa</a>
  </li>
</ul>
```

## Principais atributos

- **`href`:** endereço de destino (URL externa ou caminho relativo de outra página do site).
- **`target`:** define onde o link será aberto:
  - `_self` *(padrão)*: abre na **mesma aba**.
  - `_blank`: abre em uma **nova aba**.
  - `_parent` e `_top`: mantidos por retrocompatibilidade (antigos *frames*).
- **`title`:** texto exibido como *tooltip* (balão de dica) ao passar o mouse sobre o link.

## Boas práticas de navegação

- **Links internos** (entre páginas do mesmo site, como `index.html` ↔ `about.html`): abrir na **mesma aba** (`_self`) para manter o usuário navegando no site.
- **Links externos** (outros sites): abrir em **nova aba** (`_blank`) para que o usuário não perca sua página.
- No navegador, o usuário também pode usar `Ctrl + clique` (nova aba) ou `Shift + clique` (nova janela).
