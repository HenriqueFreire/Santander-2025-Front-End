// Exercícios guiados — Conhecendo Funções JavaScript
// Execute com: node exercicios.js

// 1. escrevaMeuNome
function escrevaMeuNome(nome) {
  return `Meu nome é ${nome}`;
}

// 2 e 3. verificarIdade invocando outra função
function verificarIdade(idade) {
  if (idade >= 18) {
    console.log(`${escrevaMeuNome('Henrique')} e sou maior de idade.`);
  } else {
    console.log(`${escrevaMeuNome('Henrique')} e sou menor de idade.`);
  }
}

verificarIdade(25);

// 4. Funções para calcular preço
function aplicarDesconto(valor, percentual) {
  return valor - valor * (percentual / 100);
}

function aplicarJuros(valor, percentual) {
  return valor + valor * (percentual / 100);
}

function calcularPrecoFinal(precoEtiqueta, formaPagamento) {
  if (formaPagamento === 1) return aplicarDesconto(precoEtiqueta, 10);
  if (formaPagamento === 2) return aplicarDesconto(precoEtiqueta, 15);
  if (formaPagamento === 3) return precoEtiqueta;
  return aplicarJuros(precoEtiqueta, 10);
}

(function main() {
  console.log('Débito (10% desc): R$', calcularPrecoFinal(100, 1).toFixed(2));
  console.log('PIX (15% desc): R$', calcularPrecoFinal(100, 2).toFixed(2));
  console.log('2x sem juros: R$', calcularPrecoFinal(100, 3).toFixed(2));
  console.log('Acima de 2x (10% juros): R$', calcularPrecoFinal(100, 4).toFixed(2));
})();
