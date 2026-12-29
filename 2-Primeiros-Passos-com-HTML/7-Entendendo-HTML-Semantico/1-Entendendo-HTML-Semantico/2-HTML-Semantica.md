# HTML — Semântica

**Semântica** é a disciplina da linguística que estuda o significado das palavras e expressões. No HTML, escrever código semântico significa usar tags cujo nome **faz sentido** e descreve o papel daquele conteúdo.

## `<div>` com classes vs Tags Semânticas (HTML5)

```html
<!-- Antes (sem padrão semântico) -->
<div class="header">...</div>
<div class="main">...</div>
<div class="footer">...</div>

<!-- HTML5 semântico -->
<header>...</header>
<main>...</main>
<footer>...</footer>
```

- Nomes de classes CSS são livres (cada dev pode escrever `cabecalho`, `topo`, `xyz`), quebrando qualquer padronização.
- Com tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), a estrutura fica clara **tanto para humanos quanto para máquinas**.

## Por que o HTML semântico importa

- **Robôs e indexadores (*web scraping* / SEO):** conseguem identificar corretamente o cabeçalho, conteúdo principal, navegação e rodapé.
- **Acessibilidade:** leitores de tela utilizam essas tags para navegar entre regiões da página e anunciar o contexto ao usuário com deficiência visual.
- **Mudança de foco no HTML5:** o HTML deixa de focar em formatação visual (papel do CSS) e passa a focar em **estruturação e significado**.
