# Tipos de Dados, Coerção e Objetos

## 1. Tipos Primitivos vs Objetos
Os **tipos primitivos** são imutáveis:
- `boolean` (`true` / `false`)
- `null` (ausência intencional de valor)
- `undefined` (variável declarada sem valor atribuído)
- `number` (IEEE 754 — inteiros e decimais, além de `Infinity`, `-Infinity`, `NaN`)
- `string` (textos com `'...'`, `"..."` ou template literals `` `...` ``)
- `symbol` (identificador único e imutável)
- `bigint` (inteiros arbitrariamente grandes)

Valores primitivos possuem **wrappers** (`Boolean`, `Number`, `String`) que permitem chamar métodos como `'texto'.toUpperCase()` ou `(3.1415).toFixed(2)`.

## 2. Coerção de Tipos e Truthy/Falsy
Valores *falsy* mais comuns: `false`, `0`, `-0`, `""`, `null`, `undefined`, `NaN`.
Use **`===`** e **`!==`** para evitar coerções implícitas inesperadas.

## 3. Objetos e Métodos
```js
const x = {
  nome: 'Renan',
  idade: 30,
  falar() {
    console.log(`Meu nome é ${this.nome}`);
  },
};

x.falar(); // Meu nome é Renan
```
