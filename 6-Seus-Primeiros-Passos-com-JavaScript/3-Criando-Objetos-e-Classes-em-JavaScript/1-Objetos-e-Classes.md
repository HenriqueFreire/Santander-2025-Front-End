# Criando Objetos e Classes em JavaScript

## 1. Objetos Literais
Um objeto é uma coleção dinâmica de pares **chave: valor**:

```js
const pessoa = {
  nome: 'Henrique',
  idade: 25,
  descrever() {
    console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  },
};

pessoa.altura = 1.75;        // adicionar propriedade
delete pessoa.altura;        // remover propriedade
pessoa['nome'] = 'Rick';     // acesso dinâmico por colchetes
pessoa.descrever();
```

## 2. Classes e Instâncias
A **classe** é a definição/molde; a **instância** é cada objeto criado a partir dela com `new`:

```js
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  descrever() {
    console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

const p1 = new Pessoa('Ana', 28);
const p2 = new Pessoa('Lucas', 31);
```

## 3. Funções Recebendo Objetos
```js
function compararPessoas(a, b) {
  if (a.idade > b.idade) return `${a.nome} é mais velho(a) que ${b.nome}`;
  if (b.idade > a.idade) return `${b.nome} é mais velho(a) que ${a.nome}`;
  return `${a.nome} e ${b.nome} têm a mesma idade`;
}
```
