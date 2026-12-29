# Tag Input e Seus Tipos

A tag `<input>` cria campos de entrada dentro de um `<form>`. O atributo `type` define o comportamento do campo — e alguns tipos variam visualmente ou em suporte conforme o navegador (Chrome, Edge, Firefox) e o dispositivo (desktop/mobile).

## Exemplo prático

Veja o arquivo executável em [`3-tag-input-e-seus-tipos.html`](./3-tag-input-e-seus-tipos.html).

## Tipos abordados na aula

| `type` | Uso e observações |
| --- | --- |
| `text` | Campo de texto genérico (letras, números e caracteres especiais). Suportado em todos os navegadores. |
| `number` | Aceita apenas números (e `e` para notação científica). Atributos úteis: `min`, `max` e `step` (salto). A aparência das setas varia entre Chrome e Firefox. |
| `button` | Cria um botão com `value="..."`. **Semanticamente**, prefira `<button type="...">` (`submit`, `reset`, `button`). |
| `range` | Controle deslizante (ex.: volume). Aceita `min`, `max` e `value` (valor inicial). |
| `color` | Abre um seletor de cor nativo do navegador. A caixa de diálogo muda de aparência entre navegadores. |
| `email` | Validação nativa de endereço de e-mail (exige `@`). A mensagem de erro varia entre navegadores. |
| `url` | Validação nativa de URL (exige protocolo, como `https://`). A mensagem de erro varia entre navegadores. |
| `date` | Seletor de data com calendário nativo. O formato segue o idioma do navegador e o visual varia. |
| `week` | Seletor de semana do ano. Funciona em Chrome/Edge; **não tem suporte** no Firefox. |
| `month` | Seletor de mês e ano. Funciona em Chrome/Edge; **não tem suporte** no Firefox. |
| `checkbox` | Caixa de seleção para valores booleanos ou múltiplas escolhas independentes. |
| `radio` | Botões de opção exclusiva quando compartilham o mesmo `name` (ou um, ou outro). |
| `hidden` | Campo invisível ao usuário, mas enviado normalmente junto ao formulário. |
| `file` | Envio de arquivos. Com o atributo booleano `multiple`, permite selecionar vários arquivos de uma vez. |
| `search` | Campo de busca; no Chrome exibe um botão `×` para limpar o texto (ignorado no Firefox). |

## Dicas da aula

- Sempre associe rótulos aos campos com a tag `<label>`.
- Para uniformizar aparência entre navegadores (setas, tamanhos, estilos), utilize **CSS**.
- Para consultar a lista completa de tipos, vale visitar a documentação de `<input>` no **W3Schools**.
