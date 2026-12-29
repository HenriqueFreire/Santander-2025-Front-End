// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

let valores = gets().split(' ');
let forca = parseInt(valores[0], 10);
let inteligencia = parseInt(valores[1], 10);

let classificacao = '';

if (forca < 20 && inteligencia < 15) {
  classificacao = 'Aprendiz';
} else if (forca >= 20 && inteligencia < 15) {
  classificacao = 'Guerreiro';
} else if (inteligencia >= 15 && forca < 20) {
  classificacao = 'Mago';
} else if (inteligencia >= 15 && forca >= 20) {
  classificacao = 'Arquimago';
}

print(classificacao.trim());
