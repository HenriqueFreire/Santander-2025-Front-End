# Main, Header e Footer

As tags `<header>`, `<main>` e `<footer>` são as principais tags estruturais semânticas do HTML5. Visualmente não aplicam estilo próprio, mas dão significado claro às regiões da página.

## Exemplo prático

Veja o arquivo executável em [`6-main-header-e-footer.html`](./6-main-header-e-footer.html).

## Papel de cada tag

| Tag | Papel |
| --- | --- |
| `<header>` | Cabeçalho da página (ou de uma seção/artigo específico). |
| `<main>` | **Conteúdo principal e exclusivo** da página. |
| `<footer>` | Rodapé da página (ou de uma seção/artigo específico) — ex.: créditos, copyright e contato. |

## Regras importantes do `<main>` (MDN)

- Deve existir **apenas um `<main>`** por documento HTML.
- **Não** pode ser filho de `<article>`, `<aside>`, `<footer>`, `<header>` ou `<nav>` (pode ser filho de `<body>` ou `<div>`).
- Não deve conter conteúdos que se repetem em todas as páginas (como menu global, barra lateral fixa ou copyright do rodapé).
- Já `<header>` e `<footer>` **podem** aparecer tanto no nível da página quanto dentro de `<article>` ou `<section>`.

## Dica bônus: `<address>`

Dentro do `<footer>`, a tag `<address>` identifica semanticamente informações de endereço/contato (ex.: Rua das Flores, nº 123). Por padrão, o navegador exibe em itálico.
