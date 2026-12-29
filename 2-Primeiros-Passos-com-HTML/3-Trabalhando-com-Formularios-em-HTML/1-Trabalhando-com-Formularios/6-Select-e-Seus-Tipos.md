# Select e Seus Tipos

A tag `<select>` (também conhecida como *combobox* ou *selectbox*) apresenta uma lista suspensa de valores pré-definidos para o usuário escolher, evitando entradas livres inválidas.

## Exemplo prático

Veja o arquivo executável em [`6-select-e-seus-tipos.html`](./6-select-e-seus-tipos.html).

## Estrutura básica (`<select>` + `<option>`)

```html
<select name="role">
    <option value="">Selecione o cargo</option>
    <option value="gerente">Gerente</option>
    <option value="diretor">Diretor</option>
    <option value="presidente">Presidente</option>
</select>
```

- **`value`** no `<option>`: é o valor efetivamente enviado ao servidor (ex.: `role=diretor`).
- **Texto entre `<option>...</option>`**: é o rótulo exibido ao usuário.
- Uma primeira opção com `value=""` funciona como texto orientativo (*placeholder* de seleção).

## Atributos úteis

| Atributo | Onde vai | Função |
| --- | --- | --- |
| `selected` | `<option>` | Define qual opção vem pré-selecionada ao carregar a página. |
| `multiple` | `<select>` | Transforma a lista em **seleção múltipla**: use `Ctrl` para escolher itens isolados ou `Shift` para selecionar um intervalo. |
