// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

let herois = [];
let viloes = [];

while (true) {
  let nome = gets();

  if (nome === 'FIM') {
    break;
  }

  let tipo = gets();

  if (tipo === 'Heroi') {
    herois.push(nome);
  } else if (tipo === 'Vilao') {
    viloes.push(nome);
  } else {
    print('Tipo invalido');
  }
}

if (herois.length === 0 && viloes.length === 0) {
  print('Nenhum personagem registrado');
} else {
  print(`Herois: ${herois.length} - ${herois.join(', ')}`);
  print(`Viloes: ${viloes.length} - ${viloes.join(', ')}`);
}
