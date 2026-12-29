# Embeds

A tag `<embed>` (e a semelhante `<object>`) nasceu para incorporar mídias ou plugins externos dentro de uma página HTML. Hoje, por questões de **semântica** e evolução do HTML5, ela é substituída por tags específicas (como `<video>` e `<audio>`).

## Contexto histórico

- **Anos 90 (`<frameset>`):** para evitar recarregar a página inteira em conexões lentas, dividia-se o site em quadros independentes (cabeçalho, menu, conteúdo, rodapé). Daí surgiram valores de `target` em links como `_parent` e `_top`.
- **Plugins externos:** com o avanço da web multimídia surgiram o **Flash Player** (descontinuado pelos navegadores) e os **Java Applets** (usados em bancos e sites governamentais).
- **`<embed>` e `<object>`:** permitiam "embedar" (incorporar) arquivos externos e plugins diretamente no documento HTML.

## Exemplo prático

Veja o arquivo executável em [`6-embeds.html`](./6-embeds.html).

```html
<!-- Abordagem legada (pouco semântica) -->
<embed src="trailer.mp4" width="400" height="250">

<!-- Abordagem moderna e semântica (HTML5) -->
<video controls width="400" height="250">
    <source src="trailer.mp4" type="video/mp4">
</video>
```

## Por que evitar `<embed>` hoje

- **Semântica fraca:** lendo apenas `<embed>`, navegadores, leitores de tela e robôs de busca não sabem se o conteúdo é um vídeo, um áudio, uma animação ou outro arquivo qualquer.
- **Alternativas modernas:** use `<video>`, `<audio>`, `<img>` ou `<iframe>` conforme o tipo de conteúdo.
