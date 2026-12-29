# Mudanças do HTML 5

O **HTML5** (padronizado pelo consórcio **W3C**) trouxe uma grande mudança de foco em relação ao HTML 4: o HTML deixou de se preocupar com **formatação visual** (que passou totalmente para o **CSS**) e passou a focar em **estruturação e semântica**.

## Principais novidades e mudanças

- **`<!DOCTYPE html>` simplificado:** substituiu declarações longas e complexas do HTML 4.
- **Novos elementos semânticos:** `<main>`, `<header>`, `<footer>`, `<nav>`, `<section>`, `<aside>`, `<article>`, `<video>`, `<audio>`, entre outros.
- **Elementos e atributos obsoletos (*deprecated*):** tags como `<font>` e atributos visuais como `bgcolor` no `<body>` continuam funcionando por **retrocompatibilidade**, mas devem ser evitados (o VS Code já os destaca em vermelho) em favor de CSS.
- **Regra do `<main>`:** representa o **conteúdo principal** da página e deve existir apenas **um** `<main>` visível/ativo por documento HTML.

## Separação de responsabilidades

- **HTML:** esqueleto / estrutura / significado.
- **CSS:** aparência / formatação / layout.
- **JavaScript:** interatividade / comportamento.

## Referência oficial

- Documentação da W3C: *HTML5 Differences from HTML4* (site oficial do W3C).
