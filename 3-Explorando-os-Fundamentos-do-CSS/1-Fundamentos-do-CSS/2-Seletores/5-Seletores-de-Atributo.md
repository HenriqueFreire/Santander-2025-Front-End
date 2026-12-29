# Seletores de Atributo

Permitem selecionar elementos HTML com base na **presença** ou no **valor** de qualquer atributo, usando colchetes `[...]`.

| Sintaxe | Significado |
| --- | --- |
| `[attr]` | Possui o atributo (qualquer valor). |
| `[attr="valor"]` | Valor **exatamente** igual. |
| `[attr~="valor"]` | Contém a **palavra** exata separada por espaço. |
| `[attr\|="valor"]` | Valor exatamente igual **ou** seguido imediatamente por hífen (`valor-...`). |
| `[attr^="prefixo"]` | Valor **começa com** o prefixo. |
| `[attr$="sufixo"]` | Valor **termina com** o sufixo. |
| `[attr*="trecho"]` | Valor **contém** o trecho em qualquer posição. |

```css
a[title="Netflix"] { color: #e50914; }
a[href^="https://"] { font-weight: bold; }
a[href$="login"] { background: lightgreen; }
a[href*="video"] { text-decoration: underline; }
```

- Veja o exemplo prático em [`6-seletores.html`](./6-seletores.html).
