# Fieldsets

A tag `<fieldset>` segmenta visual e estruturalmente um formulário em grupos relacionados (como *Dados pessoais*, *Endereço* e *Informações de contato*), desenhando uma borda em volta do grupo.

## Exemplo prático

Veja o arquivo executável em [`5-fieldsets.html`](./5-fieldsets.html).

## `<fieldset>` + `<legend>`

A tag `<legend>` atua como o título do bloco, posicionado sobre a borda superior do `<fieldset>`:

```html
<fieldset>
    <legend>Dados pessoais</legend>
    <div class="row">
        <label>Nome:</label><input type="text">
        <label>E-mail:</label><input type="email">
    </div>
</fieldset>
```

## Dicas da aula

- **Identação**: mantenha os campos indentados dentro de cada `<fieldset>` para facilitar a leitura.
- **Alinhamento com CSS**: `label` tem comportamento *inline* por padrão; para definir `width` e alinhar os rótulos, use `display: inline-block` e `text-align: right`.
- **Personalização com CSS**: você pode estilizar `fieldset` com `margin`, `border-radius`, `border-color`, etc. (por exemplo, um cinza suave como `#f9f9f9` ou `lightgrey`).
