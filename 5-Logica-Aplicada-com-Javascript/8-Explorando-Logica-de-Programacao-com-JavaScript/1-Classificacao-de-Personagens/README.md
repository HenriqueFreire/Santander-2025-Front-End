# Desafio de Código: Classificação de Personagens

- **Módulo:** 5 — Lógica Aplicada com Javascript
- **Linguagem:** JavaScript

## Descrição

Classifique um personagem com base em seus atributos:
- **Aprendiz:** Força `< 20` e Inteligência `< 15`.
- **Guerreiro:** Força `>= 20` e Inteligência `< 15`.
- **Mago:** Inteligência `>= 15` e Força `< 20`.
- **Arquimago:** Inteligência `>= 15` e Força `>= 20`.

## Entrada

- Dois números inteiros na mesma linha: `Força` e `Inteligência` (`0` a `100`).

## Saída

```text
{classificacao}
```

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `10 10` | `Aprendiz` |
| `25 10` | `Guerreiro` |
| `15 20` | `Mago` |
