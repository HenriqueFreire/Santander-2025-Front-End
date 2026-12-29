# Desafio de Código: Criador de Nomes de Dragões

- **Módulo:** 8 — Criando Páginas Web Dinâmicas e Interativas
- **Linguagem:** JavaScript

## Descrição

Gere o nome de um dragão concatenando um prefixo (baseado no elemento e na força) e um sufixo (`thor` se força `< 50`, `zar` se força `>= 50`).

## Entrada

- Primeira linha: força do dragão (inteiro de `1` a `100`).
- Segunda linha: elemento (`Fogo`, `Gelo`, `Raio` ou `Terra`).

## Saída

```text
{prefixo}{sufixo}
```

## Exemplos

| Entrada | Saída |
| :--- | :--- |
| `30`<br>`Fogo` | `Pyrothor` |
| `70`<br>`Gelo` | `Glaciuszar` |
| `45`<br>`Raio` | `Voltthor` |
