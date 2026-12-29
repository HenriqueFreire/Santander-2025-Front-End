// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

function verificarEstoque(nomeItem, quantidadeDisponivel, quantidadeSolicitada) {
  if (isNaN(quantidadeDisponivel) || isNaN(quantidadeSolicitada)) {
    return 'Erro: Quantidades devem ser numeros inteiros';
  }
  if (quantidadeSolicitada <= quantidadeDisponivel) {
    return 'Pedido realizado';
  }
  return 'Estoque insuficiente';
}

let nomeItem = gets();
let quantidadeDisponivel = parseInt(gets(), 10);
let quantidadeSolicitada = parseInt(gets(), 10);

print(verificarEstoque(nomeItem, quantidadeDisponivel, quantidadeSolicitada));
