# Textos (Tipografia em HTML)

Resumo da aula prática com **Diogo Mainardi** sobre as principais tags de texto, títulos, citações e formatação em HTML.

## Títulos e parágrafos

- **`<h1>` até `<h6>`:** cabeçalhos/títulos em ordem de hierarquia (`<h1>` maior/principal até `<h6>` menor).
- **`<p>`:** parágrafo (corpo do texto).
- O navegador já aplica margens e tamanhos padrão para cada tag (visíveis no *DevTools*, em laranja como *margin*), que podem ser alterados depois via CSS.

## Citação e destaques

| Tag | Função |
|---|---|
| `<blockquote>...</blockquote>` | Citação em bloco (o navegador destaca com recuo/margem lateral). |
| `<strong>...</strong>` | Texto em **negrito** (ênfase forte). |
| `<i>...</i>` | Texto em *itálico*. |
| `<u>...</u>` | Texto sublinhado (*underline*). |
| `<mark>...</mark>` | Texto destacado como marca-texto (fundo amarelo por padrão). |
| `<sup>...</sup>` | Texto sobrescrito (ex.: `2<sup>2</sup>`, marca registrada `®`, nota `*`). |
| `<sub>...</sub>` | Texto subscrito (ex.: `H<sub>2</sub>O`). |

## Exemplo combinado

```html
<h1>DIO.me</h1>
<h2>Implemente seu futuro global</h2>
<p>Domine as <strong><u>tecnologias</u></strong><sup>*</sup> usadas pelas empresas mais <mark>inovadoras</mark>.</p>
<blockquote><i>"Aprendizado contínuo transforma carreiras."</i></blockquote>
```

> **Dica:** consulte a referência de tags HTML no **W3Schools** sempre que precisar lembrar uma tag ou verificar detalhes de uso.
