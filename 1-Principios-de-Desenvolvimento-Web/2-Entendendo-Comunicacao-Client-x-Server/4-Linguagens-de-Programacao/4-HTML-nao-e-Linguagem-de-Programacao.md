# HTML Não é Linguagem de Programação

Resumo da aula final de **Entendendo Comunicação Client x Server** (com **Diogo Mainardi**), explicando por que o **HTML** é uma **linguagem de marcação** e não de programação.

## O que significa HTML

- **HTML:** *HyperText Markup Language* (**Linguagem de Marcação de Hipertexto**).
- Apesar de conter a palavra *"linguagem"*, ele **não possui lógica de programação** (como desvios de fluxo, laços ou funções).
- Trata-se de um **arquivo de texto com delimitadores (tags)** que são interpretados pelo navegador para estruturar e exibir o conteúdo.

## Analogia com CSV

- Assim como um arquivo **CSV** usa delimitadores (ex.: `;`) para estruturar colunas (`id;nome;idade;email`), o **HTML** usa **tags de abertura e fechamento** para indicar o papel de cada trecho de texto:

```html
<p>Eu curto demais a <strong><i>DIO</i></strong>!</p>
```
- `<p>...</p>`: delimita um parágrafo.
- `<strong>...</strong>`: destaca em **negrito** (importância).
- `<i>...</i>`: formata em *itálico*.
