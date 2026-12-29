# Arrays e Estruturas de Repetição em JavaScript

## 1. Arrays (Listas)
Arrays armazenam coleções ordenadas indexadas a partir de `0`:

```js
const alunos = ['João', 'Vitor', 'Marina'];
alunos.push('Renan');    // adiciona ao final
alunos[4] = 'Vinícius';  // define por índice

alunos.pop();            // remove e retorna o último
alunos.shift();          // remove e retorna o primeiro
console.log(alunos.length);
```

## 2. Estrutura de Repetição `for`
```js
for (let i = 0; i < notas.length; i++) {
  soma += notas[i];
}
```

Também é possível percorrer caracteres de uma **string**, pois strings possuem `length` e acesso por índice:
```js
const nome = 'Henrique';
for (let i = 0; i < nome.length; i++) {
  console.log(nome[i]);
}
```

## 3. Depuração (Debug)
- Use *breakpoints* no VS Code (aba *Run and Debug* / `F5`) para inspecionar o valor de `i`, `soma` e das condições a cada iteração.
- Para scripts simples no terminal, `node --inspect-brk arquivo.js` permite depurar passo a passo.
