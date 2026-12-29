# Formas de Declaração do CSS

Uma declaração CSS segue a sintaxe `propriedade: valor;` (dois-pontos separam o nome do valor; ponto e vírgula encerra a declaração):

```css
h1 {
    background: red;
    color: white;
}
```

Existem **três formas** de declarar CSS em uma página HTML. Veja o exemplo prático com CSS externo em [`4-formas-de-declaracao.html`](./4-formas-de-declaracao.html) e [`4-style.css`](./4-style.css).

## 1. CSS Inline (`style="..."`)
- Aplicado diretamente na tag HTML pelo atributo `style`.
- **Prioridade alta:** sobrescreve estilos internos e externos.
- **Desvantagem:** difícil manutenção e não reutilizável (precisa repetir tag por tag).
- **Quando usar:** testes rápidos ou casos em que não há acesso ao arquivo CSS.

## 2. CSS Interno (`<style>` no `<head>`)
- Declarado dentro da tag `<style>` no `<head>` do próprio documento HTML, usando **seletores** (ex.: `h1`, `h2`).
- Carrega junto ao HTML, mas vale **apenas para aquela página** — compartilhar com outras páginas exigiria copiar e colar.

## 3. CSS Externo (`<link rel="stylesheet" href="...">`)
- Forma **mais usada e recomendada**: estilos ficam em um arquivo `.css` separado (boa prática: `assets/css/style.css`).
- Vinculado no `<head>` via:
  ```html
  <link rel="stylesheet" href="./4-style.css">
  ```
- **Vantagens:** HTML mais limpo, reaproveitamento em várias páginas e manutenção centralizada.
- **Única desvantagem potencial:** se o CSS demorar mais que o HTML para baixar, a página pode piscar rapidamente sem estilo.
