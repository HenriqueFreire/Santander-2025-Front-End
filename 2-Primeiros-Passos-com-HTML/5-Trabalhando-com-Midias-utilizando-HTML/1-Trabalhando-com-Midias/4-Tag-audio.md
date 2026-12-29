# Tag audio

A tag `<audio>` é a evolução semântica do `<embed>` voltada exclusivamente para **áudio**, com player nativo do navegador (sem necessidade de JavaScript básico).

## Exemplo prático

Veja o arquivo executável em [`4-tag-audio.html`](./4-tag-audio.html).

## Estrutura básica

```html
<audio controls>
    <source src="musica.mp3" type="audio/mpeg">
    Seu navegador não tem suporte para este áudio.
</audio>
```

- **`<source src="...">`**: define o arquivo de áudio (ex.: `.mp3`).
- **Texto de fallback**: exibido apenas em navegadores muito antigos sem suporte à tag `<audio>`.

## Principais atributos

| Atributo | Função |
| --- | --- |
| `controls` | Exibe os controles nativos do player (play/pause, barra de progresso, volume, velocidade). |
| `autoplay` | Tenta iniciar a reprodução automaticamente ao carregar a página (alguns navegadores podem restringir áudio com som sem interação do usuário). |

## Observações

- A aparência do player nativo **varia entre navegadores** (Chrome, Firefox, Safari).
- Para controles customizados (ex.: barra de volume própria com `<input type="range">`), combina-se `<audio>` com **JavaScript** e **CSS**.
