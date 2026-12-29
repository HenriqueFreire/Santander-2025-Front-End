// Exercício guiado — Maior Número Sorteado
// Execute com: node main.js
const { gets, print } = require('./funcoes-auxiliares');

const quantidadeDeAlunos = gets();
let maiorValorEncontrado = -Infinity;

for (let i = 0; i < quantidadeDeAlunos; i++) {
  const numeroSorteado = gets();
  if (numeroSorteado > maiorValorEncontrado) {
    maiorValorEncontrado = numeroSorteado;
  }
}

print(`Maior número sorteado: ${maiorValorEncontrado}`);
