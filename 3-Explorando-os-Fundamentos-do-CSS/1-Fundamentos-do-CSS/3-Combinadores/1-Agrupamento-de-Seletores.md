# Agrupamento de Seletores

Permite aplicar o mesmo bloco de regras CSS a **vários seletores diferentes** sem repetir código, separando-os por **vírgula (`,`)** — funciona como uma condição **OU**.

```css
h1, p, .texto, #link-referencia {
    color: red;
}
```

## Seletores compostos (condição **E**)

Quando os seletores são escritos **juntos, sem espaço nem vírgula**, o elemento precisa atender a **todas** as condições ao mesmo tempo:

```css
/* <p> que tenha a classe "texto" */
p.texto {
    color: purple;
}

/* Elemento que tenha as duas classes */
.texto.teste {
    font-weight: bold;
}
```

- Veja o exemplo prático em [`5-combinadores.html`](./5-combinadores.html).
