# Variáveis, Hoisting e Escopo

## 1. Tipagem Dinâmica e Fraca
O JavaScript é **dinamicamente tipado** (tipos são definidos em tempo de execução e uma variável pode mudar de tipo) e **fracamente tipado** (faz coerções implícitas entre tipos quando necessário, ex.: `10 + '5'` → `'105'`).

## 2. Hoisting (Içamento)
O interpretador move declarações para o topo do escopo antes da execução:
- **Declarações de função (`function foo() {}`):** são totalmente içadas (podem ser chamadas antes da linha em que foram escritas).
- **`var`:** apenas a **declaração** é içada (valor inicial `undefined`), não a atribuição.
- **`let` e `const`:** sofrem *hoisting* para a **Temporal Dead Zone (TDZ)** — acessá-las antes da declaração lança `ReferenceError`.

## 3. `var` vs `let` vs `const`
| Palavra-chave | Escopo | Reatribuição | Redeclaração |
| :--- | :--- | :--- | :--- |
| `var` | Global ou de função | Sim | Sim |
| `let` | Bloco (`{}`) | Sim | Não |
| `const` | Bloco (`{}`) | Não (referência fixa) | Não |

> Em objetos e arrays declarados com `const`, é possível alterar propriedades/itens internos — o que não muda é a referência da variável.

## 4. Convenções de Nomenclatura
- `camelCase` para variáveis e funções (`calcularTotal`, `nomeUsuario`).
- `PascalCase` para classes e funções construtoras (`Pessoa`, `Pokemon`).
- `UPPER_SNAKE_CASE` para constantes de configuração (`MAX_RECORDS`).
- Prefixo `_` indica convenção de uso interno/privado (em classes modernas prefira `#campo`).
