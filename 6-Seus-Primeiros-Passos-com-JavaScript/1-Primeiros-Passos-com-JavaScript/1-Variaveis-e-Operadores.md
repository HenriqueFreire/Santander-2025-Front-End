# Variáveis e Operadores

## 1. Declarando Variáveis
- **`let`**: permite reatribuir o valor depois.
- **`const`**: cria uma referência constante (não pode ser reatribuída). Prefira `const` por padrão.
- Evite `var` em código moderno (possui escopo de função e *hoisting* confuso).

```js
let variavel = 10;
variavel = 20;

const pi = 3.14;
console.log(variavel, pi);
```

## 2. Operadores Aritméticos
| Operador | Significado | Exemplo |
| :--- | :--- | :--- |
| `+` | Soma | `10 + 5` → `15` |
| `-` | Subtração | `10 - 5` → `5` |
| `*` | Multiplicação | `10 * 5` → `50` |
| `/` | Divisão | `10 / 5` → `2` |
| `%` | Resto da divisão | `10 % 3` → `1` |

## 3. Formatando Números
Use `.toFixed(2)` para exibir valores monetários com duas casas decimais:

```js
const valorGasto = (distanciaKm / kmPorLitro) * precoCombustivel;
console.log(valorGasto.toFixed(2));
```
