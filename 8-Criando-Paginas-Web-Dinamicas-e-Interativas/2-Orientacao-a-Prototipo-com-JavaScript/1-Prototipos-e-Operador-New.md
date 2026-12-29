# Orientação a Protótipo com JavaScript

## 1. Herança Prototipal
Em JavaScript, objetos herdam propriedades e métodos de outros objetos através da **cadeia de protótipos** (*prototype chain*). Classes (`class`) são apenas *syntactic sugar* sobre protótipos.

```js
const pessoa = {
  genero: 'feminino',
};

const maria = {
  nome: 'Maria',
  __proto__: pessoa,
};

console.log(maria.genero); // 'feminino' (herdado do protótipo)
```

## 2. Sobrescrita e *Shadowing*
Ao buscar uma propriedade em um objeto, o JavaScript verifica primeiro o próprio objeto; só sobe na cadeia de protótipos se não encontrar. Definir uma propriedade com o mesmo nome no filho **sombreia (*shadowing*)** a do protótipo sem alterá-la.

## 3. Criando Objetos com `Object.create()`
Forma recomendada e mais limpa do que manipular `__proto__` diretamente:

```js
const pessoa = {
  falar() {
    console.log(`Olá, eu sou ${this.nome}`);
  },
};

const joao = Object.create(pessoa);
joao.nome = 'João';
joao.falar();
```

## 4. Funções Construtoras e o Operador `new`
O operador `new`:
1. Cria um objeto vazio `{}`;
2. Vincula seu protótipo a `Funcao.prototype`;
3. Executa a função com `this` apontando para o novo objeto;
4. Retorna o objeto criado.

```js
function Pessoa(nome, idade) {
  this.nome = nome;
  this.idade = idade;
}

Pessoa.prototype.falar = function () {
  console.log(`Meu nome é ${this.nome}`);
};

const p = new Pessoa('Renan', 30);
p.falar();
```
