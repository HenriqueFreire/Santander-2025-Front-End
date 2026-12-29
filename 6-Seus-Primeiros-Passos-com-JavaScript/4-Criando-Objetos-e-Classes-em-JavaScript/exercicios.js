// Exercícios guiados — Criando Objetos e Classes em JavaScript
// Execute com: node exercicios.js

// 1. Classe Carro
class Carro {
  constructor(marca, cor, gastoMedioPorKm) {
    this.marca = marca;
    this.cor = cor;
    this.gastoMedioPorKm = gastoMedioPorKm; // litros por km
  }

  calcularGastoDePercurso(distanciaEmKm, precoCombustivel) {
    return distanciaEmKm * this.gastoMedioPorKm * precoCombustivel;
  }
}

const uno = new Carro('Fiat', 'Prata', 1 / 12);
const palio = new Carro('Fiat', 'Preto', 1 / 10);
console.log('1) Uno (70km, R$ 5,00): R$', uno.calcularGastoDePercurso(70, 5).toFixed(2));
console.log('   Palio (70km, R$ 5,00): R$', palio.calcularGastoDePercurso(70, 5).toFixed(2));

// 2. Classe Pessoa
class Pessoa {
  constructor(nome, peso, altura) {
    this.nome = nome;
    this.peso = peso;
    this.altura = altura;
  }

  calcularImc() {
    return this.peso / (this.altura * this.altura);
  }

  classificarImc() {
    const imc = this.calcularImc();
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Acima do peso';
    if (imc < 40) return 'Obeso';
    return 'Obesidade grave';
  }
}

const jose = new Pessoa('José', 70, 1.75);
console.log(`2) ${jose.nome}: IMC ${jose.calcularImc().toFixed(2)} — ${jose.classificarImc()}`);
