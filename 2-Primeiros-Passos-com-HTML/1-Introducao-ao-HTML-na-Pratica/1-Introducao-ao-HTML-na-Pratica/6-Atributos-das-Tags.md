# Atributos das Tags

Resumo da aula prática sobre **atributos HTML** — propriedades que configuram ou identificam elementos.

## Atributos globais (comuns a praticamente todas as tags)

- **`id`:** identificador único do elemento (muito usado no **JavaScript** e para âncoras/CSS).
- **`style`:** aplica regras **CSS** diretamente na tag (*inline*), ex.: `style="color: blue;"`.
- **`class`:** associa o elemento a uma classe **CSS** para padronizar estilos em vários elementos.

```html
<strong id="titulo" class="titulo-principal" style="color: blue;">Meu primeiro HTML</strong>
```

## Atributos específicos de algumas tags

### `<input>` — atributo `type`
Define o comportamento do campo:
- `type="text"` — campo de texto livre.
- `type="number"` — campo numérico (com setas de incremento/decremento; aceita `e` para notação científica).
- `type="color"` — seletor visual de cores.

### `<img>` — atributos `src` e `width`
```html
<img src="caminho/da/imagem.png" width="250" alt="Descrição da imagem">
```
- **`src`:** caminho ou URL da imagem.
- **`width`:** largura de exibição da imagem (em pixels, por exemplo).
