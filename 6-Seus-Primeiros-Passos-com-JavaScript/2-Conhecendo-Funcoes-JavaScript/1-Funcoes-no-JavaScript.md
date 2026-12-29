# Conhecendo Funções JavaScript

## 1. Conceito e Sintaxe
Funções agrupam blocos de código reutilizáveis que podem receber **parâmetros** e devolver um resultado com **`return`**:

```js
function calcularImc(peso, altura) {
  return peso / Math.pow(altura, 2);
}

function classificarImc(imc) {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 25) return 'Peso normal';
  if (imc < 30) return 'Acima do peso';
  if (imc < 40) return 'Obeso';
  return 'Obesidade grave';
}
```

## 2. Organizando o Código com `main()`
Em vez de deixar toda a lógica solta no escopo global, encapsule a execução em uma função principal `main()` e delegue cada responsabilidade para funções menores e claras.

## 3. Funções Invocadas Imediatamente (IIFE)
Uma **IIFE** (*Immediately Invoked Function Expression*) é declarada e executada imediatamente, isolando variáveis do escopo externo:

```js
(function () {
  const peso = 72;
  const altura = 1.75;
  const imc = calcularImc(peso, altura);
  console.log(classificarImc(imc));
})();
```
