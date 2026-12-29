# Manipulação de Listas (`forEach`, `filter`, `map`, `reduce`, `join`)

Métodos funcionais tornam o código mais declarativo, legível e evitam mutações desnecessárias:

| Método | O que faz | Retorno |
| :--- | :--- | :--- |
| `forEach(fn)` | Executa uma função para cada item (efeitos colaterais) | `undefined` |
| `filter(fn)` | Mantém apenas itens que retornam `true` | Novo array |
| `map(fn)` | Transforma cada item em outro valor | Novo array (mesmo tamanho) |
| `reduce(fn, init)` | Reduz a lista a um único valor (soma, objeto, etc.) | Valor acumulado |
| `join(sep)` | Une todos os elementos em uma string | `string` |

## Encadeamento (*Chaining*)
```js
const lista = [
  { nome: 'Renan', feito: true },
  { nome: 'Ana', feito: false },
  { nome: 'João', feito: true },
];

const concluidos = lista
  .filter((item) => item.feito)
  .map((item) => item.nome)
  .join(', ');
// "Renan, João"
```
