# Estruturas Condicionais

## 1. Booleanos e Comparação
Um valor booleano é sempre `true` ou `false`.

- **`==`** (igualdade frouxa): compara apenas o valor (faz conversão implícita de tipo).
- **`===`** (igualdade estrita): compara **valor e tipo**. **Prefira sempre `===` e `!==`.**

```js
const numero = 10;
const ehPar = numero % 2 === 0;
console.log(ehPar); // true
```

## 2. `if`, `else if` e `else`
```js
if (numero === 0) {
  console.log('O número é inválido');
} else if (ehPar) {
  console.log('Sim, é par');
} else {
  console.log('Não, é ímpar');
}
```

## 3. Boas Práticas
- Use nomes claros para variáveis booleanas (`isNumeroPar`, `ehEtanol`).
- Evite comparações redundantes como `if (ehPar === true)` — use `if (ehPar)`.
- Sempre use chaves `{}` nos blocos condicionais para legibilidade.
