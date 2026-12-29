// Módulo auxiliar simulando gets() e print() dos desafios da DIO
const entradas = [5, 5, 50, 10, 98, 23];
let indice = 0;

function gets() {
  const valor = entradas[indice];
  indice++;
  return valor;
}

function print(texto) {
  console.log(texto);
}

module.exports = { gets, print };
