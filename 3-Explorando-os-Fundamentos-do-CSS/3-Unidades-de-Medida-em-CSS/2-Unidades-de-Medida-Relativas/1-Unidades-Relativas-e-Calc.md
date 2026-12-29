# Unidades de Medida Relativas e `calc()`

Unidades relativas se adaptam ao contexto (elemento pai, elemento raiz `<html>`, largura/altura da janela ou fonte), sendo fundamentais para **responsividade e acessibilidade**.

## Exemplo prático

Veja [`unidades-de-medida.html`](./unidades-de-medida.html).

## Principais unidades relativas

| Unidade | Relativa a quê? | Uso típico |
| --- | --- | --- |
| `%` | Ao elemento **pai** (em `width`, `height`, `padding`, `font-size`). | Layouts fluidos (ex.: `width: 50%`). |
| `em` | Ao `font-size` do **próprio elemento** (ou do pai em `font-size`). **Efeito cascata/composto** quando aninhado. | Espaçamentos proporcionais ao texto do componente. |
| `rem` | Ao `font-size` do elemento **raiz (`<html>`)** (padrão `16px`). Sem efeito cascata. | Tipografia e espaçamentos consistentes em todo o site. |
| `vw` / `vh` | `1%` da largura (*viewport width*) / altura (*viewport height*) da janela. | Seções *hero* (`height: 100vh`), larguras de tela inteira. |
| `vmin` / `vmax` | `1%` do **menor** / **maior** lado da viewport. | Elementos proporcionais em qualquer orientação. |
| `ex` | Altura da letra `x` minúscula da fonte atual. | Ajustes finos verticais de tipografia. |
| `ch` | Largura do caractere `0` (zero) da fonte atual. | Limitar largura de parágrafos para leitura confortável (ex.: `max-width: 65ch`). |

## Calculando valores com `calc()`

Permite misturar unidades diferentes (exige **espaços** ao redor de `+` e `-`):

```css
.painel {
    width: calc(100% - 40px);
    height: calc(100vh - 64px);
}
```
