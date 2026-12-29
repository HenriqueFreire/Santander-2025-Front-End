// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

let entrada = gets();

function descreverBorda(estilo) {
  if (estilo === 'solid') {
    return 'Borda contínua';
  } else if (estilo === 'dotted') {
    return 'Borda pontilhada';
  } else if (estilo === 'dashed') {
    return 'Borda tracejada';
  } else if (estilo === 'double') {
    return 'Borda dupla';
  }
}

print(descreverBorda(entrada));
