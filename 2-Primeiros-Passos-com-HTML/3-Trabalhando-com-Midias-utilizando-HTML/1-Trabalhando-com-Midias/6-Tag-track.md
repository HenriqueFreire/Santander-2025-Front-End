# Tag track

> *Nota: este vídeo não possui legendas automáticas nem manuais disponíveis no YouTube; o resumo abaixo reúne a referência padrão da tag `<track>` no HTML5.*

A tag `<track>` é filha de `<video>` ou `<audio>` e adiciona **faixas de texto sincronizadas** ao player nativo — como legendas, descrições para acessibilidade ou capítulos.

## Exemplo prático

Veja o arquivo executável em [`6-tag-track.html`](./6-tag-track.html).

## Estrutura básica

```html
<video controls width="640">
    <source src="video.mp4" type="video/mp4">
    <track
        src="legenda-pt.vtt"
        kind="captions"
        srclang="pt-br"
        label="Português"
        default
    >
</video>
```

## Principais atributos

| Atributo | Função |
| --- | --- |
| `src` | Caminho ou URL do arquivo de texto no formato **WebVTT** (`.vtt`). |
| `kind` | Tipo da faixa: `subtitles` (tradução/legenda), `captions` (transcrição incluindo sons para acessibilidade), `descriptions`, `chapters` ou `metadata`. |
| `srclang` | Código do idioma da faixa (ex.: `pt-br`, `en`). |
| `label` | Nome exibido ao usuário no menu de legendas do player. |
| `default` | Marca a faixa como ativa por padrão caso o usuário não escolha outra. |
