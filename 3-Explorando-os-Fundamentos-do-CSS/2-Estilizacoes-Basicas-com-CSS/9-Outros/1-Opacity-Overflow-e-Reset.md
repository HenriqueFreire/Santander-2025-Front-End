# Transparência, Overflow e Reset CSS

## `opacity` (transparência)

Valor de `0` (totalmente invisível) a `1` (totalmente opaco). Afeta o elemento inteiro **e todos os seus filhos**. Para deixar transparente apenas o fundo (sem apagar o texto), prefira `rgba()`/`hsla()`.

## `overflow` (conteúdo excedente)

Controla o que acontece quando o conteúdo ultrapassa o tamanho da caixa (`overflow-x` e `overflow-y` para cada eixo):

| Valor | Comportamento |
| --- | --- |
| `visible` *(padrão)* | Conteúdo vaza para fora da caixa. |
| `hidden` | Corta o conteúdo excedente. |
| `scroll` | Sempre exibe barras de rolagem. |
| `auto` | Exibe barras de rolagem **apenas quando necessário**. |

## CSS Reset (redefinindo padrões dos navegadores)

Cada navegador aplica margens, paddings e fontes padrão diferentes (*User Agent Stylesheet*). Um reset simples zera essas diferenças:

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
```
