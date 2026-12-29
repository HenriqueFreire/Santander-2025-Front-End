# Funções Avançadas e Closures

## 1. First-Class e Higher-Order Functions
Em JavaScript, funções são cidadãs de primeira classe (*First-Class Functions*): podem ser atribuídas a variáveis, passadas como argumento e retornadas por outras funções (*Higher-Order Functions*).

## 2. Declaration, Expression e Arrow Function
- **Function Declaration:** sofre *hoisting* completo.
  ```js
  function somar(a, b) { return a + b; }
  ```
- **Function Expression:** atribuída a uma variável (`const`, `let`).
  ```js
  const somar = function (a, b) { return a + b; };
  ```
- **Arrow Function:** sintaxe curta e **`this` léxico** (não cria seu próprio `this`).
  ```js
  const somar = (a, b) => a + b;
  ```

## 3. Closures (Fechamentos)
Uma **closure** ocorre quando uma função interna lembra do escopo léxico onde foi criada, mesmo após a função externa já ter terminado:

```js
function soma(x) {
  return (y) => x + y;
}
const somaParcial = soma(10);
console.log(somaParcial(20)); // 30
```

## 4. Formas de Invocação (`call`, `apply`, `new`)
- **Direta:** `fn(arg1, arg2)`
- **`call(contexto, arg1, arg2)`:** define explicitamente o `this`.
- **`apply(contexto, [arg1, arg2])`:** igual ao `call`, mas recebe argumentos em array.
- **`new Fn(...)`:** cria uma nova instância vinculada ao protótipo da função.

## 5. Callbacks
Uma função passada como argumento para ser executada depois (muito usada em eventos, temporizadores e métodos de array).
