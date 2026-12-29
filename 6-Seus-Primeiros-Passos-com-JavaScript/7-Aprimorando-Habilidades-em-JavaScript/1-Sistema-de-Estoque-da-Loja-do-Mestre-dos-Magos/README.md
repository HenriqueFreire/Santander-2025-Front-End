# Desafio de Código: Sistema de Estoque da Loja do Mestre dos Magos

- **Módulo:** 6 — Seus Primeiros Passos com JavaScript
- **Linguagem:** JavaScript

## Descrição

O Mestre dos Magos tem uma loja de itens mágicos e precisa verificar o estoque antes de vender um item. Implemente a função `verificarEstoque(nomeItem, quantidadeDisponivel, quantidadeSolicitada)` validando se as quantidades são inteiros válidos.

## Entrada

- Nome do item (`string`).
- Quantidade disponível (`inteiro`).
- Quantidade solicitada (`inteiro`).

## Saída

```text
Pedido realizado
```
ou `Estoque insuficiente` ou `Erro: Quantidades devem ser numeros inteiros`.

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `Pocao de Cura`<br>`10`<br>`5` | `Pedido realizado` |
| `Bola de Cristal`<br>`3`<br>`5` | `Estoque insuficiente` |
| `Varinha Magica`<br>`sete`<br>`3` | `Erro: Quantidades devem ser numeros inteiros` |
