# Figure, Figcaption e Picture

Três tags semânticas voltadas à exibição contextualizada e responsiva de **imagens** (e mídias ilustradas).

## Exemplo prático

Veja o arquivo executável em [`9-figure-figcaption-picture.html`](./9-figure-figcaption-picture.html).

## `<figure>` e `<figcaption>`

- **`<figure>`**: contêiner semântico (`display: block`, com margens padrão) que agrupa uma mídia (imagem, diagrama, gráfico, vídeo ou citação) que tem significado próprio no conteúdo.
- **`<figcaption>`**: legenda associada diretamente ao conteúdo dentro de `<figure>`.

```html
<figure>
    <img src="grafico.png" alt="Gráfico de crescimento anual" width="300">
    <figcaption>Figura 1 — Evolução anual de usuários.</figcaption>
</figure>
```

Diferente de uma `<div>` com `<p>`, `<figure>` + `<figcaption>` deixam explícito para buscadores e **leitores de tela** que a legenda pertence àquela imagem.

## `<picture>` (imagens responsivas)

Permite definir **múltiplas fontes (`<source>`)** para a mesma imagem usando `srcset` e `media`, fazendo o navegador carregar a versão ideal conforme a largura da tela:

```html
<picture>
    <source srcset="banner-desktop.jpg" media="(min-width: 600px)">
    <img src="banner-mobile.jpg" alt="Descrição da imagem">
</picture>
```

- Se a tela tiver **600px ou mais**, carrega `banner-desktop.jpg`.
- Caso contrário (ou como fallback), carrega o `<img>` padrão (`banner-mobile.jpg`).
