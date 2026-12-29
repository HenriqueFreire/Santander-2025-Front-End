// Exemplos — Orientação a Protótipo com JavaScript
// Execute com: node exemplos.js

const pessoaBase = {
  especie: 'Humano',
  apresentar() {
    return `Olá, eu sou ${this.nome} (${this.especie})`;
  },
};

// Object.create() e shadowing
const ana = Object.create(pessoaBase);
ana.nome = 'Ana';
console.log(ana.apresentar());

// Função construtora + prototype + operador new
function Dev(nome, stack) {
  this.nome = nome;
  this.stack = stack;
}

Dev.prototype.descrever = function () {
  return `${this.nome} trabalha com ${this.stack}`;
};

const henrique = new Dev('Henrique', 'JavaScript');
console.log(henrique.descrever());
console.log('Mesmo protótipo?', Object.getPrototypeOf(henrique) === Dev.prototype);
