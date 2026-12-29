# Aside, Section e Nav

Mais três tags estruturais semânticas do HTML5 — cada uma com um propósito bem definido para navegadores, buscadores e leitores de tela.

## Exemplo prático

Veja o arquivo executável em [`7-aside-section-nav.html`](./7-aside-section-nav.html).

## Papel de cada tag

| Tag | Papel semântico |
| --- | --- |
| `<section>` | Seção temática genérica dentro do documento (geralmente com um título), quando não há tag mais específica. Não deve substituir `<div>` usada apenas para estilização CSS. |
| `<aside>` | Conteúdo **tangencialmente relacionado** ao conteúdo principal — ex.: barra lateral, anúncios, glossário, biografia do autor ou links relacionados. |
| `<nav>` | Bloco de **links de navegação** (tipicamente `<ul>` + `<li>` + `<a>`). Na árvore de acessibilidade aparece como *navigation*. |

## Regras e dicas da aula

- **Regra de ouro da `<section>`:** use quando a seção fizer parte logicamente da estrutura do documento; se for apenas um contêiner visual para CSS, use `<div>`.
- **Múltiplos `<nav>`:** é possível ter mais de um `<nav>` na página (ex.: navegação principal dentro de `<header>` e links secundários dentro de `<footer>`).
- **Dica bônus — link de telefone:** `href="tel:+5511900000000"` abre diretamente o discador em dispositivos móveis.
