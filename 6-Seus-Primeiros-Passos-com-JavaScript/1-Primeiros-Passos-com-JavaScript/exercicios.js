// Exercícios guiados — Primeiros Passos Com JavaScript
// Execute com: node exercicios.js

// 1. Cálculo de valor de uma viagem (com tipo de combustível)
const precoEtanol = 5.79;
const precoGasolina = 6.66;
const kmPorLitro = 10;
const distanciaEmKm = 100;
const tipoCombustivel = 'Gasolina';

const litrosConsumidos = distanciaEmKm / kmPorLitro;
const valorGasto =
  tipoCombustivel === 'Etanol'
    ? litrosConsumidos * precoEtanol
    : litrosConsumidos * precoGasolina;
console.log('1) Valor gasto na viagem: R$', valorGasto.toFixed(2));

// 2. Média de notas
const nota1 = 7;
const nota2 = 8;
const nota3 = 7.5;
const media = (nota1 + nota2 + nota3) / 3;
let statusNota = 'Aprovado';
if (media < 5) {
  statusNota = 'Reprovado';
} else if (media < 7) {
  statusNota = 'Recuperação';
}
console.log(`2) Média: ${media.toFixed(2)} — ${statusNota}`);

// 3. Cálculo do IMC
const peso = 72;
const altura = 1.75;
const imc = peso / Math.pow(altura, 2);
let classificacaoImc = '';
if (imc < 18.5) classificacaoImc = 'Abaixo do peso';
else if (imc < 25) classificacaoImc = 'Peso normal';
else if (imc < 30) classificacaoImc = 'Acima do peso';
else if (imc < 40) classificacaoImc = 'Obeso';
else classificacaoImc = 'Obesidade grave';
console.log(`3) IMC: ${imc.toFixed(2)} — ${classificacaoImc}`);

// 4. Valor pago de um produto
// Condições: 1 = Débito (10% desc), 2 = Dinheiro/PIX (15% desc), 3 = 2x (sem juros), 4 = +2x (10% juros)
const precoEtiqueta = 100;
const formaPagamento = 2;
let valorFinal = precoEtiqueta;
if (formaPagamento === 1) valorFinal = precoEtiqueta * 0.9;
else if (formaPagamento === 2) valorFinal = precoEtiqueta * 0.85;
else if (formaPagamento === 3) valorFinal = precoEtiqueta;
else valorFinal = precoEtiqueta * 1.1;
console.log(`4) Valor final do produto: R$ ${valorFinal.toFixed(2)}`);
