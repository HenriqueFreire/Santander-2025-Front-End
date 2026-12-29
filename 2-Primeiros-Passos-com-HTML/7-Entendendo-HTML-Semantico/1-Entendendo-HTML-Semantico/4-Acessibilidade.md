# Acessibilidade

**Acessibilidade na web** é desenvolver sites que possam ser utilizados por **todas as pessoas**, incluindo pessoas com deficiência (visual, motora, auditiva, etc.) que navegam com tecnologias assistivas como leitores de tela (ex.: **NVDA**) ou comandos de voz.

## Iniciativas e diretrizes da W3C

- **WAI (*Web Accessibility Initiative*):** iniciativa da **W3C** dedicada a tornar a web acessível a todos.
- **WCAG (*Web Content Accessibility Guidelines*):** diretrizes oficiais com técnicas e falhas comuns para criar páginas acessíveis.

## Árvore de Acessibilidade e ARIA

- Ao ler o HTML, o navegador monta o **DOM** e também a **Árvore de Acessibilidade** (*Accessibility Tree*) — é ela que o leitor de tela percorre.
- No **Chrome DevTools** (*Elements → Accessibility → Enable full-page accessibility tree*), é possível inspecionar essa árvore diretamente.
- **ARIA (*Accessible Rich Internet Applications*):** atributos que **não alteram o visual** padrão, mas modificam como a Árvore de Acessibilidade descreve elementos dinâmicos.

| Atributo | Função |
| --- | --- |
| `alt` | Descrição textual da imagem lida por leitores de tela (em vez de apenas *"gráfico"*). |
| `aria-hidden="true"` | Oculta um elemento (ex.: menu fechado) da árvore de acessibilidade para não ser lido indevidamente. |
| `aria-expanded="false/true"` | Informa ao leitor de tela se um botão/menu está **recolhido** ou **expandido**. |

## Exemplo prático

Veja o arquivo executável em [`4-acessibilidade.html`](./4-acessibilidade.html), com imagem acessível (`alt`) e botão de menu atualizando `aria-expanded` e `aria-hidden` via JavaScript.
