# Button e Seus Tipos

A tag `<button>` cria botões clicáveis em formulários e interfaces HTML. O atributo `type` define o comportamento padrão de cada botão.

## Exemplo prático

Veja o arquivo executável em [`5-button-e-seus-tipos.html`](./5-button-e-seus-tipos.html).

## Os três tipos de `<button>`

| `type` | Comportamento |
| --- | --- |
| `button` | Botão genérico: **não faz nada por padrão**. Usado para disparar ações via JavaScript com eventos como `onclick` ou `onmouseover`. |
| `reset` | Limpa os campos apenas do `<form>` em que o botão está inserido. |
| `submit` | Envia (*submete*) o formulário para o endereço definido em `action`. Também é acionado quando o usuário pressiona **Enter** dentro de um campo do formulário. |

## Validação e segurança

- Use o evento `onsubmit` no `<form>` (e não apenas `onclick` no botão), pois pressionar **Enter** também dispara o envio do formulário.
- Por convenção de UX, costuma-se indicar campos obrigatórios com um asterisco (`*`).
- **Sempre valide também no servidor (back-end):** o front-end está sob controle do usuário — é trivial abrir o console/inspetor do navegador, remover atributos como `disabled` e enviar dados alterados. A validação no cliente melhora a experiência; a validação no servidor garante a segurança.
