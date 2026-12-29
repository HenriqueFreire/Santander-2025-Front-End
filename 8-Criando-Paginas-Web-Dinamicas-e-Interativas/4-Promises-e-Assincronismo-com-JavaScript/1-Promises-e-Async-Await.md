# Promises e Assincronismo com JavaScript

## 1. O que é uma Promise
Uma `Promise` representa a eventual conclusão (ou falha) de uma operação assíncrona. Possui 3 estados:
- **`pending`** (pendente): ainda em execução.
- **`fulfilled`** (realizada): concluída com sucesso (`resolve`).
- **`rejected`** (rejeitada): falhou com erro (`reject`).

```js
const promessaDeUmNumero = new Promise((resolve, reject) => {
  setTimeout(() => {
    const numero = Math.floor(Math.random() * 100);
    resolve(numero);
  }, 500);
});

promessaDeUmNumero
  .then((value) => console.log(value))
  .catch((error) => console.error(error))
  .finally(() => console.log('Finalizou!'));
```

## 2. Lendo Arquivos com Promises (`fs.promises`)
No Node.js, `fs.promises.readFile` evita *callbacks* aninhados (*callback hell*):

```js
const fs = require('fs');
const path = require('path');

fs.promises
  .readFile(path.resolve(__dirname, 'tarefas.csv'), 'utf8')
  .then((texto) => texto.split('\n').slice(1))
  .catch((err) => console.error('Erro ao ler arquivo:', err));
```

## 3. `async` e `await`
*Syntactic sugar* sobre Promises que permite escrever código assíncrono com leitura síncrona, usando `try / catch / finally` para tratamento de erros:

```js
async function buscarArquivo(caminho) {
  try {
    const conteudo = await fs.promises.readFile(caminho, 'utf8');
    return conteudo;
  } catch (error) {
    console.error('Falha:', error);
  } finally {
    console.log('Operação concluída.');
  }
}
```
