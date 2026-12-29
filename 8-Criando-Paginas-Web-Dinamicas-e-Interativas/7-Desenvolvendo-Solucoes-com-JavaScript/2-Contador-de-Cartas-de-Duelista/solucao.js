// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

let cartas = gets().split(', ').map((c) => c.trim());

let contagem = {};

cartas.forEach((carta) => {
  if (contagem[carta]) {
    contagem[carta]++;
  } else {
    contagem[carta] = 1;
  }
});

Object.keys(contagem)
  .sort()
  .forEach((carta) => {
    print(`${carta}: ${contagem[carta]}`);
  });
