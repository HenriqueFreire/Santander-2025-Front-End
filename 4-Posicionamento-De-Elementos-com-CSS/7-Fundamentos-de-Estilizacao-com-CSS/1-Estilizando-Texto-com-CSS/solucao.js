// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

let entrada = gets();

function descreverPropriedadeCSS(propriedade) {
  if (propriedade === 'color') {
    return 'Define a cor do texto';
  } else if (propriedade === 'font-size') {
    return 'Define o tamanho da fonte';
  } else if (propriedade === 'text-align') {
    return 'Alinha o texto na página';
  } else if (propriedade === 'font-weight') {
    return 'Define o peso da fonte';
  }
}

print(descreverPropriedadeCSS(entrada));
