# Iframes

A tag `<iframe>` (*inline frame*) abre uma janela dentro da página atual para incorporar **outro documento HTML completo** — seja um site externo (como Google Maps ou YouTube) ou outra página do seu próprio projeto.

## Exemplo prático

Veja o arquivo executável em [`7-iframes.html`](./7-iframes.html).

```html
<iframe src="https://dio.me" width="500" height="400"></iframe>
```

## Diferença para `<embed>`

- **`<embed>`**: voltado para mídias/plugins externos (vídeo, áudio, Flash legado).
- **`<iframe>`**: incorpora **um documento inteiro** em um **contexto separado** (no DevTools aparece como `#document` próprio).

Por estar em contexto separado, interações dentro do `<iframe>` pertencem ao site de origem (por exemplo, assistir a um vídeo do YouTube incorporado contabiliza a visualização no YouTube).

## Casos de uso comuns

- **Google Maps** (*Compartilhar → Incorporar um mapa*) — já gera o `<iframe>` pronto com atributos como `style="border:0;"`, `allowfullscreen`, `loading="lazy"` (carregamento sob demanda) e `referrerpolicy`.
- **YouTube** (*Compartilhar → Incorporar*) — gera o `<iframe>` com o player do vídeo.
- Páginas internas do próprio site.

## Atenção à segurança

- Nem todo site permite ser carregado em `<iframe>` (o próprio servidor pode bloquear por cabeçalhos de segurança).
- Pesquise sobre boas práticas de segurança com `<iframe>` e JavaScript (ex.: `sandbox`, `referrerpolicy`, proteção contra *clickjacking*).
