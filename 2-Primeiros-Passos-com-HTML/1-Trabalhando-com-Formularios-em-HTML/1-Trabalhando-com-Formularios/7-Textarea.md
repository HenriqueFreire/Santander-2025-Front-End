# Textarea

A tag `<textarea>` cria uma área de texto multilinha, ideal para mensagens, comentários ou descrições maiores — ao contrário de `<input type="text">`, que aceita apenas uma linha.

## Exemplo prático

Veja o arquivo executável em [`7-textarea.html`](./7-textarea.html).

## Sintaxe básica

```html
<label for="message">Mensagem:</label><br>
<textarea id="message" name="message" rows="10" cols="50"></textarea>
```

## Principais características

- **`rows`**: define a altura inicial do campo em número de linhas.
- **`cols`**: define a largura inicial do campo em número de colunas.
- **Redimensionamento**: por padrão nos navegadores (como Chrome), o usuário pode arrastar o canto inferior direito para redimensionar o campo. Para travar ou personalizar o tamanho, utiliza-se **CSS** (por exemplo, largura/altura fixas e `resize: none`).
- **Barra de rolagem**: se o texto ultrapassar a altura visível, o navegador exibe automaticamente uma barra de rolagem interna.
