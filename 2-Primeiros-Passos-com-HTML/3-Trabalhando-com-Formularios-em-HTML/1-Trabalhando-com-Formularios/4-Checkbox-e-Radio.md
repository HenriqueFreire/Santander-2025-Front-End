# Checkbox e Radio

Os campos `checkbox` e `radio` permitem que o usuário escolha opções em um formulário, com uma diferença fundamental:

- **`checkbox`** — permite **múltiplas seleções** (ou nenhuma).
- **`radio`** — permite **apenas uma seleção** dentro do mesmo grupo (compartilham o mesmo atributo `name`).

## Exemplo prático

Veja o arquivo executável (formulário de pedido de pizza) em [`4-checkbox-e-radio.html`](./4-checkbox-e-radio.html).

## Dica importante sobre `name` em `checkbox`

Quando vários `checkbox` compartilham o mesmo `name`, enviar como `name="opcional"` pode fazer linguagens de back-end (como PHP) lerem **apenas o último valor** enviado, sobrescrevendo os anteriores.

Para indicar que o campo representa uma **lista (array)** de valores, adicione colchetes ao final do `name`:

```html
<input type="checkbox" name="opcional[]" value="queijo"> + queijo
<input type="checkbox" name="opcional[]" value="calabresa"> + calabresa
<input type="checkbox" name="opcional[]" value="cebola"> + cebola
<input type="checkbox" name="opcional[]" value="azeitona"> + azeitona
```

Assim, o servidor recebe uma lista com todos os opcionais marcados (e prefira `method="post"` no envio real para o back-end).

## `radio` (escolha exclusiva)

Todos os botões do mesmo grupo usam o **mesmo `name`**, mas cada um tem um `value` diferente:

```html
<input type="radio" name="borda" value="sim"> Sim
<input type="radio" name="borda" value="nao"> Não
```

O navegador impede selecionar ambos ao mesmo tempo e envia apenas o par `name=value` da opção marcada (ex.: `borda=sim`).

## Atributo `disabled`

O atributo booleano `disabled` exibe a opção, mas a mantém **desabilitada** (o usuário não consegue clicar nem alterar o estado):

```html
<input type="checkbox" disabled name="opcional[]" value="queijo"> + queijo
```

Útil quando se deseja mostrar que a opção existe, porém está temporariamente indisponível.
