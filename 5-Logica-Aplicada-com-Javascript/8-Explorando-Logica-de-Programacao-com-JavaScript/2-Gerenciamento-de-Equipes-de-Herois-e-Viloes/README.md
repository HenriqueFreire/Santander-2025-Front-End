# Desafio de Código: Gerenciamento de Equipes de Heróis e Vilões

- **Módulo:** 5 — Lógica Aplicada com Javascript
- **Linguagem:** JavaScript

## Descrição

Gerencie um cadastro de personagens separando-os em duas listas: heróis e vilões. Ao final, exiba a quantidade e os nomes de cada grupo.

## Entrada

- Múltiplas linhas com `nome` e `tipo` (`Heroi` ou `Vilao`).
- Tipo inválido deve exibir `Tipo invalido` e não ser adicionado.
- O cadastro encerra quando o nome for `FIM`.

## Saída

```text
Herois: {qtd} - {nomes}
Viloes: {qtd} - {nomes}
```

Se nenhum personagem for cadastrado: `Nenhum personagem registrado`.

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `Merlin`<br>`Heroi`<br>`Lorde Sombrio`<br>`Vilao`<br>`Atena`<br>`Heroi`<br>`FIM` | `Herois: 2 - Merlin, Atena`<br>`Viloes: 1 - Lorde Sombrio` |
| `Batman`<br>`Heroi`<br>`Coringa`<br>`Vilao`<br>`Thanos`<br>`Vilao`<br>`Superman`<br>`Heroi`<br>`FIM` | `Herois: 2 - Batman, Superman`<br>`Viloes: 2 - Coringa, Thanos` |
| `Zelda`<br>`Guerreiro`<br>`Ganondorf`<br>`Vilao`<br>`FIM` | `Tipo invalido`<br>`Herois: 0 -`<br>`Viloes: 1 - Ganondorf` |
