# Tag img

A tag `<img>` incorpora imagens em uma página HTML usando o atributo obrigatório `src` (caminho local relativo ou URL pública).

## Exemplo prático

Veja o arquivo executável em [`3-tag-img.html`](./3-tag-img.html).

```html
<img
    src="logo.png"
    width="200"
    title="Clique e conheça mais sobre nós"
    alt="Descrição do logotipo da página"
>
```

## Formatos de imagem abordados

| Formato | Características | Quando usar |
| --- | --- | --- |
| **GIF** | Várias imagens interpoladas em *loop*. Pode ficar muito pesado em alta resolução. | Animações curtas e simples. |
| **JPG / JPEG** | Alta compressão, arquivos menores, **sem transparência** (opaco). | Fotos e galerias de imagens. |
| **PNG** | Compressão sem perdas, **suporta transparência**, geralmente mais pesado que JPG. | Logotipos, ícones e imagens com fundo transparente. |
| **SVG** | **Vetorial** (armazena coordenadas/cálculos em vez de pixels). Não perde qualidade ao redimensionar. | Logotipos, ícones e ilustrações geométricas. Pode ser usado com `<img>` ou diretamente como tag `<svg>` inline (evitando requisição extra). |

## Dimensionamento

- Definir **apenas `width`** (ou apenas `height`) redimensiona a imagem mantendo a **proporção** original.
- Definir `width` **e** `height` sem respeitar a proporção **distorce** a imagem.

## Acessibilidade: `title` e `alt`

- **`title`**: texto exibido no balão (*tooltip*) quando o usuário passa o mouse sobre a imagem.
- **`alt`**: texto alternativo lido por **leitores de tela** (como o **NVDA**) para pessoas com deficiência visual — e também exibido caso a imagem falhe ao carregar.
