# Tags Form

A tag `<form>` delimita o formulário no HTML e agrupa os campos que o usuário preenche no navegador (*client-side*) para envio e processamento no servidor (*server-side*).

## O que é um formulário na prática

- Conjunto de campos (texto, número, senha, múltipla seleção, área de texto, etc.) para entrada de dados.
- Ao clicar em enviar, o navegador transmite os pares `name=valor` dos campos pela internet até o servidor, que processa e pode armazená-los em um banco de dados.
- Para dados sensíveis (como senhas), é essencial usar **HTTPS** (tráfego criptografado) e observar princípios da **LGPD** (transparência sobre o uso dos dados).

## Exemplo básico

Veja o exemplo prático em [`2-tags-form.html`](./2-tags-form.html).

```html
<form name="signup" action="#" method="post" target="_blank" autocomplete="off" onsubmit="alert('Enviei o formulário');">
    Nome: <input type="text" name="name"><br>
    Idade: <input type="number" name="age"><br>
    Senha: <input type="password" name="password"><br>
    <button type="submit">Enviar</button>
</form>
```

- Os campos `<input>` usados na aula foram: `type="text"` (texto), `type="number"` (somente números) e `type="password"` (mascara os caracteres digitados).
- O botão `<button type="submit">` dispara o envio de todos os campos dentro do `<form>`.

## Principais atributos da tag `<form>`

| Atributo | Função |
| --- | --- |
| `name` | Identifica o formulário (útil para referenciá-lo e validá-lo via JavaScript). |
| `action` | Endereço (URL) do servidor que receberá os dados. Enviar para um domínio diferente pode esbarrar em regras de **CORS**. |
| `method` | Define como os dados são enviados: `get` envia na **URL** (visível e inseguro para senhas); `post` envia no **corpo da requisição** (*body*). |
| `target` | Onde a resposta será aberta (ex.: `_blank` abre em uma nova aba, mantendo o formulário na aba atual). |
| `autocomplete` | `on` permite que o navegador preencha/lembre os valores; `off` desativa o preenchimento automático. |
| `onsubmit` | Evento disparado ao enviar o formulário, permitindo executar JavaScript (ex.: exibir alerta ou validar campos e cancelar o envio com `return false`). |
