# Estrutura Básica do HTML

Resumo da aula prática sobre a **anatomia mínima de um documento HTML** e o uso do **Live Server** no VS Code.

## Por que `index.html`

- Por convenção, `index.html` é o arquivo principal (página inicial) de um site ou diretório.

## As 3 partes básicas

```html
<html>
  <head>
    <title>Meu primeiro HTML</title>
  </head>
  <body>
    Meu primeiro HTML!
  </body>
</html>
```

- **`<html>...</html>`:** tag raiz que envolve todo o documento HTML.
- **`<head>...</head>`:** metadados e informações pré-carregadas antes de exibir a página ao usuário (como `<title>`, que define o texto da aba do navegador).
- **`<body>...</body>`:** todo o conteúdo que de fato aparece visível para o usuário na tela.

## Dica do VS Code + Live Server
- Uma bolinha branca na aba indica que o arquivo não foi salvo (`Ctrl+S`).
- Ao abrir `index.html` com **Open with Live Server**, o navegador recarrega automaticamente a cada salvamento.
