# Tag video

> *Nota: este vídeo não possui legendas automáticas nem manuais disponíveis no YouTube; o resumo abaixo reúne a referência padrão da tag `<video>` no HTML5.*

A tag `<video>` incorpora vídeos diretamente na página HTML com player nativo do navegador, substituindo soluções legadas como `<embed>`.

## Exemplo prático

Veja o arquivo executável em [`5-tag-video.html`](./5-tag-video.html).

## Estrutura básica

```html
<video controls width="640">
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
    Seu navegador não tem suporte para a tag video.
</video>
```

- Múltiplas tags `<source>` permitem oferecer formatos alternativos (ex.: `mp4`, `webm`); o navegador usa o primeiro que suportar.
- O texto interno funciona como *fallback* para navegadores antigos.

## Principais atributos

| Atributo | Função |
| --- | --- |
| `controls` | Exibe controles nativos (play/pause, progresso, volume, tela cheia). |
| `width` / `height` | Dimensões do player (definir apenas uma mantém a proporção). |
| `autoplay` | Inicia a reprodução automaticamente (em geral exige `muted` nos navegadores modernos). |
| `muted` | Inicia o vídeo sem áudio. |
| `loop` | Reinicia o vídeo automaticamente ao terminar. |
| `poster` | Imagem exibida antes de o usuário clicar em *play*. |
