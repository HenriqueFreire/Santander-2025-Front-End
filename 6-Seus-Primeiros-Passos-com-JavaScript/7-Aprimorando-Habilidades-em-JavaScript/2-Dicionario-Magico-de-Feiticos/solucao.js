// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

const feiticos = {
  Lumus: 'Cria uma luz na ponta da varinha',
  Expelliarmus: 'Desarma o oponente, fazendo com que ele solte o que estiver segurando',
  'Expecto Patronum': 'Invoca um Patrono, uma manifestacao magica que afasta Dementadores',
  'Wingardium Leviosa': 'Faz objetos levitarem',
  Alohomora: 'Destranca portas e objetos trancados',
};

function buscarFeitico(nome) {
  return feiticos[nome] || 'Feitico nao encontrado';
}

const feitico = gets().trim();
print(buscarFeitico(feitico));
