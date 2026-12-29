# Introdução ao Desenvolvimento Web com JavaScript

## 1. Arquitetura Cliente-Servidor
- **Cliente (navegador):** faz requisições HTTP (GET, POST, etc.) para obter HTML, CSS, JavaScript e dados (JSON).
- **Servidor:** processa a requisição e devolve a resposta com um *status code* (`200 OK`, `404 Not Found`, `500 Internal Server Error`).

## 2. Papel de Cada Tecnologia
- **HTML:** estrutura e semântica do conteúdo.
- **CSS:** apresentação visual, layout e responsividade.
- **JavaScript:** comportamento, interatividade, manipulação do **DOM** (*Document Object Model*) e consumo de APIs.

## 3. Ambiente Local para Web
Para servir arquivos estáticos localmente sem problemas de CORS ou caminhos relativos:
- Extensão **Live Server** no VS Code, ou
- `npx http-server` no terminal.

## 4. Manipulando o DOM com JavaScript
```html
<button id="btnTeste" type="button">Teste</button>
<script>
  const btnTeste = document.getElementById('btnTeste');
  btnTeste.addEventListener('click', () => {
    console.log('Clicou no botão!');
  });
</script>
```
