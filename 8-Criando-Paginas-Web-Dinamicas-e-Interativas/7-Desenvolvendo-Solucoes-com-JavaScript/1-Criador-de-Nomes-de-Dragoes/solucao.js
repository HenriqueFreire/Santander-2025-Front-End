// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

const forca = parseInt(gets().trim(), 10);
const elemento = gets().trim();

const prefixos = {
  Fogo: ['Pyro', 'Drak'],
  Gelo: ['Frost', 'Glacius'],
  Raio: ['Volt', 'Storm'],
  Terra: ['Geo', 'Titan'],
};

const indice = forca < 50 ? 0 : 1;
const sufixo = forca < 50 ? 'thor' : 'zar';
const nomeDragao = prefixos[elemento][indice] + sufixo;

print(nomeDragao);
