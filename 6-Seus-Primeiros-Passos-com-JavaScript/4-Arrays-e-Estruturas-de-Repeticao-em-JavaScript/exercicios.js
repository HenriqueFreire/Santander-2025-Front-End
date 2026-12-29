// Exercícios guiados — Arrays e Estruturas de Repetição
// Execute com: node exercicios.js

// 1. Média de notas
const notas = [5, 7, 8, 2, 5, 8];
let soma = 0;
for (let i = 0; i < notas.length; i++) {
  soma += notas[i];
}
const media = soma / notas.length;
console.log(`1) Média das notas: ${media.toFixed(2)}`);

// 2. Tabuada de um número
const numero = 7;
console.log(`\n2) Tabuada do ${numero}:`);
for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}

// 3. Apenas números pares
const numeros = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = [];
for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] % 2 === 0) {
    pares.push(numeros[i]);
  }
}
console.log('\n3) Números pares:', pares.join(', '));
