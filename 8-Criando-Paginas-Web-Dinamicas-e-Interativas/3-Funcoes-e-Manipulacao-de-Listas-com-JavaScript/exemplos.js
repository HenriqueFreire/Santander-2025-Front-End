// Exemplos — Funções e Manipulação de Listas
// Execute com: node exemplos.js

// Closure
function criarSomador(x) {
  return (y) => x + y;
}
const soma10 = criarSomador(10);
console.log('Closure 10 + 25 =', soma10(25));

// Manipulação de listas
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = numeros.filter((n) => n % 2 === 0);
const dobrados = pares.map((n) => n * 2);
const soma = dobrados.reduce((acc, n) => acc + n, 0);

console.log('Pares:', pares);
console.log('Dobrados:', dobrados);
console.log('Soma dos dobrados:', soma);

// Encadeamento com join
const pessoas = [
  { nome: 'Renan', nota: 8 },
  { nome: 'Ana', nota: 9.5 },
  { nome: 'Lucas', nota: 4.5 },
];
const aprovados = pessoas
  .filter((p) => p.nota >= 7)
  .map((p) => p.nome)
  .join(', ');
console.log('Aprovados:', aprovados);
