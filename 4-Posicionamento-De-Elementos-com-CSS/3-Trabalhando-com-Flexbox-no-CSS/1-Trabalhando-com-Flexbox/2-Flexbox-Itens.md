# Flexbox — Propriedades dos Itens

Propriedades aplicadas diretamente nos **filhos diretos** (*flex items*) de um container com `display: flex`.

| Propriedade | Padrão | Função |
| --- | --- | --- |
| `order` | `0` | Altera a **ordem visual** do item (aceita negativos; menores vêm primeiro). |
| `flex-grow` | `0` | Proporção de **crescimento** do item quando há espaço livre no container. |
| `flex-shrink` | `1` | Proporção de **encolhimento** do item quando falta espaço (`0` impede encolher). |
| `flex-basis` | `auto` | Tamanho base inicial do item antes da distribuição do espaço livre. |
| `flex` *(shorthand)* | `0 1 auto` | Junta `flex-grow flex-shrink flex-basis` (ex.: `flex: 1` → `1 1 0%`). |
| `align-self` | `auto` | Sobrescreve o `align-items` do container **apenas** para aquele item. |

## Exemplo rápido

```css
.item-destaque {
    order: -1;
    flex: 2 1 200px;
    align-self: flex-end;
}
```

Veja o exemplo prático em [`flexbox.html`](./flexbox.html).
