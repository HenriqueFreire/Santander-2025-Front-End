# Importação, Exportação e Object Destructuring

## 1. Exportando e Importando no Node.js (CommonJS)
Permite dividir o código em arquivos menores e reutilizáveis:

```js
// funcoes-auxiliares.js
function gets() { /* ... */ }
function print(texto) { console.log(texto); }

module.exports = { gets, print };
```

```js
// main.js
const { gets, print } = require('./funcoes-auxiliares');
```

## 2. Object Destructuring (Desestruturação)
Em vez de acessar `funcoes.gets()` e `funcoes.print()`, a desestruturação extrai as propriedades diretamente em variáveis:

```js
const funcoes = { gets, print };
const { gets, print } = funcoes; // equivalente a const gets = funcoes.gets;
```

## 3. Padrão dos Desafios de Código da DIO
Os desafios de código em JavaScript na DIO fornecem `gets()` (lê uma linha de entrada) e `print()` (imprime a saída esperada). Simular essas duas funções em um módulo auxiliar permite testar tudo localmente no Node.js.
